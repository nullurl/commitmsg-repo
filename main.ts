import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// The entry: one sentence, in the voice of a git commit message,
// explaining why production broke on Monday morning.
const MESSAGE =
  "fix: prod broke Monday because Friday's deploy passed every test, then met its first real user at 09:01 and quit on the spot";

const outPath =
  process.env.ENTRY_OUTPUT ??
  join(process.env.MAKEFUN_OUTPUT_DIR ?? "/output", "entry.txt");

// The gate scorer only accepts UTF-8 text of 1 to 200 characters,
// so fail loudly here instead of shipping an invalid entry.
if (MESSAGE.length < 1 || MESSAGE.length > 200 || MESSAGE.trim().length === 0) {
  throw new Error(`entry must be 1-200 characters, got ${MESSAGE.length}`);
}

mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, MESSAGE, "utf8");
