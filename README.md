# goashirts Goa Grand Prix

Phase 1 of the flagship 3D season for [goashirts](https://goashirts.com). Ride five real Goa circuits in a Three.js chase camera, with a Season 1 map of 30 real places.

The shell stays monochrome: `#121212`, `#ffffff`, `#f5f5f5`, Poppins, Jost, and the lowercase wordmark.

## Play

```bash
npm install
npm run build
npm start
```

Open `http://localhost:3000`. The circuit is already running. Tap **Play**, or swipe left or right, to take the bars. Swipe up to jump. On a keyboard: A/D or arrows change lane, Up or Space jumps.

Phase 1 circuits, easy to hard: Morjim, Mapusa, Baga, Panjim, Valpoi. Morjim is open immediately. Clearing a circuit opens the next. The Season 1 map is an interactive OpenStreetMap of Goa with all 30 circuits at their real coordinates, and it can preview any of the five playable roads.

`?embed=1` is ready for an iframe on goashirts.com/pages/play. `?circuit=panjim` opens that circuit.

## Leaderboard

Season 1 lasts 90 days from 1 Dec 2026. The season board sums each rider's best score on every circuit and adds a small bonus for distinct IST days ridden. Each circuit also has its own board.

- `POST /api/ggp/session` creates a guest and a `GOA-XXXX` invite code.
- `POST /api/ggp/runs/start` returns a signed token and the circuit seed. No username is required to ride.
- `POST /api/ggp/runs/submit` replays the input log. Tokens are single-use.
- `POST /api/ggp/players/claim` saves a unique username and an optional opted-in email. The promise is tee drops, no spam.
- `POST /api/ggp/invite/redeem` unlocks a cosmetic helmet only. Invite codes never change score.
- `GET /api/ggp/leaderboard?scope=season|circuit`

## Database

The process listens on `0.0.0.0` and `PORT` (default `3000`).

- If `DATABASE_URL` is set, the game uses PostgreSQL and creates only `ggp_*` tables. Existing unrelated tables are left alone. Neon works with SSL.
- If `DATABASE_URL` is unset, scores stay in SQLite at `data/pavlo.sqlite`.

Set `RUN_SECRET` in production. Set `ADMIN_EXPORT_KEY` before exporting subscribers from `/api/admin/subscribers.csv`.

## Embed

The game sends `Content-Security-Policy: frame-ancestors 'self' https://goashirts.com https://*.goashirts.com` and does not send `X-Frame-Options`.

```html
<iframe
  src="https://GAME_HOST/?embed=1"
  title="Goa Grand Prix"
  style="width:100%;height:100dvh;border:0;"
  allow="autoplay; fullscreen"
></iframe>
```

## Tests

```bash
npm test
```

The suite builds the client, checks that all five circuits stay solvable, and smokes the API against SQLite when `DATABASE_URL` is unset.
