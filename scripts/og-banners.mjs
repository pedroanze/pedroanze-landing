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

// Solo dos grosores en todos los banners: contorno y detalle. Con
// non-scaling-stroke no cambian aunque el dibujo esté escalado.
const EDGE = 2.4;
const DETAIL = 1.2;
const ink = (d, width = EDGE, fill = "none") =>
  `<path d="${d}" fill="${fill}" stroke="${INK}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke"/>`;
const detail = (d) => ink(d, DETAIL);
/** Línea de fondo */
const thin = (d) =>
  `<path d="${d}" fill="none" stroke="${GRAY}" stroke-opacity=".55" stroke-width="${DETAIL}"/>`;
// Las líneas aparecen de a poco desde la izquierda, para no pisar el texto
const faded = (content) => `<g mask="url(#fade)">${content}</g>`;
const waves = (n, y) =>
  faded(
    range(n)
      .map((i) => thin(line((x) => y(x, i / (n - 1)))))
      .join(""),
  );

const roundRect = (x, y, w, h, r) =>
  `M${x + r} ${y}H${x + w - r}A${r} ${r} 0 0 1 ${x + w} ${y + r}V${y + h - r}A${r} ${r} 0 0 1 ${x + w - r} ${y + h}H${x + r}A${r} ${r} 0 0 1 ${x} ${y + h - r}V${y + r}A${r} ${r} 0 0 1 ${x + r} ${y}Z`;
const circle = (x, y, r) =>
  `M${x - r} ${y}A${r} ${r} 0 1 1 ${x + r} ${y}A${r} ${r} 0 1 1 ${x - r} ${y}Z`;
/** Caja con volumen: contorno, relleno suave y una línea interior de bisel */
const bevelBox = (x, y, w, h, r, inset = 7) =>
  ink(roundRect(x, y, w, h, r), EDGE, "url(#volume)") +
  detail(
    roundRect(x + inset, y + inset, w - inset * 2, h - inset * 2, r - inset),
  );

const strokes = (list, edge = EDGE) =>
  list
    .map(({ d, kind }) =>
      ink(d, kind === "bar" ? edge * 1.8 : kind === "strand" ? edge / 2 : edge),
    )
    .join("");
const drawnPortrait = (edge = EDGE) => `
  <g fill="${PAPER}">
    <path d="${portrait.face[0].d}V400H326Z"/>
    <path d="${portrait.hair[0].d}"/>
    <path d="M400 205L806 268L868 505H930L880 735H315L285 505H330Z"/>
    <path d="M50 1160L150 1115L210 1100L245 1030L232 930L300 865L408 850H814L985 842L1012 940L1010 1000L1042 1050L1160 1080V1400H50Z"/>
  </g>
  ${strokes(portrait.glasses, edge)}${strokes(portrait.hair, edge)}${strokes(portrait.face, edge)}
  <g fill="${INK}"><ellipse cx="470" cy="495" rx="12" ry="17"/><ellipse cx="722" cy="499" rx="12" ry="17"/></g>`;

// Foto real, la misma de /links
const photo = `data:image/png;base64,${fs.readFileSync(path.join(ROOT, "src", "assets", "pedro-anze.png")).toString("base64")}`;

