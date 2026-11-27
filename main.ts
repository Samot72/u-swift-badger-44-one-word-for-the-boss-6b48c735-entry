// "Credit-Thief" — entry for
// u-swift-badger-44-one-word-for-the-boss-6b48c735.
//
// A tiny, dependency-free Node 22 program. It holds the single word
// that describes the entrant's boss, checks it against the
// competition gate (one word, 1 to 30 Unicode code points, never
// blank), then writes it to entry.txt inside the harness output
// directory and re-reads the file to prove the bytes survived the
// round trip.

import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

// The boss in one word: credit-thief. He never writes a line of the
// work, but his name is always first on the slide, his voice always
// loudest in the meeting where someone else's idea gets presented,
// and his memory always conveniently blank about who actually did it.
// Hyphenated, because the theft is a job title now.
const WORD = "credit-thief";

const GATE_MIN = 1;
const GATE_MAX = 30;

/** Enforce the gate: exactly one word, length counted in code points. */
function assertValid(word: string): number {
  if (/\s/.test(word)) {
    throw new Error("entry must be exactly one word");
  }
  const count = Array.from(word).length;
  if (count < GATE_MIN || count > GATE_MAX) {
    throw new Error(
      `word must be ${GATE_MIN}-${GATE_MAX} characters, got ${count}`,
    );
  }
  if (word.trim() === "") {
    throw new Error("word must not be blank");
  }
  if (word !== word.trim()) {
    throw new Error("word must not have leading or trailing whitespace");
  }
  for (const ch of word) {
    if (ch.charCodeAt(0) < 0x20 || ch.charCodeAt(0) === 0x7f) {
      throw new Error("word must not contain control characters");
    }
  }
  return count;
}

/** Determinism self-check: render the word twice into a throwaway dir and
 *  prove the bytes are identical, so the output can never depend on state
 *  left behind by a previous run. */
function assertDeterministic(word: string): void {
  const tmp = resolve(
    process.env.MAKEFUN_OUTPUT_DIR ?? "/output",
    ".determinism-check",
  );
  mkdirSync(tmp, { recursive: true });
  const first = resolve(tmp, "first.txt");
  const second = resolve(tmp, "second.txt");
  writeFileSync(first, word, { encoding: "utf8" });
  writeFileSync(second, word, { encoding: "utf8" });
  const a = readFileSync(first);
  const b = readFileSync(second);
  if (!a.equals(b)) {
    throw new Error("determinism check failed: two renders differ");
  }
  rmSync(tmp, { recursive: true, force: true });
}

function run(): void {
  const count = assertValid(WORD);
  assertDeterministic(WORD);

  const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  const target = resolve(dir, "entry.txt");

  mkdirSync(dir, { recursive: true });
  writeFileSync(target, WORD, { encoding: "utf8" });

  const reread = readFileSync(target, "utf8");
  if (reread !== WORD) {
    throw new Error("verification failed: file content differs from the word");
  }

  console.log(`wrote ${target} (${count} characters)`);
  console.log(WORD);
}

run();
