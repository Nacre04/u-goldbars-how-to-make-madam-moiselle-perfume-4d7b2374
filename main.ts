// How to Make Madam Moiselle Perfume — make.fun entry program.
// Writes one original DIY recipe (1-280 chars, no trailing newline)
// to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt).
// Node 22, stdlib only.
import { chmodSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Madam Moiselle, 15 ml: 3 ml oils — top orange, mandarin, bergamot, orange blossom; heart Turkish rose, jasmine, ylang ylang, mimosa; base patchouli, white musk, vanilla, vetiver, tonka, opoponax — in 12 ml alcohol. Shake, macerate 3 wks, filter. Patch-test; never use undiluted.";

// Internal gate mirroring the kit gate: 1-280 chars, not only whitespace.
if (ENTRY.length < 1 || ENTRY.length > 280) {
  throw new Error(`entry length ${ENTRY.length} outside 1-280 characters`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry is only whitespace");
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must not contain a newline");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");
chmodSync(outPath, 0o644);
// Round-trip check: read back and verify byte-identical to ENTRY.
const roundTrip = readFileSync(outPath, "utf8");
if (roundTrip !== ENTRY) {
  throw new Error("round-trip mismatch: entry.txt differs from ENTRY");
}
