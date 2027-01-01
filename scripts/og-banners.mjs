// Genera el banner para compartir de cada página: public/og/<nombre>.jpg (1200×630).
// Todas las ilustraciones usan líneas finas, el mismo lenguaje que Waves.astro.
// Necesita Chrome local. Uso: npm run og [nombre]
import { execFile } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { promisify } from "node:util";
import sharp from "sharp";

const CHROME =
  process.env.CHROME_PATH ||
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const ROOT = process.cwd();
const OUT = path.join(ROOT, "public", "og");
const only = process.argv[2];
const run = promisify(execFile);

const PAPER = "#faf9f6";
const INK = "#111827";
const GRAY = "#6b6b6b";

const portrait = JSON.parse(
  fs.readFileSync(path.join(ROOT, "src", "assets", "portrait.json"), "utf8"),
);

const bell = (x, center, width) => Math.exp(-(((x - center) / width) ** 2));
const range = (n) => Array.from({ length: n }, (_, i) => i);

/** Una línea de x0 a x1 cuya altura la da y(x) */
const line = (y, x0 = 470, x1 = 1210) => {
  let d = "";
  for (let x = x0; x <= x1; x += 5)
    d += `${d ? "L" : "M"}${x} ${y(x).toFixed(1)}`;
  return d;
};
const thin = (d) =>
  `<path d="${d}" fill="none" stroke="${GRAY}" stroke-opacity=".55" stroke-width="1.3"/>`;
const ink = (d, width = 2.6, fill = "none") =>
  `<path d="${d}" fill="${fill}" stroke="${INK}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>`;
// Las líneas aparecen de a poco desde la izquierda, para no pisar el texto
const faded = (content) => `<g mask="url(#fade)">${content}</g>`;

const WIDTHS = { bar: 14, brow: 11, strand: 5 };
const strokes = (list, k = 1) =>
  list.map(({ d, kind }) => ink(d, (WIDTHS[kind] ?? 7) * k)).join("");

const hairOutline = portrait.hair[0].d;
const fullPortrait = () => `
  <g fill="${PAPER}">
    <path d="${portrait.face[0].d}V400H326Z"/>
    <path d="${hairOutline}"/>
    <path d="M400 205L806 268L868 505H930L880 735H315L285 505H330Z"/>
    <path d="M50 1160L150 1115L210 1100L245 1030L232 930L300 865L408 850H814L985 842L1012 940L1010 1000L1042 1050L1160 1080V1400H50Z"/>
  </g>
  ${strokes(portrait.glasses)}${strokes(portrait.hair)}${strokes(portrait.face)}
  <g fill="${INK}"><ellipse cx="470" cy="495" rx="12" ry="17"/><ellipse cx="722" cy="499" rx="12" ry="17"/></g>`;
/** Símbolo reducido: pelo y lentes */
const mark = (k = 1) =>
  strokes(portrait.hair.slice(0, 1), k) +
  strokes(portrait.hair.slice(1, 7), k) +
  strokes(portrait.glasses, k);

