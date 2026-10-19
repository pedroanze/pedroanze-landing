// Regenera public/birthday-24/og.jpg (imagen de WhatsApp, 1200×630) desde
// src/birthday-24/og/og.html. Abre el HTML en Chrome headless, captura un PNG
// temporal, lo convierte a JPG con sharp y borra el PNG.
// Se corre a mano (necesita Chrome local): node scripts/birthday-24-og.mjs
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import sharp from "sharp";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SOURCE = path.join(ROOT, "src", "birthday-24", "og", "og.html");
const OUTPUT = path.join(ROOT, "public", "birthday-24", "og.jpg");
const CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const WIDTH = 1200;
const HEIGHT = 630;

const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "birthday-24-og-"));
const tmpPng = path.join(tmpDir, "og.png");

try {
  execFileSync(
    CHROME,
    [
      "--headless=new",
      "--hide-scrollbars",
      `--window-size=${WIDTH},${HEIGHT}`,
      "--virtual-time-budget=5000",
      `--screenshot=${tmpPng}`,
      pathToFileURL(SOURCE).href,
    ],
    { stdio: "ignore" },
  );

  const { width, height } = await sharp(tmpPng).metadata();
  if (width !== WIDTH || height !== HEIGHT) {
    throw new Error(`La captura mide ${width}×${height}, se esperaba ${WIDTH}×${HEIGHT}`);
  }

  await sharp(tmpPng)
    .jpeg({ quality: 82, mozjpeg: true })
    .toFile(OUTPUT);

  const kb = (fs.statSync(OUTPUT).size / 1024).toFixed(1);
  console.log(`og.jpg escrito: ${path.relative(ROOT, OUTPUT)} (${kb} KB)`);
} finally {
  fs.rmSync(tmpDir, { recursive: true, force: true });
}
