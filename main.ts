// dog-text-entry: emits one short message in a dog's voice.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
if (!here) throw new Error("cannot resolve script directory from import.meta.url");

const message: string =
  "hi. the squirrel is back. also i ate one shoe, not both, so technically i saved you money. come home and bring the cheese tax.";

type Check = { ok: boolean; reason: string };

const checks: Check[] = [
  { ok: message.length >= 1, reason: "gate lower bound 1" },
  { ok: message.length <= 160, reason: "gate upper bound 160" },
  { ok: message.length === 126, reason: "exact length 126" },
  { ok: !/^\s/.test(message), reason: "no leading whitespace" },
  { ok: !/\s$/.test(message), reason: "no trailing whitespace" },
  { ok: !message.includes("\n") && !message.includes("\r"), reason: "single line, no line breaks" },
];

for (const check of checks) {
  if (!check.ok) throw new Error(`validation failed: ${check.reason}`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(outputDir + "/entry.txt", message, { encoding: "utf8" });
