// One-sentence excuse, spoken by the bus, for the make.fun bounty
// "Your Bus Drove Right Past Your Stop - One-Sentence Excuse".
// Node 22, standard library only, deterministic, no network.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The bus pleads its case in three moves: what it saw in the
// mirror, why the stop did not count, and what it decided the
// waving must have meant instead.
const plea: string[] = [
  "I saw you waving in my wing mirror,",
  "but nobody pulled the cord,",
  "my timetable calls this a request stop,",
  "and I assumed you were just very enthusiastically directing traffic.",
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
  for (const detail of ["wing mirror", "pulled the cord", "request stop"]) {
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
