# Gate 0 — Freeze

Date: 22 December 2026

The existing Goa Grand Prix build is preserved as the fallback. This branch does not modify `src/`, `shared/`, `server/`, `test/`, `index.html`, the leaderboard, or the production deploy targets `main` and `gh-pages`.

Live fallback: https://amchegoa.github.io/goashirts-paach-mintan-pavlo/

Branch for the new simulation: `cursor/gate1-greybox-2b46`

The new physics lives under `greybox/sim/`. It has no lane offsets, no `targetLane`, and no replay of the old lane-runner input log. The old replay path in `shared/sim.js` remains only inside the archived fallback game.

## Asset licences retained with the fallback

Documented in `public/models/CREDITS.txt`:

| Asset | Source | Licence |
| --- | --- | --- |
| taxi, sedan, van, cone, colormap | Kenney Car Kit, https://kenney.nl/assets/car-kit | CC0 1.0 |
| PalmTree_1-3, Bush_1-2, Plant_5, Rock_3, Rock_Moss_2, Grass_2 | Quaternius Ultimate Nature Pack, https://quaternius.com/packs/ultimatenature.html | CC0 1.0 |
| asphalt_diff/nor/rough, laterite_diff/nor/rough, bark_diff/nor/rough, concrete_diff/nor/rough | Poly Haven, https://polyhaven.com | CC0 1.0 |
| Poppins | `public/fonts/OFL-Poppins.txt` | SIL Open Font License 1.1 |
| Jost | `public/fonts/OFL-Jost.txt` | SIL Open Font License 1.1 |

These bundled maps are used by the fallback game, but this repository does not record a source or licence for them: `public/textures/asphalt.jpg`, `laterite.jpg`, `foliage.jpg`, `fontainhas.jpg`, `ocean.jpg`, `sky.jpg`. They are retained with the fallback and are not used by the Gate 1 greybox. Their licence status is unresolved.

`public/logo.png` and `public/favicon.svg` are treated as goashirts brand marks already shipped with the fallback. No separate licence file is in the repo.

Gate 1 does not load these art assets. The greybox uses untextured proxy geometry only.
