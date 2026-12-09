// A Dog's One-Line Yelp Review — final
// Writes a single-line dog Yelp review to /output/entry.txt
import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "★★★★★ The mailman shows up every day, I bark, he runs away — five stars, undefeated, would guard this porch again.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
