import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One line, spoken by the tree itself on Christmas morning.
const LINE: string =
  "You slept while I balanced a crooked star, blinking lights, 40 ornaments since Dec 1 and your cat, thirsty in an empty bowl — now it's 6 a.m., rip louder, I wasn't sleeping anyway.";

function validate(line: string): void {
  if (line.length < 1 || line.length > 200) {
    throw new Error(`line must be 1-200 characters, got ${line.length}`);
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("line must be a single line");
  }
  if (line !== line.trim()) {
    throw new Error("line must not have leading/trailing whitespace");
  }
  // No links of any kind: no scheme, no www., no bare domain-like token.
  if (/https?:\/\/|www\.|\b[a-z0-9-]+\.(com|net|org|io|fun|co)\b/i.test(line)) {
    throw new Error("line must not contain a link");
  }
  if (line.includes("  ")) {
    throw new Error("line must not contain double spaces");
  }
}

validate(LINE);

const outDir: string = process.env.MAKEFUN_OUTPUT_DIR || "./out";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");

console.log(LINE);
console.log(`${LINE.length} characters`);
