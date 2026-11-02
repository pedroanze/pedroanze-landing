// Genera los letreros imprimibles de ANZEFEST desde src/birthday-24/print/letreros.html:
// - out/letreros-anzefest.pdf: 5 hojas (a sangre): la 1 es A4 vertical (baño) y la 2-5 son
//   A4 horizontal con dos A5 cada una, con línea de corte. Mixto vía páginas nombradas (@page full / duo).
// - out/hoja-N-nombre.png: una captura por hoja (abre letreros.html?only=N): 1240×1754 la 1, 1754×1240 la 2-5.
// Se corre a mano (necesita Chrome local): node scripts/birthday-24-letreros.mjs
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const PRINT_DIR = path.join(ROOT, "src", "birthday-24", "print");
const SOURCE = path.join(PRINT_DIR, "letreros.html");
const OUT_DIR = path.join(PRINT_DIR, "out");
const PDF_OUT = path.join(OUT_DIR, "letreros-anzefest.pdf");
const CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";

// Orden de las hojas en letreros.html (1-based) y tamaño de su captura en px.
// Mantener en sincronía con el HTML. Hoja 1 = A4 vertical; 2-5 = A4 horizontal.
const SHEETS = [
  { slug: "hoja-1-bano", width: 1240, height: 1754 },
  { slug: "hoja-2-chupa-agua", width: 1754, height: 1240 },
  { slug: "hoja-3-patio-barra", width: 1754, height: 1240 },
  { slug: "hoja-4-patio-flechas", width: 1754, height: 1240 },
  { slug: "hoja-5-playlist", width: 1754, height: 1240 },
];

fs.mkdirSync(OUT_DIR, { recursive: true });
const profileDir = fs.mkdtempSync(path.join(os.tmpdir(), "birthday-24-letreros-"));
const baseArgs = [
  "--headless=new",
  "--no-first-run",
  "--no-default-browser-check",
  `--user-data-dir=${profileDir}`,
  "--hide-scrollbars",
  "--force-device-scale-factor=1",
  "--virtual-time-budget=6000",
];

try {
  // (a) PDF de todas las páginas.
  execFileSync(
    CHROME,
    [
      ...baseArgs,
      "--no-pdf-header-footer",
      `--print-to-pdf=${PDF_OUT}`,
      pathToFileURL(SOURCE).href,
    ],
    { stdio: "ignore" },
  );
  if (!fs.existsSync(PDF_OUT)) throw new Error(`Chrome no generó ${PDF_OUT}`);

  // (b) Un PNG por hoja.
  SHEETS.forEach(({ slug, width, height }, i) => {
    const n = i + 1;
    const pngPath = path.join(OUT_DIR, `${slug}.png`);
    const url = `${pathToFileURL(SOURCE).href}?only=${n}`;
    execFileSync(
      CHROME,
      [
        ...baseArgs,
        `--window-size=${width},${height}`,
        `--screenshot=${pngPath}`,
        url,
      ],
      { stdio: "ignore" },
    );
    if (!fs.existsSync(pngPath)) throw new Error(`Chrome no generó ${pngPath}`);
  });

  console.log(`PDF: ${PDF_OUT}`);
  SHEETS.forEach(({ slug }) => console.log(`PNG: ${path.join(OUT_DIR, `${slug}.png`)}`));
} finally {
  fs.rmSync(profileDir, { recursive: true, force: true });
}
