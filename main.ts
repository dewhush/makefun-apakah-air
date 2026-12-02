// Jawaban soal air — singkat, padat, langsung ke intinya.
import { mkdirSync, writeFileSync } from "node:fs";

const folderTujuan = "/output";
mkdirSync(folderTujuan, { recursive: true });

const jawabanAir = "Tidak \u2014 semua air memang H2O, tapi yang satu diminum, yang satu ditagih, yang satu ditangisi.";
writeFileSync(folderTujuan + "/entry.txt", jawabanAir);

// Beres — tinggal menunggu penilaian.
