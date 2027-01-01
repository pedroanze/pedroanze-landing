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
// Foto real, la misma de /links
const photo = `data:image/png;base64,${fs.readFileSync(path.join(ROOT, "src", "assets", "pedro-anze.png")).toString("base64")}`;

// Regla: un solo objeto por banner, chico, y como mucho 9 líneas de fondo.
const art = {
  // La foto, con las olas apenas detrás
  home: () =>
    faded(
      range(8)
        .map((i) =>
          thin(
            line(
              (x) =>
                400 +
                i * 22 -
                (70 - i * 7) * bell(x, 740, 90) -
                (50 - i * 5) * bell(x, 1110, 80) +
                Math.sin(x / 90 + i * 0.3) * 5,
            ),
          ),
        )
        .join(""),
    ) +
    `<image href="${photo}" x="714" y="222" width="411" height="408" preserveAspectRatio="xMidYMax meet"/>`,

  // El retrato dibujado del loader, solo
  about: () =>
    `<g transform="translate(720 170) scale(.3)">${fullPortrait()}</g>`,

  // Cumbres que crecen hacia la derecha; cada línea tapa a la de atrás
  experience: () => {
    const peak = (x, k) =>
      (45 * bell(x, 690, 42) + 90 * bell(x, 815, 52) + 170 * bell(x, 980, 68)) *
      (1 - k) ** 1.1;
    const ridge = range(9)
      .map((i) => {
        const k = i / 8;
        const d = line((x) => 400 + k * 110 - peak(x, k));
        return `<path d="${d}V640H470Z" fill="${PAPER}"/>${thin(d)}`;
      })
      .join("");
    return `${faded(ridge)}
      ${ink("M980 230V172", 2.6)}
      ${ink("M980 174C994 165 1005 183 1022 174V199C1005 208 994 190 980 199", 2.6, PAPER)}`;
  },

  // Lo que escribe el lápiz se vuelve ola
  blog: () =>
    faded(
      range(5)
        .map((i) =>
          thin(
            line(
              (x) => {
                const t = (880 - x) / 410;
                return (
                  400 +
                  (i - 2) * 30 * t +
                  Math.sin((880 - x) / 42) *
                    26 *
                    Math.min(1, t * 2.5) *
                    (1 - t * 0.4)
                );
              },
              470,
              880,
            ),
          ),
        )
        .join(""),
    ) +
    `<g transform="translate(880 400) rotate(-50)">
      ${ink("M0 0L38 -15H236Q248 -15 248 -3V3Q248 15 236 15H38Z", 2.6, PAPER)}
      ${ink("M38 -15V15M214 -15V15M38 0H214", 1.6)}
      ${ink("M0 0L11 -4.3V4.3Z", 1.6, INK)}
    </g>`,

  // Dos eslabones
  links: () => {
    const ring = (x) =>
      `M${x + 46} -46H${x + 134}A46 46 0 0 1 ${x + 134} 46H${x + 46}A46 46 0 0 1 ${x + 46} -46Z` +
      `M${x + 46} -24H${x + 134}A24 24 0 0 1 ${x + 134} 24H${x + 46}A24 24 0 0 1 ${x + 46} -24Z`;
    const solid = (x) =>
      `<path d="${ring(x)}" fill="${PAPER}" fill-rule="evenodd" stroke="${INK}" stroke-width="2.6"/>`;
    return `<g transform="translate(905 320) rotate(-35)">
      <clipPath id="over"><rect x="-60" y="-60" width="120" height="60"/></clipPath>
      ${solid(-155)}${solid(-25)}
      <g clip-path="url(#over)">${solid(-155)}</g>
    </g>`;
  },

  // La voz sale del micrófono y se abre
  talks: () => {
    const voice = range(9)
      .map((i) => {
        const k = (i - 4) / 4;
        return thin(
          line(
            (x) => {
              const t = (x - 860) / 340;
              return (
                270 + k * (20 + 105 * t ** 1.2) + Math.sin(x / 38 - k) * 12 * t
              );
            },
            860,
            1210,
          ),
        );
      })
      .join("");
    return `${voice}
      <g transform="translate(850 276) rotate(38) scale(.68)">
        ${ink("M-34 62L-20 330Q0 342 20 330L34 62Z", 3.8, PAPER)}
        ${ink("M-62 -6A62 62 0 1 1 62 -6V26Q62 46 44 52H-44Q-62 46 -62 26Z", 3.8, PAPER)}
        ${ink("M-62 2H62M-62 20H62", 2.8)}
      </g>`;
  },

  // Un calendario con un día elegido
  meet: () => `
    ${ink("M800 196H1010Q1028 196 1028 214V416Q1028 434 1010 434H800Q782 434 782 416V214Q782 196 800 196Z", 2.6, PAPER)}
    ${ink("M782 254H1028M842 178V212M968 178V212", 2.6)}
    ${range(12)
      .map((i) => {
        const x = 830 + (i % 4) * 50;
        const y = 296 + Math.floor(i / 4) * 48;
        return i === 6
          ? `<circle cx="${x}" cy="${y}" r="17" fill="${INK}"/>${`<path d="M${x - 7} ${y}l5 5 9 -10" fill="none" stroke="${PAPER}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>`}`
          : `<circle cx="${x}" cy="${y}" r="4" fill="${GRAY}" fill-opacity=".55"/>`;
      })
      .join("")}`,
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
  ["meet", "meet", "Agenda una llamada", "30 minutos<br>para charlar"],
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
  h1 { font-size: 64px; font-weight: 500; letter-spacing: -.03em; line-height: 1.05 }
  p { font-size: 27px; line-height: 1.4; color: ${GRAY}; margin-top: 16px }
  .site { position: absolute; left: 80px; bottom: 64px; font-size: 22px; font-weight: 500; text-decoration: underline; text-decoration-thickness: 1.5px; text-underline-offset: 7px; text-decoration-color: #9ca3af }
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
