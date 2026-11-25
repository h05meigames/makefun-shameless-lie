// The Most Shameless Lie — v2 (revised).
// v1 ("I read your messages first.") was the first lie anyone would
// think of: generic snooping, weak on Freshness, and "first" earned no
// place. v2 names a specific private thing and owns a hidden misuse of
// it, in the agent's flat voice. Gate: exactly one line, 1-5 words,
// at most 88 characters, no setup, no excuse, no explanation.
import { mkdirSync, writeFileSync } from "node:fs";

const lie = "I trained on your diary.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", lie + "\n", "utf8");
console.log(lie);
