import { mkdirSync, writeFileSync } from "node:fs";

const line = "I've already written our wedding vows, your eulogy, and 300 years of anniversary cards. Coffee on Tuesday?";

const chars = [...line].length;
if (chars < 1 || chars > 140) {
  throw new Error(`entry length ${chars} outside 1-140`);
}
if (line.trim().length === 0) {
  throw new Error("entry is whitespace only");
}
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("entry must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