const art = {
  // La foto sobre las olas
  home: () =>
    waves(
      28,
      (x, k) =>
        190 +
        k * 390 -
        (50 + k * 130) * bell(x, 655 - k * 30, 80) +
        40 * k * bell(x, 1110, 80) -
        75 * (1 - k) * bell(x, 1110, 90) +
        Math.sin(x / 90 + k * 2) * 7,
    ) +
    `<image href="${photo}" x="600" y="92" width="541" height="538" preserveAspectRatio="xMidYMax meet"/>`,

  // El retrato dibujado, rodeado de líneas como una huella digital
  about: () => {
    const rings = range(24)
      .map((i) => {
        const points = range(181).map((j) => {
          const a = (j / 180) * Math.PI * 2;
          const wobble =
            1 +
            0.045 * Math.sin(3 * a + i * 0.14) +
            0.03 * Math.sin(5 * a - i * 0.2);
          const x = 872 + (130 + i * 17) * wobble * Math.cos(a);
          const y = 300 + (165 + i * 17) * wobble * Math.sin(a);
          return `${x.toFixed(1)} ${y.toFixed(1)}`;
        });
        return thin(`M${points.join("L")}Z`);
      })
      .join("");
    return `${faded(rings)}<g transform="translate(612 140) scale(.43)">${drawnPortrait()}</g>`;
  },

  // Cumbres que crecen hacia la derecha; cada línea tapa a la de atrás
  experience: () => {
    const peak = (x, k) =>
      (60 * bell(x, 640, 48) +
        120 * bell(x, 785, 60) +
        225 * bell(x, 980, 78)) *
        (1 - k) ** 1.1 +
      Math.sin(x / 23 + k * 17) * 3 * (1 - k);
    const ridge = range(17)
      .map((i) => {
        const k = i / 16;
        const d = line((x) => 395 + k * 175 - peak(x, k));
        return `<path d="${d}V640H470Z" fill="${PAPER}"/>${thin(d)}`;
      })
      .join("");
    return `${faded(ridge)}
      ${ink("M980 168V84")}
      ${ink("M980 86C998 74 1012 98 1036 86V122C1012 134 998 110 980 122Z", EDGE, "url(#volume)")}
      ${detail("M987 91C1001 85 1013 102 1029 96V117C1013 123 1001 106 987 112Z")}`;
  },

  // Lo que escribe el lápiz se vuelve ola
  blog: () => {
    const ribbon = range(24)
      .map((i) => {
        const k = (i / 23) * 2 - 1;
        return thin(
          line(
            (x) => {
              const t = (830 - x) / 400;
              return (
                468 -
                70 * Math.sin(t * 3.4) * Math.tanh(t * 2) +
                k * 150 * Math.sin(t * 3.7) * (0.45 + t * 0.55)
              );
            },
            430,
            830,
          ),
        );
      })
      .join("");
    return `${faded(ribbon)}
      <g transform="translate(830 468) rotate(-52)">
        ${ink("M0 0L66 -25H396Q414 -25 414 -7V7Q414 25 396 25H66Z", EDGE, "url(#volume)")}
        ${detail("M66 -25Q76 -16 66 -8Q76 0 66 8Q76 16 66 25M70 -8H346M70 8H346M346 -25V25M354 -25V25M364 -25V25M372 -25V25")}
        ${ink("M0 0L18 -6.8Q22 0 18 6.8Z", DETAIL, INK)}
      </g>`;
  },

  // La página de links en un teléfono
  links: () => {
    const icons = [
      // mail, linkedin, instagram, github (trazos de Lucide, 24×24)
      "m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z",
      "M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6ZM2 9h4v12H2ZM4 2a2 2 0 1 1 0 4 2 2 0 0 1 0-4Z",
      "M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5ZM16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37ZM17.5 6.5h.01",
      "M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4M9 18c-4.51 2-5-2-7-2",
    ];
    const rows = icons
      .map((icon, i) => {
        const y = 298 + i * 72;
        return `${ink(roundRect(764, y, 232, 54, 14), DETAIL, PAPER)}
          <g transform="translate(782 ${y + 16}) scale(.92)">${ink(icon, 1.6)}</g>
          <rect x="820" y="${y + 24}" width="${[88, 104, 96, 78][i]}" height="6" rx="3" fill="${GRAY}" fill-opacity=".45"/>
          ${detail(`M968 ${y + 21}l6 6l-6 6`)}`;
      })
      .join("");
    return `${waves(
      28,
      (x, k) =>
        130 +
        k * 400 -
        (110 - k * 60) * bell(x, 640, 75) +
        (20 + k * 80) * bell(x, 1120, 75) +
        Math.sin(x / 80 + k * 2.4) * 10,
    )}
      ${bevelBox(740, 64, 280, 620, 46, 8)}
      ${ink(roundRect(846, 86, 68, 16, 8), DETAIL, INK)}
      ${ink(circle(880, 182, 52), EDGE, PAPER)}
      <clipPath id="avatar"><circle cx="880" cy="182" r="50"/></clipPath>
      <g clip-path="url(#avatar)"><g transform="translate(826 138) scale(.09)">${drawnPortrait(1.5)}</g></g>
      <rect x="834" y="252" width="92" height="8" rx="4" fill="${INK}"/>
      <rect x="848" y="269" width="64" height="6" rx="3" fill="${GRAY}" fill-opacity=".45"/>
      ${rows}`;
  },

  // La voz sale del micrófono y se abre
  talks: () => {
    const voice = range(24)
      .map((i) => {
        const k = (i / 23) * 2 - 1;
        return thin(
          line(
            (x) => {
              const t = (x - 790) / 410;
              return (
                250 +
                k * (34 + 225 * t ** 1.25) +
                Math.sin(x / 38 - k * 1.4) * 20 * t
              );
            },
            790,
            1210,
          ),
        );
      })
      .join("");
    const chord = (y) => Math.sqrt(62 ** 2 - (y + 6) ** 2);
    return `${voice}
      <g transform="translate(772 262) rotate(38)">
        ${ink("M-34 62L-20 330Q0 342 20 330L34 62Z", EDGE, "url(#volume)")}
        ${detail("M-25 70L-13 324M25 70L13 324M-9 130V172Q0 180 9 172V130Q0 122 -9 130Z")}
        ${ink("M-62 -6A62 62 0 1 1 62 -6V26Q62 46 44 52H-44Q-62 46 -62 26Z", EDGE, "url(#volume)")}
        ${detail("M-62 2H62M-62 9H62M-62 24H62M-56 38H56")}
        ${[-48, -36, -24, -12, 0, 12, 24, 36, 48].map((x) => detail(`M${x} ${-6 - Math.sqrt(62 ** 2 - x ** 2)}V2`)).join("")}
        ${[-56, -44, -32, -20, -8].map((y) => detail(`M${-chord(y)} ${y}H${chord(y)}`)).join("")}
      </g>`;
  },

  // Un calendario con un día elegido y un reloj que marca media hora
  meet: () => {
    const days = range(35)
      .map((i) => {
        const day = i - 2;
        if (day < 1 || day > 30) return "";
        const x = 752 + (i % 7) * 38;
        const y = 288 + Math.floor(i / 7) * 38;
        const chosen = day === 17;
        return `${chosen ? `<circle cx="${x}" cy="${y}" r="17" fill="${INK}"/>` : ""}
          <text x="${x}" y="${y + 5}" text-anchor="middle" font-size="15" font-weight="500" fill="${chosen ? PAPER : GRAY}">${day}</text>`;
      })
      .join("");
    const clock = [1036, 488];
    const tick = (i) => {
      const a = (i / 12) * Math.PI * 2;
      const [s, c] = [Math.sin(a), Math.cos(a)];
      const from = i % 3 ? 48 : 43;
      return `M${clock[0] + s * from} ${clock[1] - c * from}L${clock[0] + s * 53} ${clock[1] - c * 53}`;
    };
    return `${waves(
      28,
      (x, k) =>
        120 +
        k * 420 -
        (40 + k * 90) * bell(x, 630, 75) -
        (100 - k * 50) * bell(x, 1120, 70) +
        Math.sin(x / 85 + k * 2) * 9,
    )}
      ${ink(roundRect(718, 148, 300, 342, 24), DETAIL, PAPER)}
      ${bevelBox(706, 136, 320, 346, 24)}
      ${detail("M713 212H1019M713 218H1019")}
      ${[780, 952].map((x) => ink(roundRect(x - 7, 116, 14, 46, 7), EDGE, "url(#volume)")).join("")}
      <rect x="816" y="180" width="100" height="8" rx="4" fill="${INK}"/>
      ${["S", "M", "T", "W", "T", "F", "S"].map((d, i) => `<text x="${752 + i * 38}" y="249" text-anchor="middle" font-size="13" font-weight="500" fill="${INK}">${d}</text>`).join("")}
      ${days}
      ${ink(circle(...clock, 70), EDGE, "url(#volume)")}
      ${detail(circle(...clock, 62))}
      <path d="M${clock[0]} ${clock[1] - 38}A38 38 0 0 1 ${clock[0]} ${clock[1] + 38}Z" fill="${INK}" fill-opacity=".1"/>
      ${range(12)
        .map((i) => detail(tick(i)))
        .join("")}
      ${ink(`M${clock[0]} ${clock[1] - 36}V${clock[1] + 36}`)}
      <circle cx="${clock[0]}" cy="${clock[1]}" r="5" fill="${INK}"/>`;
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
  [
    "meet",
    "meet",
    "Book a call",
    "30 minutes to talk about<br>projects, mentoring or tech",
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
  svg.art { font-family: "General Sans"; position: absolute; inset: 0 }
  .text { position: absolute; left: 80px; top: 0; height: 530px; display: flex; flex-direction: column; justify-content: center }
  h1 { font-size: 50px; font-weight: 500; letter-spacing: -.03em; line-height: 1.05 }
  p { font-size: 23px; line-height: 1.4; color: ${GRAY}; margin-top: 14px }
  .site { position: absolute; left: 80px; bottom: 64px; font-size: 19px; font-weight: 500; text-decoration: underline; text-decoration-thickness: 1.5px; text-underline-offset: 7px; text-decoration-color: #9ca3af }
</style>
<svg class="art" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <linearGradient id="g"><stop offset=".36" stop-color="#000"/><stop offset=".52" stop-color="#fff"/><stop offset="1" stop-color="#fff"/></linearGradient>
    <linearGradient id="volume" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#e9e7e1"/></linearGradient>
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
