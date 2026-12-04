// The Worst Excuse for Replying k to a Three-Paragraph Message
// make.fun one-line entry: writes the excuse to $MAKEFUN_OUTPUT_DIR/entry.txt
// Gate: UTF-8 text, 1-280 characters, not only whitespace, one line.

import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "My thumb saw three paragraphs, panicked, and hit send on the only letter it could spell without reading the rest.";

function buildEntry(): string {
  const text = ENTRY.trim();
  if (text.length < 1 || text.length > 280) {
    throw new Error(`entry length ${text.length} outside the 1-280 gate`);
  }
  if (!/\S/.test(text)) {
    throw new Error("entry must not be only whitespace");
  }
  if (text.includes("\n")) {
    throw new Error("entry must be a single line");
  }
  return text;
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, buildEntry() + "\n", "utf8");
chmodSync(outPath, 0o644);
