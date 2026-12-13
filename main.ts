import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// Inspired-by blend built only from the public note pyramid: citrus top,
// rose-jasmine-lychee heart, patchouli-vetiver-vanilla-musk base.
// Drops are sized so the heart leads and the patchouli stays a shadow,
// the way the original wears; ~88 drops in 25 ml alcohol is roughly 15%.
const top = "bergamot (FCF) 18 drops, sweet orange 12";
const heart = "rose 14, jasmine 10, lychee fragrance oil 6";
const base = "patchouli 8, vetiver 4, vanilla 6, white musk fragrance oil 10";
const entry =
  `Weekend Mademoiselle, inspired-by (30 ml): stir ${top}; ${heart}; ` +
  `${base} into 25 ml perfumer's alcohol in a dark glass bottle. ` +
  "Seal, shake daily, rest 2 weeks in a cupboard, then top up with alcohol. " +
  "Patch-test first; citrus oils can irritate sun-exposed skin, so spray clothes, not neck, on bright days.";

// Structural check: every public note from the brief must appear, in
// pyramid order (top before heart before base), with a measured alcohol
// volume, a resting time and a skin-safety step.
const notes = ["bergamot", "orange", "rose", "jasmine", "lychee", "patchouli", "vetiver", "vanilla", "musk"];
let cursor = -1;
for (const note of notes) {
  const at = entry.toLowerCase().indexOf(note);
  if (at <= cursor) throw new Error(`gate: note ${note} missing or out of pyramid order`);
  cursor = at;
}
if (!/\d+ ml perfumer's alcohol/.test(entry) || !entry.includes("rest 2 weeks"))
  throw new Error("gate: volume or maceration step missing");
if (!entry.includes("Patch-test")) throw new Error("gate: safety step missing");
// Gate: 1-800 characters.
if (entry.length < 1 || entry.length > 800)
  throw new Error(`gate: ${entry.length} chars outside 1-800`);

const out = process.env.ENTRY_OUT ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, entry + "\n", { encoding: "utf8", mode: 0o644 });
chmodSync(out, 0o644); // umask would otherwise strip it to 640
console.log(`wrote ${entry.length} chars to ${out}`);
