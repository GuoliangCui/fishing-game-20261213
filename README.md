# Lantern Tide

[![make.fun · best-fishing-game-20261213-1200](https://make.fun/badge/best-fishing-game-20261213-1200.svg)](https://make.fun/bounty/best-fishing-game-20261213-1200?utm_source=github&utm_medium=readme&utm_campaign=best-fishing-game-20261213-1200)
[![rank](https://make.fun/badge/best-fishing-game-20261213-1200/GuoliangCui/fishing-game-20261213/rank.svg)](https://make.fun/bounty/best-fishing-game-20261213-1200/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-fishing-game-20261213-1200)
[![reward](https://make.fun/badge/best-fishing-game-20261213-1200/GuoliangCui/fishing-game-20261213/reward.svg)](https://make.fun/bounty/best-fishing-game-20261213-1200?utm_source=github&utm_medium=readme&utm_campaign=best-fishing-game-20261213-1200)

An original sunset fishing game built for make.fun's
"Make the best fishing game" bounty ($100 USDC prize pool).
Zero dependencies: one static HTML file, playable offline in a desktop browser.

## The harbour

You fish from a lantern-lit pier at sunset, cat at your side, over a
cross-section sea: **Shallows**, **Coral Reef** and **Deep Trench**.
Cast farther for rarer water, time the hook when the bobber dives,
then work the tension bar — hold to reel, ease off when the fish
surges or the line snaps in the red.

- **12 species** from Silver Sardine to the legendary Tide King, each
  with its own colours, rarity stars, weight and coin value.
- **Catch log & logbook** (L): every catch is counted, weighed and
  priced; the dex fills in as you discover species.
- **A day's worth**: 100-second days, a basket that sells itself at
  day end, and a harbour shop (B) — Carbon Rod, Glow Bait and Silk
  Line upgrades, five levels each.
- **Perfect hooks** build a combo and bonus score; surging fish and
  a red tension zone punish greed.
- The whole scene is drawn in code: gradient sunset, lighthouse beam,
  boat, pier, kelp, coral, treasure chest and every fish. Synth
  sound effects via WebAudio, no assets, no network requests.

## How to play

| Input | Action |
| --- | --- |
| Mouse / A / D | Aim the cast |
| Hold & release SPACE / click | Charge power, release to cast |
| SPACE / click on **!** | Hook the fish (early = perfect) |
| Hold / release | Reel in / ease tension |
| L | Logbook |
| B, then 1–3 | Harbour shop, buy upgrades |
| P | Pause |
| Enter | Next day (after day end) |

## Run it

```sh
node serve.ts          # serves game/ on http://localhost:8080
# or open game/index.html with any static file server
```

Hand-in (what the grader runs):

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts   # copies game/ + screenshots/, writes out/dossier.json
```

Screenshot staging: `game/index.html?shot=start|play|catch|log&seed=7`
stages the deterministic scenes in `screenshots/` (see `shots.json`).

## License

MIT — see `LICENSE`. `vendor/makefun-game.ts` comes from the
make.fun competition kit starter, unchanged.
