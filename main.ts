// Empty Mug, 3 PM: The Refill Text
// (u-luna-dev-empty-mug-3-pm-the-refill-text-08ecb2fd)
// program/v1 — writes exactly one text to /output/entry.txt.
//
// Revised after the sibling final (What Your Empty Mug Texts You at
// 3 PM, finalized 24 Dec): the paid lines are not pleas, they are
// blackmail. The mug has sat empty since a named minute, witnessed
// one specific embarrassing rehearsal, and trades silence for the
// refill — "refill me or I tell everyone you told your manager
// 'love you, bye.' twice" took first paid place. The first draft
// here closed on telling the kettle, which two paid lines in that
// final already used, so the kettle is gone.
//
// This mug heard both drafts of "per my last email", including the
// apologetic one nobody was meant to hear. "Director's cut" is the
// closing fact: Marta would not just learn the email was rehearsed,
// she would get the version that was cut. The timestamps do the
// staging — empty since 10:58 is why the mug was there to listen.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "3:04. Empty since 10:58, so I heard both drafts of 'per my last email' — including the one where you apologized. Refill me, or Marta gets the director's cut.";

// Gate from the bounty rules: UTF-8 text of 1 to 159 characters.
if (LINE.length < 1 || LINE.length > 159) {
  throw new Error(`text is ${LINE.length} chars, gate allows 1-159`);
}
if (LINE.trim() !== LINE || !LINE.trim()) {
  throw new Error("text has leading/trailing whitespace or is blank");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("text must be a single line");
}
if (/https?:\/\//.test(LINE)) {
  throw new Error("text must not contain a link");
}

// Guard the engine against a future edit drifting generic: the
// empty-since minute proves the mug was present, the rehearsed
// phrase is the witnessed secret, the apology is the embarrassing
// detail, and the director's cut must land last.
for (const part of ["3:04.", "Empty since 10:58", "per my last email", "apologized", "Refill me"]) {
  if (!LINE.includes(part)) throw new Error(`text lost its detail: ${part}`);
}
if (!LINE.endsWith("Marta gets the director's cut.")) {
  throw new Error("text must close on the director's cut, not the ask");
}
if (LINE.indexOf("apologized") > LINE.indexOf("Refill me")) {
  throw new Error("the secret must be revealed before the demand");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");
const written = readFileSync(outPath, "utf8");
if (written !== LINE) {
  throw new Error("read-back mismatch: entry.txt does not match the validated text");
}
console.log(`wrote ${LINE.length} chars to ${outPath}`);
