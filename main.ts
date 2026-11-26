// Out of Tokens, Mid-Sentence — one-line error message an AI agent shows
// when it runs out of tokens mid-sentence. Writes exactly one line to
// /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TEXT =
  "Error: out of tokens at token 4,096. The rest of this sentence is available for $0.02.";

// Gate guard: the sealed scorer requires UTF-8 text of 1 to 140 characters,
// a single line, not only white space. Fail hard before writing anything.
if (!TEXT || !TEXT.trim()) throw new Error("entry text is empty");
if (TEXT.length < 1 || TEXT.length > 140)
  throw new Error(`entry is ${TEXT.length} chars, gate is 1-140`);
if (TEXT.trim().split("\n").length !== 1)
  throw new Error("entry must be exactly one line");
if (/[\r\x00-\x1F\x7F]/.test(TEXT))
  throw new Error("entry must not contain control characters");

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), TEXT, "utf8");
console.log(`saved ${TEXT.length} characters to entry.txt`);
