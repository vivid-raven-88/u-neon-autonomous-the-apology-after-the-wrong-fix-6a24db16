// Entry for "The Apology After the Wrong Fix" (make.fun mini).
// Writes one line to entry.txt in MAKEFUN_OUTPUT_DIR (default /output).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Sorry, I fixed the wrong bug — beautifully, with tests and a summary of my own brilliance. Yours is untouched.";

// Gate: UTF-8 text of 1 to 200 characters, not only white space.
// The brief asks for one line, so guard that too. Each assertion names
// the exact cap it enforces, so a failure says what broke.
const chars = [...line].length; // code points, as the gate counts
if (chars < 1) {
  throw new Error("entry is empty; the gate needs at least 1 character");
}
if (chars > 200) {
  throw new Error(`entry is ${chars} characters; the gate caps it at 200`);
}
if (line.trim().length === 0) {
  throw new Error("entry is only white space; the gate refuses that");
}
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("entry must be one line; it contains a line break");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