const art = {
  // El retrato sobre las olas
  home: () =>
    faded(
      range(26)
        .map((i) => {
          const k = i / 25;
          return thin(
            line(
              (x) =>
                215 +
                k * 330 -
                (40 + k * 150) * bell(x, 690 - k * 50, 85) +
                45 * k * bell(x, 1090, 80) -
                60 * (1 - k) * bell(x, 1110, 90) +
                Math.sin(x / 90 + k * 2) * 6,
            ),
          );
        })
        .join(""),
    ) + `<g transform="translate(622 104) scale(.46)">${fullPortrait()}</g>`,

  // Audífonos: la onda pasa de un lado al otro
  about: () => {
    const sound = range(19)
      .map((i) => {
        const k = (i - 9) / 9;
        return thin(
          line(
            (x) =>
              372 +
              k * 26 +
              k * 120 * bell(x, 860, 95) * Math.cos((x - 860) / 27) +
              Math.sin(x / 70 + k) * 7 * (1 - bell(x, 860, 150)),
          ),
        );
      })
      .join("");
    const cup = (x, side) => `
      ${ink(`M${x - 26} 300H${x + 26}Q${x + 44} 300 ${x + 44} 320V424Q${x + 44} 444 ${x + 26} 444H${x - 26}Q${x - 44} 444 ${x - 44} 424V320Q${x - 44} 300 ${x - 26} 300Z`, 2.8, PAPER)}
      ${ink(`M${x + side * 20} 318V426`, 1.6)}`;
    return `${faded(sound)}
      ${ink("M672 300C672 90 1048 90 1048 300", 2.8)}
      ${ink("M694 300C694 120 1026 120 1026 300", 2.8)}
      ${range(5)
        .map((i) =>
          ink(`M${800 + i * 30} ${147 - 4 * (2 - Math.abs(i - 2))}l0 15`, 1.4),
        )
        .join("")}
      ${cup(683, 1)}${cup(1037, -1)}`;
  },

  // Cumbres que crecen hacia la derecha; cada línea tapa a la de atrás
  experience: () => {
    const peak = (x, k) =>
      (70 * bell(x, 610, 50) +
        135 * bell(x, 775, 62) +
        250 * bell(x, 985, 82)) *
        (1 - k) ** 1.1 +
      Math.sin(x / 23 + k * 17) * 4 * (1 - k);
    const ridge = range(20)
      .map((i) => {
        const k = i / 19;
        const d = line((x) => 400 + k * 200 - peak(x, k));
        return `<path d="${d}V640H470Z" fill="${PAPER}"/>${thin(d)}`;
      })
      .join("");
    return `${faded(ridge)}
      ${ink("M985 150V72", 2.8)}
      ${ink("M985 74C1004 62 1018 86 1042 74V108C1018 120 1004 96 985 108", 2.8, PAPER)}`;
  },

  // Una hoja cuyos renglones se sueltan y se vuelven olas
  blog: () => {
    const inside = (x) =>
      1 / (1 + Math.exp(-(x - 735) / 16)) - 1 / (1 + Math.exp(-(x - 985) / 16));
    const rows = range(13)
      .map((i) =>
        thin(
          line(
            (x) =>
              178 +
              i * 25 +
              (1 - inside(x)) *
                (34 * Math.sin(x / 62 + i * 0.16) +
                  (i - 6) * 7 * Math.sin(x / 95)),
          ),
        ),
      )
      .join("");
    return `<path d="M720 92H950L1000 142V540H720Z" fill="${PAPER}"/>${faded(rows)}
      ${ink("M720 92H950L1000 142V540H720Z", 2.8)}${ink("M950 92V142H1000", 2.4, PAPER)}
      ${ink("M752 134H880", 5)}
      <g transform="translate(905 478) rotate(-48)">
        ${ink("M0 0L30 -12H190Q200 -12 200 -2V2Q200 12 190 12H30Z", 2.8, PAPER)}
        ${ink("M30 -12V12M172 -12V12M30 0H172", 1.8)}
      </g>`;
  },

  // De un mismo punto salen todos los caminos
  links: () => {
    const nodes = [
      // mail, linkedin, instagram, github (trazos de Lucide, 24×24)
      "m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z",
      "M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6ZM2 9h4v12H2ZM4 2a2 2 0 1 1 0 4 2 2 0 0 1 0-4Z",
      "M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5ZM16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37ZM17.5 6.5h.01",
      "M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4M9 18c-4.51 2-5-2-7-2",
    ];
    const y = (i) => 117 + i * 132;
    const paths = nodes
      .flatMap((_, n) =>
        range(7).map((i) => {
          const o = (i - 3) * 7;
          return thin(
            `M690 ${315 + o * 1.6}C840 ${315 + o * 2.5} 880 ${y(n) + o * 2.4} 1056 ${y(n) + o}`,
          );
        }),
      )
      .join("");
    return `${paths}
      <circle cx="690" cy="315" r="92" fill="${PAPER}" stroke="${INK}" stroke-width="2.8"/>
      <g transform="translate(580 246) scale(.18)">${mark(1.9)}</g>
      ${nodes
        .map(
          (
            d,
            n,
          ) => `<circle cx="1080" cy="${y(n)}" r="44" fill="${PAPER}" stroke="${INK}" stroke-width="2.8"/>
        <g transform="translate(1059 ${y(n) - 21}) scale(1.75)">${ink(d, 1.35)}</g>`,
        )
        .join("")}`;
  },

  // La voz sale del micrófono y se abre
  talks: () => {
    const voice = range(23)
      .map((i) => {
        const k = (i - 11) / 11;
        return thin(
          line(
            (x) => {
              const t = (x - 760) / 440;
              return (
                250 +
                k * (34 + 235 * t ** 1.25) +
                Math.sin(x / 38 - k * 1.4) * 20 * t
              );
            },
            760,
            1210,
          ),
        );
      })
      .join("");
    return `${voice}
      <g transform="translate(742 262) rotate(38)">
        ${ink("M-34 62L-20 330Q0 342 20 330L34 62Z", 2.8, PAPER)}
        ${ink("M-9 130V172Q0 180 9 172V130Q0 122 -9 130Z", 2)}
        ${ink("M-62 -6A62 62 0 1 1 62 -6V26Q62 46 44 52H-44Q-62 46 -62 26Z", 2.8, PAPER)}
        ${ink("M-62 2H62M-62 18H62", 2.2)}
        ${[-36, -12, 12, 36].map((x) => ink(`M${x} ${-6 - Math.sqrt(62 ** 2 - x ** 2)}V2`, 1.3)).join("")}
        ${[-48, -30, -14].map((y) => ink(`M${-Math.sqrt(62 ** 2 - (y + 6) ** 2)} ${y}H${Math.sqrt(62 ** 2 - (y + 6) ** 2)}`, 1.3)).join("")}
      </g>`;
  },
};

