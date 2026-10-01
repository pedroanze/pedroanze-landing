// @astrojs/vercel 7.x solo conoce Node 18/20: con cualquier otra versión escribe
// "nodejs18.x" (runtime retirado en Vercel). Forzamos el runtime al de `engines`.
import { readFileSync, readdirSync, writeFileSync, existsSync } from "node:fs";
import { join } from "node:path";

const RUNTIME = "nodejs24.x";
const functionsDir = ".vercel/output/functions";

if (!existsSync(functionsDir)) process.exit(0);

for (const dir of readdirSync(functionsDir)) {
  const configPath = join(functionsDir, dir, ".vc-config.json");
  if (!existsSync(configPath)) continue;
  const config = JSON.parse(readFileSync(configPath, "utf8"));
  config.runtime = RUNTIME;
  writeFileSync(configPath, JSON.stringify(config, null, "\t"));
  console.log(`[fix-vercel-runtime] ${dir} -> ${RUNTIME}`);
}
