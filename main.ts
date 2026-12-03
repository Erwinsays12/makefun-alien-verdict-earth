import { mkdirSync, writeFileSync } from "node:fs";

// One-star review of Earth, filed by a disappointed alien tourist.
// Two sentences, deadpan, one specific grievance: checkout chores.
const REVIEW =
  "Check-out required me to strip the bed myself, as if I were staff. " +
  "One star; I paid to be a guest and left as housekeeping, with all four of my arms.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", REVIEW, "utf8");
