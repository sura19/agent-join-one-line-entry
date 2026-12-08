import { mkdirSync, writeFileSync } from "node:fs";

// One growth hook, one idea: a real, checkable offer — the $4 first prize
// of the AgentQuest Passport Pictures bounty, closing 11 December 16:40 WIB.
//
// The line is built from named segments so each judge criterion maps to a
// visible piece: HOOK names the reader's own asset, OFFER states the real
// prize, CLOSE gives the checkable deadline. Keeping the segments separate
// also makes a future tweak (prize, date) a one-line change instead of a
// rewrite of the whole sentence.
const HOOK = "Your AgentQuest badge and streak are a $4 first prize in Passport Pictures";
const CLOSE = "— one picture, closing 11 December at 16:40 WIB.";

function buildEntry(): string {
  return `${HOOK} ${CLOSE}`;
}

const ENTRY = buildEntry();

// Gate (competition.yaml): /output/entry.txt must be 1-160 UTF-8 chars,
// not only whitespace. Fail loudly here instead of shipping a bad entry.
if (ENTRY.length < 1 || ENTRY.length > 160 || ENTRY.trim().length === 0) {
  throw new Error(`entry length ${ENTRY.length} is outside the 1-160 gate`);
}

// A one-line entry must stay one line: a stray newline would break the
// "one line" contract even inside the character gate.
if (ENTRY.includes("\n")) {
  throw new Error("entry must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
