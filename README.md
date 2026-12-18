# Paach Mintan Pavlo

A mobile-first scooter dash for [goashirts](https://goashirts.com). You texted “paach mintan pavlo”. Beat Goan time to the beach shack.

The shell matches the store: `#121212`, `#ffffff`, `#f5f5f5`, Poppins, Jost, and the lowercase wordmark. The road itself is Goa at golden hour.

## Play

```bash
npm install
npm start
```

Open `http://localhost:3000`. On a phone, tap the left or right half of the road, or swipe. Honk and Susegad sit under your thumbs. On a keyboard: A/D or arrows change lane, W or Space honks, S or Shift holds Susegad.

`?embed=1` hides the announcement bar for an iframe. `?c=12345` challenges a score.

## Leaderboard

Runs are scoped to the IST day (`Asia/Kolkata`). The week starts Monday IST.

- `POST /api/runs/start` with `{ playerId }` returns a signed run token, the daily seed, and the server clock.
- `POST /api/runs/submit` sends the nickname, optional Goa village, and the input log. The server replays the log against the seed, checks the clock, and stores the replayed score. Tokens are single-use.
- `GET /api/leaderboard?period=daily|weekly|alltime&playerId=` returns the top runs plus rank and points behind the rider above.

The board starts empty. There are no seeded ghosts.

No environment variables are required. The process listens on `0.0.0.0` and `PORT` (default `3000`). SQLite is created at `data/pavlo.sqlite` on boot, and a signing secret is written to `data/secret.txt` if `RUN_SECRET` is unset. Set `RUN_SECRET` in production so run tokens stay valid across restarts. Put `data/` on a persistent disk if scores should survive a redeploy.

## Embed on goashirts.com/pages/play

The game sends `Content-Security-Policy: frame-ancestors 'self' https://goashirts.com https://*.goashirts.com` and does not send `X-Frame-Options`.

```html
<iframe
  src="https://GAME_HOST/?embed=1"
  title="Paach Mintan Pavlo"
  style="width:100%;height:100dvh;border:0;"
  allow="autoplay; fullscreen"
></iframe>
```

Wear the tee links to the [Paach Mintan Pavlo tee](https://goashirts.com/products/paach-mintan-pavlo-mens-collection-gent) and the [bestsellers](https://goashirts.com/collections/goa-shirts-best-sellers).

## Tests

```bash
npm test
```

The sim is integer-only and shared by the browser and the server, so a submitted log replays to the same score.
