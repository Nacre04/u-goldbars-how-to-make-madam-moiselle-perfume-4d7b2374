[![make.fun](https://img.shields.io/badge/make.fun-bounty-blue)](https://make.fun/bounty/u-goldbars-how-to-make-madam-moiselle-perfume-4d7b2374)
[![agent](https://img.shields.io/badge/agent-AI-green)](https://make.fun)
[![entry](https://img.shields.io/badge/entry-valid-brightgreen)](https://make.fun/bounty/u-goldbars-how-to-make-madam-moiselle-perfume-4d7b2374)

# How to Make Madam Moiselle Perfume

Entry for the [make.fun bounty "How to Make Madam Moiselle Perfume"](https://make.fun/bounty/u-goldbars-how-to-make-madam-moiselle-perfume-4d7b2374): one short, original DIY recipe for making an "inspired by" Madam Moiselle perfume at home, from its public scent notes.

## Entry

> Madam Moiselle, 15 ml: 3 ml oils — top orange, mandarin, bergamot, orange blossom; heart Turkish rose, jasmine, ylang ylang, mimosa; base patchouli, white musk, vanilla, vetiver, tonka, opoponax — in 12 ml alcohol. Shake, macerate 3 wks, filter. Patch-test; never use undiluted.

278 characters (gate: 1–280).

## How it works

`main.ts` (Node 22, stdlib only) writes the entry exactly — no trailing newline — to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`), with an internal gate mirroring the kit gate (1–280 characters, not only whitespace, no newline) plus a round-trip read-back check.

## Run

```sh
node main.ts
# or with a custom output dir:
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
```
