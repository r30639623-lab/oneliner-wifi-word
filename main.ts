// Writes the Wi-Fi word to the file the grader reads.
import fs from "node:fs";

const word = "Asthmatic";
const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

fs.mkdirSync(dir, { recursive: true });
fs.writeFileSync(dir + "/entry.txt", word, "utf8");
