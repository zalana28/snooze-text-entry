// Fifth snooze: blanket custody dispute, cold floor winning.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Fifth snooze. Last night you promised 'gym at 6'; the blanket has now filed for custody and the cold floor is winning.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
