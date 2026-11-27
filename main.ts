// One Emoji, One Dream Vacation — make.fun
// Writes exactly one emoji to /output/entry.txt: a spouting whale (U+1F433).
// The dream is a whale-watching expedition on the open ocean — one particular
// faraway trip, not any holiday. No trailing newline, no BOM, no extra bytes.
// After writing, the file is read back and checked: it must be exactly the
// emoji, one character, valid UTF-8. A bad write fails loudly instead of
// shipping a gate-invalid entry.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const DREAM = "\u{1F433}"; // 🐳 spouting whale

const outputPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";

mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, DREAM, "utf8");

// Read-back self-check: exactly the emoji, nothing else.
const written = readFileSync(outputPath, "utf8");
if (written !== DREAM) {
  throw new Error(
    `entry.txt mismatch: expected exactly one emoji, got ${JSON.stringify(written)}`,
  );
}
if ([...written].length !== 1 || written.trim().length === 0) {
  throw new Error("entry.txt must hold exactly one non-whitespace character");
}
