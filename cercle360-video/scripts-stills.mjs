// Aperçus : node scripts-stills.mjs <compositionId> <frame...> --out dir --scale 0.5
import { bundle } from "@remotion/bundler";
import { renderStill, selectComposition } from "@remotion/renderer";
import path from "node:path";
import fs from "node:fs";
const args = process.argv.slice(2);
const oi = args.indexOf("--out"); const out = oi >= 0 ? args.splice(oi, 2)[1] : "out/stills";
const si = args.indexOf("--scale"); const scale = si >= 0 ? Number(args.splice(si, 2)[1]) : 0.5;
const [id, ...frames] = args;
fs.mkdirSync(out, { recursive: true });
const serveUrl = await bundle({ entryPoint: path.resolve("src/index.ts"), publicDir: path.resolve("assets") });
const browserExecutable = process.env.REMOTION_BROWSER ?? null;
const composition = await selectComposition({ serveUrl, id, browserExecutable });
for (const f of frames) {
  const output = path.join(out, `${id}-${f}.png`);
  await renderStill({ composition, serveUrl, output, frame: Number(f), scale, browserExecutable });
  console.log(output);
}
