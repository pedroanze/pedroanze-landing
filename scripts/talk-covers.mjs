// Genera la portada para compartir (og:image) de cada charla en public/talks/<slug>/.
// Abre el deck en Chrome headless, captura la primera slide y la guarda como
// cover.jpg (1200×630). Además escribe los meta tags OpenGraph en el <head> del
// deck, para que el link directo al deck también muestre la portada.
// Se corre a mano (necesita Chrome local; Vercel no lo tiene): npm run talks:covers
import { spawn } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const SITE = "https://pedroanze.com";
const TALKS_DIR = path.join(process.cwd(), "public", "talks");
const CHROME =
  process.env.CHROME_PATH ||
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const PORT = 9341;
const OG_START = "<!-- og:talk -->";
const OG_END = "<!-- /og:talk -->";

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const escapeAttr = (s) =>
  String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

// Mismo criterio que src/lib/talks.ts: un deck es <carpeta>/index.html o un .html suelto
const findDeck = (dir) => {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.isDirectory() && fs.existsSync(path.join(dir, entry.name, "index.html"))) {
      return { file: path.join(dir, entry.name, "index.html"), url: `${entry.name}/` };
    }
  }
  const html = fs.readdirSync(dir).find((f) => f.endsWith(".html"));
  return html ? { file: path.join(dir, html), url: html.replace(/\.html$/, "/") } : null;
};

const connect = async () => {
  for (let i = 0; i < 40; i++) {
    try {
      const targets = await (await fetch(`http://127.0.0.1:${PORT}/json`)).json();
      const page = targets.find((t) => t.type === "page");
      if (page) {
        const ws = new WebSocket(page.webSocketDebuggerUrl);
        await new Promise((r) => (ws.onopen = r));
        let id = 0;
        const pending = new Map();
        ws.onmessage = (m) => {
          const d = JSON.parse(m.data);
          if (pending.has(d.id)) {
            pending.get(d.id)(d.result);
            pending.delete(d.id);
          }
        };
        const send = (method, params = {}) =>
          new Promise((r) => {
            const i2 = ++id;
            pending.set(i2, r);
            ws.send(JSON.stringify({ id: i2, method, params }));
          });
        return { ws, send };
      }
    } catch {
      // Chrome todavía no levantó el puerto
    }
    await sleep(250);
  }
  throw new Error("No se pudo conectar a Chrome headless");
};

const shootFirstSlide = async (send, file) => {
  await send("Page.navigate", { url: `file://${file}#1` });
  await sleep(3500); // fuentes, imágenes y entrada de la slide
  await send("Runtime.evaluate", {
    expression:
      "document.querySelectorAll('#progress-bar,#fs-btn').forEach(e=>e.style.display='none')",
  });
  await sleep(200);
  const { data } = await send("Page.captureScreenshot", { format: "png" });
  return Buffer.from(data, "base64");
};

const ogBlock = (talk, slug, deckUrl) => {
  const image = `${SITE}/talks/${slug}/cover.jpg`;
  const tags = [
    ["property", "og:type", "website"],
    ["property", "og:site_name", "Pedro Anze"],
    ["property", "og:title", talk.title],
    ["property", "og:description", talk.description || talk.title],
    ["property", "og:url", `${SITE}/talks/${slug}/${deckUrl}`],
    ["property", "og:image", image],
    ["property", "og:image:width", "1200"],
    ["property", "og:image:height", "630"],
    ["name", "twitter:card", "summary_large_image"],
    ["name", "twitter:image", image],
  ];
  const lines = tags.map(([k, n, v]) => `<meta ${k}="${n}" content="${escapeAttr(v)}">`);
  return [OG_START, ...lines, OG_END].join("\n");
};

const writeOgTags = (file, block) => {
  let html = fs.readFileSync(file, "utf-8");
  const re = new RegExp(`${OG_START}[\\s\\S]*?${OG_END}`);
  if (re.test(html)) html = html.replace(re, block);
  else html = html.replace(/(<meta name="viewport"[^>]*>)/, `$1\n${block}`);
  fs.writeFileSync(file, html);
};

const chrome = spawn(
  CHROME,
  ["--headless=new", `--remote-debugging-port=${PORT}`, "--window-size=1920,1080",
    "--user-data-dir=/tmp/talk-covers-chrome", "--hide-scrollbars", "about:blank"],
  { stdio: "ignore" },
);

try {
  const { ws, send } = await connect();
  await send("Emulation.setDeviceMetricsOverride", {
    width: 1920, height: 1080, deviceScaleFactor: 1, mobile: false,
  });
  for (const slug of fs.readdirSync(TALKS_DIR)) {
    const dir = path.join(TALKS_DIR, slug);
    if (!fs.statSync(dir).isDirectory()) continue;
    const deck = findDeck(dir);
    if (!deck) {
      console.log(`- ${slug}: sin deck HTML, se omite`);
      continue;
    }
    const metaPath = path.join(dir, "talk.json");
    const talk = fs.existsSync(metaPath) ? JSON.parse(fs.readFileSync(metaPath, "utf-8")) : {};
    talk.title ||= slug;
    const png = await shootFirstSlide(send, deck.file);
    // 1920×1080 → 1200×630: recorte centrado mínimo (se pierden ~18 px arriba y abajo)
    await sharp(png).resize(1200, 630, { fit: "cover", position: "centre" })
      .jpeg({ quality: 82, mozjpeg: true }).toFile(path.join(dir, "cover.jpg"));
    writeOgTags(deck.file, ogBlock(talk, slug, deck.url));
    console.log(`✓ ${slug}: cover.jpg y og tags en ${path.relative(dir, deck.file)}`);
  }
  ws.close();
} finally {
  chrome.kill();
}
