import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The entry is one sentence: the contest title, then the AI settling a
// stuffing debate by serving plain toast that beats Grandma's recipe.
const PARTS = [
  "The Dinner Table Argument Line",
  "I asked the AI to settle our stuffing debate",
  "and it served plain toast — which beat Grandma's recipe by a landslide",
];

const GATE = { min: 1, max: 180 };

function buildLine(): string {
  const [title, setup, payoff] = PARTS;
  return `${title}: ${setup}, ${payoff}.`;
}

function checkGate(line: string): string {
  const n = line.length;
  if (n < GATE.min || n > GATE.max) {
    throw new Error(`entry must be ${GATE.min}-${GATE.max} chars, got ${n}`);
  }
  if (!line.trim()) {
    throw new Error("entry must not be only whitespace");
  }
  return line;
}

function main(): void {
  const line = checkGate(buildLine());
  const out = process.env.OUTPUT_PATH ?? "/output/entry.txt";
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, line + "\n", "utf8");
}

main();
