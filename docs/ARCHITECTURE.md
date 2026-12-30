# How the parts fit

Units: a sheet is 1 wide and 1.5 high. The fence is 73 by 7.5. Heights (how many layers still hang) are kept for every eighth of a unit: 584 by 60 bytes.

## Rules (no DOM, run in Node)
- `data.js` numbers: decades (0 is the 2020s, 10 the 1920s), tools, limits.
- `bills.js` the ordinary bills of each decade, `story.js` the 57 keepers and all words of the story.
- `layout.js` `layout(d)`: which poster hangs where in every layer (seeded, always the same). `arts(d)`: everything to draw. `pack`: places in the picture.
- `logic.js` `Game`: `plan(x, y, nx, ny, base)` says what a pull would take, `grab`, `draw(drag, dt)` ('' | 'off' | 'tear'), `letGo`, `startBig` / `drawBig`, `soak`, `buy`, `tick` (goats), `absent`, `toJSON` / `fromJSON`. After a pull a spot has height `max(min(h, base), h - arm)`; `base` is the height under the hand minus one and stays the same through a sweep. Events come out of `drain()`: off, keep, buy, loose, soak, bite, decade, end. `dirty` is the box whose heights changed.
- `bot.js` a player that uses only what the page offers. `rng.js` seeded numbers.

## Picture
- `posters.js` / `motifs.js` draw a bill in the style of its decade: `drawBill(g, bill, decade, scale, seed)`, 100 by 150 points a sheet.
- `wall.js` WebGL2. Each decade is one atlas (2048 by 2112) plus a small map texture saying which bill lies in which cell of each layer. The fence shader looks up the height, finds the top sheet, adds torn edges, shadows and creases. A pull first photographs the piece (`lift` / `cut`), then rolls that picture on a cylinder (`live.front`), then lets it tumble (`free`). The coat is the same with one long piece (`big`, `bigCut`).
- `street.js` trees, pavement, goats, paper heaps, scraps, the notice; `garden(w, h)` the last picture.

## Page
- `main.js` pointer, sweep, frames, hints, the end. `ui.js` slips, shop, cards, album. `audio.js` all sound. `save.js` localStorage and IndexedDB.
- The hand has three states: `aim` (pressed, direction not known yet), `pull`, `chain` (button still down, waiting to leave the last piece).
- `app.shown` is the decade on screen; it changes only when the coat has left the picture.

## Frames
Every frame of the screen while something moves (every second one above 110 Hz), 30 a second while only goats walk, 12 while they only eat, none at rest. At most 2560 by 1440 pixels; a weak graphics card gets fewer pixels, not fewer frames. The next decade is painted in small portions, 5 ms at a time.

## Tests
`?new` ignores the save, `?manual` stops the clock (`__pw.step(dt)`, `__pw.advance(sec)`), `?px=0.12` draws small for machines without a graphics card. Tools: `sheet.mjs` (posters), `wall.mjs` (the picture alone), `balance.mjs`, `cpu_check.mjs`, `audio_check.mjs`, `cover.mjs`.
