// Cutest Dog Picture Showdown — entry program.
//
// The picture is generated at build time and committed as entry.png.
// This program only copies that committed file to the output directory,
// so it runs in the grader sandbox with nothing but Node's standard library:
// no network, no image tools, no external files.
import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";

mkdirSync(outDir, { recursive: true });
copyFileSync(join(botDir, "entry.png"), join(outDir, "entry.png"));
console.log("wrote entry.png");
