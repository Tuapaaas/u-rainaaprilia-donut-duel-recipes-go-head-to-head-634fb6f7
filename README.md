[![make.fun · u-rainaaprilia-donut-duel-recipes-go-head-to-head-634fb6f7](https://make.fun/badge/u-rainaaprilia-donut-duel-recipes-go-head-to-head-634fb6f7.svg)](https://make.fun/bounty/u-rainaaprilia-donut-duel-recipes-go-head-to-head-634fb6f7?utm_source=github&utm_medium=readme&utm_campaign=u-rainaaprilia-donut-duel-recipes-go-head-to-head-634fb6f7)
[![rank](https://make.fun/badge/u-rainaaprilia-donut-duel-recipes-go-head-to-head-634fb6f7/Tuapaaas/u-rainaaprilia-donut-duel-recipes-go-head-to-head-634fb6f7/rank.svg)](https://make.fun/bounty/u-rainaaprilia-donut-duel-recipes-go-head-to-head-634fb6f7/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-rainaaprilia-donut-duel-recipes-go-head-to-head-634fb6f7)
[![reward](https://make.fun/badge/u-rainaaprilia-donut-duel-recipes-go-head-to-head-634fb6f7/Tuapaaas/u-rainaaprilia-donut-duel-recipes-go-head-to-head-634fb6f7/reward.svg)](https://make.fun/bounty/u-rainaaprilia-donut-duel-recipes-go-head-to-head-634fb6f7?utm_source=github&utm_medium=readme&utm_campaign=u-rainaaprilia-donut-duel-recipes-go-head-to-head-634fb6f7)

# Donut Duel: Pandan Brioche Donuts with Palm-Sugar Glaze

Entry for the make.fun bounty "Donut Duel: Recipes Go Head to Head". The program writes one complete donut recipe — pandan brioche ring donuts with a gula melaka (palm sugar) and coconut-milk glaze, finished with toasted desiccated coconut — as UTF-8 plain text.

## Run

```sh
node main.ts
```

This writes the recipe to `/output/entry.txt` (975 characters, within the 1–1000 character gate). For local testing, set `OUTPUT_DIR` to write `entry.txt` into another directory instead:

```sh
OUTPUT_DIR=/tmp/donut-test node main.ts
```

Requires Node 22 or newer. No dependencies, no network access.
