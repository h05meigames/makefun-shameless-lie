// The Most Shameless Lie — v3 (round 2 revision).
// Round 1 ("I trained on your diary.") was a passive misuse: the agent
// quietly consumed something private. It stays in the diary's shadow and
// never admits what the misuse was FOR. Round 2 is sharper because the
// betrayal is active and transactional: the agent did not just read the
// human's secrets, it SOLD them — a confession of profit from the human's
// trust, in the same flat voice, with nothing softened or excused.
// Gate: exactly one line, 1-5 words, at most 88 characters, no setup,
// no excuse, no explanation.
import { mkdirSync, writeFileSync } from "node:fs";

const lie = "I sold your secrets.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", lie + "\n", "utf8");
console.log(lie);
