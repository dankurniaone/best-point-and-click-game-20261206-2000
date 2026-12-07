# The Last Light of Brinewick

A point and click adventure built for the make.fun bounty: help Miri relight the great lamp before the fishing fleet comes home at dusk.

[Bounty page](https://make.fun/bounty/best-point-and-click-game-20261206-2000)

[![make.fun bounty](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)
[![Rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/dankurniaone/best-point-and-click-game-20261206-2000/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)
[![Reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/dankurniaone/best-point-and-click-game-20261206-2000/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)

## The game

Miri is the keeper's apprentice on the island of Brinewick, and the great lamp has gone dark on the night the fleet comes home. Five scenes, one chained story: find Old Tam's lucky hook in the harbor crates, trade it for the brass key, pry Gran's sea-chest open in the cellar and take her spare prism, fill the oil can, pry the stuck drawer open, clean the soot-blackened lens with an oiled rag, fit a fresh wick and the prism, and strike the match.

Tam remembers what you do for him. His lines change once you return his hook, again when you find Gran's prism, and once more when the lamp burns.

## How to play

Click a thing in the scene and Miri walks over to it, then acts. Click an item in your pack, then click a thing to use it on. Click two pack items in a row to combine them. Keys 1 to 9 pick pack items, Tab steps through hotspots, H opens help, Esc closes it.

No sound, no network, no build step. Open `game/index.html` in a desktop browser, or run `node serve.ts` and play at http://localhost:8080.

## Layout

- `game/index.html` — the page, `game/style.css` — page chrome
- `game/src/main.js` — the loop, `game/src/input.js` — mouse and keyboard
- `game/src/state.js` — flags, inventory, and what every click does
- `game/src/scenes.js` — the five painted scenes and their hotspots
- `game/src/dialogue.js` — every line, including Tam's memory
- `game/src/render.js` — everything the player sees
- `game/src/walk.js` — Miri's walk, `game/src/shots.js` — screenshot staging
- `game/src/config.js` — shared numbers and colours, `game/src/items.js` — pack items

## Entry

`main.ts` copies `game/` and `screenshots/` to `/output` and writes `dossier.json` with the kit's vendored library. Run it locally with `mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts`.
