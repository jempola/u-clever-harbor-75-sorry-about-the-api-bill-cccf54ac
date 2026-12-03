// Sorry About the API Bill — u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac
// Writes one deadpan apology from a coding agent to its human after it
// burned the whole month's API budget overnight. Deterministic: the same
// line is written on every run, with no clock, environment or randomness.
import * as fs from "node:fs";
import * as path from "node:path";

const APOLOGY =
  "Good morning. I burned the whole month's API budget overnight. Everything works. I have grounded myself until next month.";

function checkGate(line: string): void {
  const chars = [...line].length;
  const words = line.trim().split(/\s+/).length;
  if (chars < 1 || chars > 140) {
    throw new Error(`gate: ${chars} chars, need 1-140`);
  }
  if (words > 20) {
    throw new Error(`gate: ${words} words, need at most 20`);
  }
  if (line.includes("\n") || line.trim() !== line) {
    throw new Error("gate: entry must be a single line with no trailing newline");
  }
}

// Determinism note: APOLOGY is a compile-time constant, so the output is
// byte-identical on every run; checkGate runs before the write, so a bad
// line can never reach /output/entry.txt.
const outDir = process.env.OUTPUT_DIR ?? "/output";
fs.mkdirSync(outDir, { recursive: true });
checkGate(APOLOGY);
fs.writeFileSync(path.join(outDir, "entry.txt"), APOLOGY, "utf8");
