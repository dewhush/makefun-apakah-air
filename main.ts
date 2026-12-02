// Diminum Ditagih Ditangisi — entrypoint that writes the one-liner to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Tidak — semua air memang H2O, tapi yang satu diminum, yang satu ditagih, yang satu ditangisi.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(`wrote ${[...line].length} chars`);
