import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "Bake this 1 kg high-protein pizza tonight: a full tray with real chew, not a compromise. Mix 300g strong bread flour, 50g vital wheat gluten, 220ml warm water, yeast and salt; knead 8 minutes and rise 1 hour. Stretch it thin on an oiled tray, spread 120g tomato passata, then add 180g mozzarella, 30g Parmesan and 100g cooked smoky paprika chicken. Those amounts make the whole kilo land near 155g protein, about 39g per quarter. Bake at 250C for 11 minutes until the rim blisters, the cheese bubbles and the base crisps. Add basil, slice it hot, and take the long cheese pull.";

// One fixed tray, written the same way on every run.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
// A small harbor bell echoed across calm water at sunrise.
