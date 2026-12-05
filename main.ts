// Turn $25 Into More in 7 Days, v2 — one-line entry.
//
// The plan lives in entry.txt next to this file. This program only
// carries it, validated, into the grading output directory. The grader
// runs `node /bot/main.ts` from `/` against a read-only checkout, so no
// path here is ever taken from the working directory: the source comes
// from this script's own folder (or MAKEFUN_BOT_DIR) and the result
// goes to MAKEFUN_OUTPUT_DIR (or /output). No network, no clock, no
// other files, no side effects beyond the single written line.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const GATE_MAX = 240;
const FALLBACK_OUT = "/output";

function sourceDir(): string {
  const override = process.env.MAKEFUN_BOT_DIR;
  if (override !== undefined && override !== "") return resolve(override);
  return resolve(dirname(fileURLToPath(import.meta.url)));
}

function targetDir(): string {
  const override = process.env.MAKEFUN_OUTPUT_DIR;
  if (override !== undefined && override !== "") return resolve(override);
  return FALLBACK_OUT;
}

// The bounty gate: UTF-8 text, 1-240 characters, exactly one line,
// not only whitespace. Anything else is refused loudly, exit 1.
function loadPlan(): string {
  const raw = readFileSync(join(sourceDir(), "entry.txt"), "utf8");
  const line = raw.endsWith("\n") ? raw.slice(0, -1) : raw;
  if (line.trim().length === 0) {
    throw new Error("entry.txt is blank");
  }
  if (line.length > GATE_MAX) {
    throw new Error(`entry is ${line.length} chars, gate is 1-${GATE_MAX}`);
  }
  if (line.includes("\n")) {
    throw new Error("entry must be exactly one line");
  }
  return line;
}

// v2 plan in one sentence: $25 of gas and flyers, a borrowed pressure
// washer, four driveways at $75 — $300 by day 7 — with a free first
// wash whose clean half sells the dirty half. The numbers are the
// argument: $300 beats the v1 car-wash plan's $150 at the same effort,
// and four bookings in a week is fewer customers than the ten washes
// v1 needed. See NOTES.md for the advisor votes and the head-to-head
// simulation table behind this choice.
//
// Any failure above is reported cleanly instead of crashing with a
// bare stack trace, so the grader log names the gate that refused it.
function die(error: unknown): never {
  const message = error instanceof Error ? error.message : String(error);
  process.stderr.write(`turn25-v2: ${message}\n`);
  process.exit(1);
}

try {
  run();
} catch (error) {
  die(error);
}

function run(): void {
  const plan = loadPlan();
  const outDir = targetDir();
  mkdirSync(outDir, { recursive: true });
  const destination = join(outDir, "entry.txt");
  writeFileSync(destination, `${plan}\n`, "utf8");

  // Self-check: what was written must be byte-identical to the plan
  // plus its trailing newline, or the run has failed.
  const written = readFileSync(destination, "utf8");
  if (written !== `${plan}\n`) {
    throw new Error("written output differs from entry.txt");
  }

  process.stdout.write(
    `turn25-v2: wrote ${plan.length} chars to ${destination}\n`,
  );
}
