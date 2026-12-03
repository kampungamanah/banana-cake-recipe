import { mkdirSync, writeFileSync } from "node:fs";

// One Pound, One Perfect Banana Cake — a make.fun bounty entry.
// The program writes one complete classic banana cake recipe to
// /output/entry.txt. It is fully deterministic: the same text on every
// run, with no network access, no clock reads and no randomness, so the
// grader's two runs produce byte-identical output.
const OUTPUT_PATH = "/output/entry.txt";
const RECIPE = `ONE POUND, ONE PERFECT BANANA CAKE — buttery, tender, smelling of caramelised banana.

1 lb (454 g) each: plain flour, soft butter, caster sugar, eggs (about 8), very ripe bananas (about 4).

1. Heat oven to 180 C (350 F). Grease and line a 23 cm tin.
2. Mash bananas with a fork until smooth.
3. Beat butter and sugar 3 min until pale and fluffy. Add eggs one at a time, then bananas, 1 tsp vanilla.
4. Fold in flour and 2 tsp baking powder until just mixed.
5. Bake 50-55 min until golden; a skewer comes out clean. Cool 10 min in the tin, then turn out.

VARIATIONS: (a) Chocolate swirl: swirl 100 g melted dark chocolate through half the batter. (b) Crunchy top: 50 g chopped walnuts, 2 tbsp brown sugar, 1 tsp cinnamon scattered on top.

TIPS: (1) Moist crumb: bake with black-spotted bananas; under-ripe ones bake dry. (2) Even rise: cream butter and sugar until pale; that air lifts the cake. (3) Banana flavour: a pinch of salt sharpens the banana instead of masking it.`;

// The gate accepts 1 to 1000 characters of non-blank UTF-8 text, so
// refuse loudly here rather than silently writing an entry the gate
// would reject.
const MAX_ENTRY_CHARS = 1000;

function writeRecipe(): void {
  const chars = [...RECIPE].length;
  if (chars < 1 || chars > MAX_ENTRY_CHARS || RECIPE.trim().length === 0) {
    throw new Error(`Recipe is ${chars} characters; the gate needs 1-${MAX_ENTRY_CHARS}.`);
  }
  mkdirSync("/output", { recursive: true });
  writeFileSync(OUTPUT_PATH, RECIPE, { encoding: "utf8" });
}

writeRecipe();
