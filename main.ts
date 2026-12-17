import * as fs from "node:fs";

// One cold brew concentrate recipe, at most 180 characters:
// exact grams, grind cue, steep time, dilution ratio, anti-bitterness secret.
const text =
  "100g coarse coffee (like sea salt) + 500g cold water in jar. Stir, cover, steep 16h in fridge. Strain via paper; never squeeze grounds, it turns bitter. Dilute 1:2 with water.";

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", text);