const banners = [
  [
    "home",
    "home",
    "Pedro Anze",
    "AI-native Software Engineer<br>Community Leader",
  ],
  ["about-es", "about", "Sobre mí", "Quién soy fuera<br>del código"],
  ["about-en", "about", "About me", "Who I am outside<br>the code"],
  [
    "experience-es",
    "experience",
    "Experiencia",
    "Uplabs AI, ex-CTO de<br>Favorcito y civic tech",
  ],
  [
    "experience-en",
    "experience",
    "Experience",
    "Uplabs AI, former Favorcito<br>CTO and civic tech",
  ],
  [
    "blog-es",
    "blog",
    "Blog",
    "IA, startups y desarrollo,<br>desde la experiencia",
  ],
  [
    "blog-en",
    "blog",
    "Blog",
    "AI, startups and software,<br>told from experience",
  ],
  ["links", "links", "Pedro Anze", "Todos mis links<br>en un solo lugar"],
  [
    "talks",
    "talks",
    "Charlas",
    "Slides y material para<br>revisar o descargar",
  ],
];

const page = ([
  ,
  kind,
  title,
  subtitle,
]) => `<!doctype html><meta charset="utf-8">
<link href="https://api.fontshare.com/v2/css?f[]=general-sans@400,500&display=block" rel="stylesheet">
<style>
  * { margin: 0; box-sizing: border-box }
  body { width: 1200px; height: 630px; position: relative; overflow: hidden; background: ${PAPER}; color: ${INK}; font-family: "General Sans" }
  svg.art { position: absolute; inset: 0 }
  .text { position: absolute; left: 80px; top: 0; height: 530px; display: flex; flex-direction: column; justify-content: center }
  h1 { font-size: 84px; font-weight: 500; letter-spacing: -.03em; line-height: 1.05 }
  p { font-size: 32px; line-height: 1.35; color: ${GRAY}; margin-top: 20px }
  .site { position: absolute; left: 80px; bottom: 64px; font-size: 26px; font-weight: 500; text-decoration: underline; text-decoration-thickness: 1.5px; text-underline-offset: 7px; text-decoration-color: #9ca3af }
</style>
<svg class="art" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <linearGradient id="g"><stop offset=".4" stop-color="#000"/><stop offset=".56" stop-color="#fff"/><stop offset=".9" stop-color="#fff"/><stop offset="1" stop-color="#555"/></linearGradient>
    <mask id="fade" maskUnits="userSpaceOnUse" x="0" y="0" width="1200" height="630"><rect width="1200" height="630" fill="url(#g)"/></mask>
  </defs>
  ${art[kind]()}
</svg>
<div class="text"><h1>${title}</h1><p>${subtitle}</p></div>
<div class="site">pedroanze.com</div>`;

const render = async (banner) => {
  const [name] = banner;
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), `og-${name}-`));
  const html = path.join(tmp, "index.html");
  const png = path.join(tmp, "og.png");
  try {
    fs.writeFileSync(html, page(banner));
    await run(CHROME, [
      "--headless=new",
      "--disable-gpu",
      "--hide-scrollbars",
      `--user-data-dir=${path.join(tmp, "profile")}`,
      "--force-device-scale-factor=2", // se reduce después: líneas más nítidas
      "--window-size=1200,630",
      "--virtual-time-budget=6000",
      `--screenshot=${png}`,
      `file://${html}`,
    ]);
    const out = path.join(OUT, `${name}.jpg`);
    await sharp(png)
      .resize(1200, 630)
      .jpeg({ quality: 86, mozjpeg: true })
      .toFile(out);
    console.log(`${name}.jpg (${Math.round(fs.statSync(out).size / 1024)} KB)`);
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true, maxRetries: 5 });
  }
};

fs.mkdirSync(OUT, { recursive: true });
const selected = banners.filter(([name]) => !only || name === only);
if (!selected.length) throw new Error(`No existe el banner "${only}"`);
for (let i = 0; i < selected.length; i += 3) {
  await Promise.all(selected.slice(i, i + 3).map(render));
}
