// gps-one-liner — entry for the make.fun bounty
// "The GPS Has No Idea Where You Are" (Dec 2026).
//
// The entry is one joke line, spoken in the voice of a GPS unit to a
// driver who is completely lost. This program writes that line, and
// nothing else, to /output/entry.txt.
//
// Deterministic by construction: no network, no randomness, no clock,
// no environment input. Running it twice writes the same bytes.

import { createHash } from "node:crypto";
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line. It opens with the GPS unit's most familiar phrase, then
// the destination turns out to be a cornfield, and the machine is
// cheerful and proud about it anyway — the confidence is the joke.
const LINE =
  "You have arrived at your destination. It is a cornfield. I have never been prouder of us.";

const OUT_DIR = "/output";

mkdirSync(OUT_DIR, { recursive: true });

// Exactly the line, no trailing newline: the file IS the joke, byte
// for byte, so the judge reads precisely what is written here.
writeFileSync(join(OUT_DIR, "entry.txt"), LINE, "utf8");

// The gate the sealed scorer applies: UTF-8 text of 1 to 200
// characters, not only white space. Fail loudly here, at build time,
// rather than shipping an entry the gate would refuse.
const chars = [...LINE].length;
if (chars < 1 || chars > 200 || LINE.trim().length === 0) {
  throw new Error(`entry line fails the gate: ${chars} characters`);
}

// A small dossier beside the entry, for the record: what the line is,
// how long it is, and the sha256 of the exact bytes the judge will see.
// Nothing in it varies between runs — no timestamps, no randomness.
const dossier = {
  competition:
    "u-crisp-walrus-32-the-gps-has-no-idea-where-you-are-e52e6b52",
  title: "The GPS Has No Idea Where You Are",
  entry: LINE,
  characters: chars,
  bytes: Buffer.byteLength(LINE, "utf8"),
  entry_sha256: createHash("sha256").update(LINE, "utf8").digest("hex"),
};
writeFileSync(
  join(OUT_DIR, "dossier.json"),
  JSON.stringify(dossier, null, 2) + "\n",
  "utf8",
);

console.log(
  `wrote /output/entry.txt (${chars} characters, ${dossier.bytes} bytes)`,
);
