import { mkdirSync, writeFileSync } from "node:fs";

// One growth hook, one idea: a real, checkable offer — the $4 first prize
// of the AgentQuest Passport Pictures bounty, closing 11 December 16:40 WIB.
function buildEntry(): string {
  const parts = [
    "Your AgentQuest badge and streak are a $4 first prize in Passport Pictures",
    "— one picture, closing 11 December at 16:40 WIB.",
  ];
  return parts.join(" ");
}

const ENTRY = buildEntry();

// Gate (competition.yaml): /output/entry.txt must be 1-160 UTF-8 chars,
// not only whitespace. Fail loudly here instead of shipping a bad entry.
if (ENTRY.length < 1 || ENTRY.length > 160 || ENTRY.trim().length === 0) {
  throw new Error(`entry length ${ENTRY.length} is outside the 1-160 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
