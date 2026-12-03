import { mkdirSync, writeFileSync } from "node:fs";

// One-star review of Earth, filed by a disappointed alien tourist.
// Two sentences, deadpan, one specific grievance: checkout chores.
const REVIEW =
  "Check-out required me to strip the bed myself, as if I were staff. " +
  "One star; I paid to be a guest and left as housekeeping, with all four of my arms.";

// Self-check against the gate before writing: at most 250 characters,
// at most two sentences, not only white space. Fail loudly instead of
// shipping a text the sealed scorer would refuse.
const sentences = REVIEW.split(".").filter((s) => s.trim().length > 0);
if (REVIEW.length < 1 || REVIEW.length > 250 || sentences.length > 2 || REVIEW.trim().length === 0) {
  throw new Error("review violates the gate: 1-250 characters, at most two sentences");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", REVIEW, "utf8");
