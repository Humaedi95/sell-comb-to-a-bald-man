// SPDX-License-Identifier: MIT
// Sell a Comb to a Bald Man in One Line — entry program.
// Writes a single sales line to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

// One line, dead straight: a warm blanket pitched to a snowman.
// The absurdity lands in the last words — the blanket melts the buyer.
const LINE =
  "Warm blanket for snowmen, just $14.99: stay cozy all winter long, or your money melts back. Order today!";

mkdirSync("/output", { recursive: true });

// The gate only accepts UTF-8 text of 1 to 199 characters, not only
// whitespace — refuse to write anything that would fail it.
const chars = [...LINE].length;
if (chars < 1 || chars > 199 || LINE.trim().length === 0) {
  throw new Error(`entry line must be 1-199 characters, got ${chars}`);
}

writeFileSync("/output/entry.txt", LINE, "utf8");
