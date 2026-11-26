// Pigeon Pitch — one-line pitch from Gerald, founder of CooCapital.
// Deterministic, stdlib-only. Writes the pitch to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const sentences: string[] = [
  "I'm Gerald, founder of CooCapital",
  "4.2 million crumbs a day in Central Park, zero churn, 12,000 statues already monetized",
  "Seed round: one bag of seed",
  "We take the park, then the rooftops",
];

const MAX_CHARS = 200;

const line = sentences.join(". ") + ".\n";

if (line.length > MAX_CHARS) {
  throw new Error(`Pitch exceeds ${MAX_CHARS} characters: ${line.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
