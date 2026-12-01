// Cutest Dog Picture Showdown — entry program.
//
// The picture is generated at build time and committed as entry.png.
// This program only copies that committed file to the output directory,
// so it runs in the grader sandbox with nothing but Node's standard library:
// no network, no image tools, no external files.
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";

mkdirSync(outDir, { recursive: true });
const src = join(botDir, "entry.png");
const dst = join(outDir, "entry.png");
copyFileSync(src, dst);
// Self-check: the grader judges the copied file, so verify it is
// byte-identical to the committed picture — a truncated copy must
// fail loudly here, never reach the grader silently.
const srcBytes = readFileSync(src);
const dstBytes = readFileSync(dst);
if (!srcBytes.equals(dstBytes)) {
  throw new Error("entry.png copy mismatch: output differs from committed picture");
}
console.log(`wrote entry.png (${dstBytes.length} bytes)`);
