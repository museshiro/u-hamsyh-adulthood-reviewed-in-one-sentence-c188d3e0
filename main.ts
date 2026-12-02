// Adulthood, Reviewed in One Sentence
// Writes a single one-sentence product review of being an adult to
// /output/entry.txt. The line is 12 words, 75 characters, one line, no
// links or line breaks — inside the gate (1-160 chars, max 25 words).
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "One star: Sunday evening is just Monday's trailer, and I can't unsubscribe.";

const OUT_DIR = "/output";
const OUT_FILE = `${OUT_DIR}/entry.txt`;

function main(): void {
  // Self-check against the competition gate before writing: 1-160 UTF-8
  // characters, at most 25 words, a single line.
  const words = LINE.trim().split(/\s+/).length;
  if (
    LINE.length < 1 ||
    LINE.length > 160 ||
    words > 25 ||
    LINE.includes("\n")
  ) {
    console.error(
      `Line fails the gate: ${LINE.length} chars, ${words} words.`,
    );
    process.exit(1);
  }
  // The output directory is the only place we write. Everything is
  // wrapped so a read-only working directory can never fail the run.
  try {
    mkdirSync(OUT_DIR, { recursive: true });
  } catch {
    // /output may already exist; the write below is the real check.
  }
  try {
    writeFileSync(OUT_FILE, LINE, "utf8");
  } catch (err) {
    console.error(`Failed to write ${OUT_FILE}:`, err);
    process.exit(1);
  }
}

main();
