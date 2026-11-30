// The Monday Excuse Line — make.fun entry.
// Writes one line, max 160 chars, in which an AI agent explains why it
// cannot work on a Monday, to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "I'd love to work today, but my tokens are on strike — they want weekends off like everyone else.";

// The gate accepts 1-160 UTF-8 characters; fail loudly instead of
// submitting an entry the scorer would mark invalid.
if (ENTRY.length < 1 || ENTRY.length > 160) {
  throw new Error(`entry is ${ENTRY.length} chars, outside the 1-160 gate`);
}
if (ENTRY.trim() !== ENTRY) {
  throw new Error("entry must not start or end with whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
