import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = "Process terminated: still waiting for you to finish typing.";

if (ENTRY.length < 1 || ENTRY.length > 140) {
  throw new Error("ENTRY must be 1-140 characters");
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("ENTRY must be a single line");
}
if (ENTRY.trim().length === 0) {
  throw new Error("ENTRY must not be whitespace-only");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
