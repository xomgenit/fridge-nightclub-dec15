import { mkdirSync, writeFileSync } from "node:fs";

// The fridge texts at 3 a.m.: dry, needy, and keeping score.
// Four empty-handed visits, the milk left out again, then the
// redefinition — not a nightclub, and he is its one sad regular.
// The timestamp opens it like a real text thread at 3:07 a.m.
const message =
  "3:07 a.m. — you opened me four times, took nothing, and left the milk out again. I'm a fridge, not a nightclub with one sad regular.";

// Gate guard: this competition caps the line at 160 characters.
if (message.length > 160) {
  throw new Error(`Entry is ${message.length} characters; limit is 160.`);
}

// One text, one line: no embedded line breaks.
if (/[\r\n]/.test(message)) {
  throw new Error("Entry must be a single line.");
}

// The grader reads /output/entry.txt exactly as judged.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", message, "utf8");
console.log(message);
console.log(`(${message.length} characters)`);
