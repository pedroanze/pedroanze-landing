// Genera el banner para compartir de cada propuesta: src/proposals/<cliente>/og.html → public/p/<cliente>/og.jpg (1200×630).
// Necesita Chrome local (igual que talks:covers). Uso: npm run proposals:og [cliente]
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import sharp from "sharp";

const CHROME =
  process.env.CHROME_PATH ||
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const ROOT = path.join(process.cwd(), "src", "proposals");
const only = process.argv[2];

for (const slug of fs.readdirSync(ROOT)) {
  const html = path.join(ROOT, slug, "og.html");
  if (!fs.existsSync(html) || (only && only !== slug)) continue;

  const png = path.join(os.tmpdir(), `proposal-og-${slug}.png`);
  execFileSync(
    CHROME,
    [
      "--headless=new",
      "--disable-gpu",
      "--hide-scrollbars",
      "--force-device-scale-factor=1",
      "--window-size=1200,630",
      "--virtual-time-budget=6000", // fuentes de Google
      `--screenshot=${png}`,
      `file://${html}`,
    ],
    { stdio: "ignore" },
  );

  const out = path.join(process.cwd(), "public", "p", slug, "og.jpg");
  fs.mkdirSync(path.dirname(out), { recursive: true });
  // WhatsApp descarta previews pesados: JPG 1200×630 bien por debajo de 300 KB
  await sharp(png)
    .resize(1200, 630, { fit: "cover", position: "top" })
    .jpeg({ quality: 82, mozjpeg: true })
    .toFile(out);
  const kb = Math.round(fs.statSync(out).size / 1024);
  console.log(
    `[proposals:og] ${slug} → ${path.relative(process.cwd(), out)} (${kb} KB)`,
  );
  if (kb > 300)
    console.warn(
      `[proposals:og] ${slug}: pesa ${kb} KB, WhatsApp podría no mostrarla`,
    );
}
