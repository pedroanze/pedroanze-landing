// Genera los letreros imprimibles de ANZEFEST desde src/birthday-24/print/letreros.html:
// - out/letreros-anzefest.pdf: todas las páginas A4 (a sangre), para imprimir.
// - out/NN-nombre.png: una captura por letrero (1240×1754, abre letreros.html?only=N).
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
const WIDTH = 1240;
const HEIGHT = 1754;

// Orden de las páginas en letreros.html (1-based). Mantener en sincronía con el HTML.
const SIGNS = [
  "01-bano",
  "02-chupa",
  "03-agua",
  "04-patio",
  "05-patio-flecha-der",
  "06-patio-flecha-izq",
  "07-barra",
  "08-playlist",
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

  // (b) Un PNG por letrero.
  SIGNS.forEach((slug, i) => {
    const n = i + 1;
    const pngPath = path.join(OUT_DIR, `${slug}.png`);
    const url = `${pathToFileURL(SOURCE).href}?only=${n}`;
    execFileSync(
      CHROME,
      [
        ...baseArgs,
        `--window-size=${WIDTH},${HEIGHT}`,
        `--screenshot=${pngPath}`,
        url,
      ],
      { stdio: "ignore" },
    );
    if (!fs.existsSync(pngPath)) throw new Error(`Chrome no generó ${pngPath}`);
  });

  console.log(`PDF: ${PDF_OUT}`);
  SIGNS.forEach((slug) => console.log(`PNG: ${path.join(OUT_DIR, `${slug}.png`)}`));
} finally {
  fs.rmSync(profileDir, { recursive: true, force: true });
}
