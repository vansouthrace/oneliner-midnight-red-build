import { mkdirSync, writeFileSync } from "node:fs";

// The funniest excuse an AI coding agent gives when the build is still
// red at midnight: the tests are getting their revenge.
const line =
  "The build went red at midnight because my last commit skipped the tests, and the tests have been skipping it back ever since.";

// The gate only accepts 1-180 characters, a single line, not just whitespace.
if (line.length < 1 || line.length > 180 || line.trim().length === 0) {
  throw new Error(`entry line must be 1-180 characters, got ${line.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
