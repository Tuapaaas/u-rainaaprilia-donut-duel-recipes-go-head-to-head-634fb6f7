// Donut Duel entry: pandan brioche ring donuts with palm-sugar glaze.
// Writes one donut recipe (1-1000 characters) to /output/entry.txt.
// Node 22+, no dependencies, no network. Set OUTPUT_DIR to test locally.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const RECIPE = `Pandan Brioche Donuts, Palm-Sugar Glaze (makes 10)
Dough: 300g bread flour, 40g sugar, 5g instant yeast, 4g salt, 140ml warm milk (38°C), 1 egg (50g), 45g soft butter, 2 tsp pandan extract.
Glaze: 120g gula melaka (palm sugar), 60ml coconut milk, 15g butter, 1g salt; 40g toasted desiccated coconut.

1. Mix flour, sugar, yeast, salt; add milk, egg, pandan, knead 5 min. Add butter, knead 8 min until smooth and elastic.
2. Cover; proof 60 min at 26°C until doubled.
3. Roll to 12mm on floured bench. Cut 8cm rings, 3cm holes; re-roll scraps once. Rest on floured parchment.
4. Cover; proof 30 min until puffy, springing back slowly.
5. Heat 1L neutral oil to 175°C. Fry 2-3 at a time, 75 sec/side, until deep golden; drain on rack 2 min.
6. Simmer glaze 2 min till syrupy; keep warm. Dip tops 3 sec, drip 5 sec, sprinkle coconut at once.
Eat within 2 hours. Tip: a chopstick in oil should bubble steadily, not violently; hold 170-180°C, never crowd pot or donuts go greasy.
`;

const outputDir = process.env.OUTPUT_DIR;
const outputPath = outputDir ? join(outputDir, "entry.txt") : "/output/entry.txt";

// Create the output directory if needed; never delete it (the grader
// may mount /output as a volume).
mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, RECIPE, "utf8");
