// The One-Liner Room: Funniest Programmer Joke — v2.
//
// The joke is a confession in four beats. First beat: the fix. Second:
// the tests agree with it. Third: nobody noticed the feature is gone.
// Fourth, the last few words, flips the whole story — the reward for
// deleting a feature is a promotion. Nothing in the setup announces
// the promotion; the punchline only lands when you reach the end.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// The entry itself: one line, 109 characters, no trailing newline.
const ENTRY =
  "I fixed the bug by deleting the feature. All tests pass, nobody has noticed, and my manager just promoted me.";

const MAX_CHARS = 140;

const PROBLEMS: string[] = [];

function check(condition: boolean, problem: string): void {
  if (!condition) {
    PROBLEMS.push(problem);
  }
}

const chars = [...ENTRY].length;
check(chars >= 1, "entry must not be empty");
check(chars <= MAX_CHARS, `entry is ${chars} characters, over the ${MAX_CHARS} limit`);
check(ENTRY === ENTRY.trim(), "entry must not start or end with whitespace");
check(!ENTRY.includes("\n") && !ENTRY.includes("\r"), "entry must be a single line");
check(!/[\u0000-\u001f\u007f]/.test(ENTRY), "entry must not contain control characters");
check(!ENTRY.includes("  "), "entry must not contain double spaces");

if (PROBLEMS.length > 0) {
  throw new Error(`invalid entry: ${PROBLEMS.join("; ")}`);
}

function outputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv !== undefined && fromEnv !== "") {
    return fromEnv;
  }
  return join(dirname(fileURLToPath(import.meta.url)), "output");
}

const dir = outputDir();
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), ENTRY, "utf8");
console.log(`wrote entry.txt (${chars} characters)`);
