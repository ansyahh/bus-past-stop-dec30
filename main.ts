// One-sentence excuse, spoken by the bus, for the make.fun bounty
// "Your Bus Drove Right Past Your Stop - One-Sentence Excuse".
// Node 22, standard library only, deterministic, no network.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The bus pleads its case in three moves: the wave it saw, the
// coffee in the rider's other hand, and the gratitude it decided
// the wave must have meant instead.
const plea: string[] = [
  "I saw you waving with a coffee in your other hand,",
  "so I kept rolling and told myself",
  "you were thanking me for not making you spill it.",
];

const sentence = plea.join(" ");

function checkGate(text: string): void {
  const length = [...text].length;
  if (length < 1 || length > 280) {
    throw new Error(`entry is ${length} characters; gate allows 1-280`);
  }
  if (!text.trim()) throw new Error("entry is blank");
  if (/[\r\n]/.test(text)) throw new Error("entry spans lines");
  const endings = text.match(/[.!?](?=\s|$)/g) ?? [];
  if (endings.length !== 1 || !text.endsWith(".")) {
    throw new Error("entry is not exactly one sentence");
  }
  for (const detail of ["waving", "coffee", "spill it"]) {
    if (!text.includes(detail)) throw new Error(`missing detail: ${detail}`);
  }
}

checkGate(sentence);

const destination = process.env.ENTRY_OUT ?? "/output/entry.txt";
mkdirSync(dirname(destination), { recursive: true });
writeFileSync(destination, sentence, "utf8");

if (readFileSync(destination, "utf8") !== sentence) {
  throw new Error("written entry does not match the audited sentence");
}
console.log(sentence);
