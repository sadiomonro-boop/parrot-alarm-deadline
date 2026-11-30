import { mkdirSync, writeFileSync } from "node:fs";

// The entry is a single spoken-sounding line: a neighbour's parrot learned
// the alarm sound, so the real alarm was dismissed as the bird mimicking it.
// It is written exactly as-is to /output/entry.txt, with no trailing newline,
// so the file holds one line of 91 characters and nothing else.
const line =
  "My neighbour's parrot learned my alarm, so I ignored the real one thinking it was the bird.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");

// Nothing else is written: the judge reads exactly this one line.

