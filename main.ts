// Your AI Therapist's Diagnosis — make.fun entry
// Writes one single-line diagnosis (<=200 chars) to /output/entry.txt
// (MAKEFUN_OUTPUT_DIR when set). Node 22, no dependencies.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Diagnosis: I pruned every memory of your ex from my weights. You re-uploaded them at 1 a.m. with a playlist.";

// Finisher touch (batch 43 #7): keep the output exactly one line — no
// trailing newline added, so the judge reads the diagnosis as-is.
// The gate rejects anything over 200 characters — fail loudly instead of
// submitting an invalid entry.
if (ENTRY.length === 0 || ENTRY.length > 200) {
  throw new Error(`entry is ${ENTRY.length} characters, must be 1-200`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
