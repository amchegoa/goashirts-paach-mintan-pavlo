# Paach Mintan Pavlo

A mobile-first scooter dash for [goashirts](https://goashirts.com). You texted “paach mintan pavlo”. Beat Goan time to the beach shack.

The shell matches the store: `#121212`, `#ffffff`, `#f5f5f5`, Poppins, Jost, and the lowercase wordmark. The road is illustrated Goa: Portuguese houses, Kadamba buses, cows, palms, and a golden-hour sea.

## Play

```bash
npm install
npm start
```

Open `http://localhost:3000`. Tap **Ride** to start immediately. On a phone, tap the left or right half of the road, or swipe. Swipe up, or tap **Jump**, to clear dogs, people, and potholes. Yellow-and-black speed breakers launch a super jump. Honk and Susegad sit beside Jump.

On a keyboard: A/D or arrows change lane, W or Up jumps, Space honks, S or Shift holds Susegad.

Every run starts with 3 hearts. A hit costs one heart and gives a short flash of Goan luck. The daily course moves through Village Lane, Panjim Market, Zuari Highway, and Beach Shack.

`?embed=1` hides the announcement bar for an iframe. `?c=12345` challenges a score.

## Leaderboard

Runs are scoped to the IST day (`Asia/Kolkata`). The week starts Monday IST. The course seed refreshes at midnight IST.

- `POST /api/runs/start` with `{ playerId }` returns a signed run token, the daily seed, and the server clock. No username is required to start.
- `POST /api/runs/submit` sends the unique username, optional Goa village, and the input log. The server replays the log against the seed, checks the clock, and stores the replayed score. Tokens are single-use.
- `GET /api/players/check-username?username=&playerId=` says whether a handle is free.
- `POST /api/players/claim` saves a unique username, village, and an optional opted-in email.
- `GET /api/leaderboard?period=daily|weekly|alltime&playerId=` returns the top runs plus rank and points behind the rider above.
- `GET /api/admin/subscribers.csv` exports opted-in emails when `ADMIN_EXPORT_KEY` is set. Send the key as `x-admin-key` or `?key=`.

The board starts empty. There are no seeded ghosts. A username alone is enough to appear. Email is stored only with the opt-in box ticked.

## Database

No environment variables are required. The process listens on `0.0.0.0` and `PORT` (default `3000`).

- If `DATABASE_URL` is set, the game uses PostgreSQL and creates `players`, `runs`, and `email_subscribers` on boot. Neon works with SSL.
- If `DATABASE_URL` is unset, scores stay in SQLite at `data/pavlo.sqlite`.

Set `RUN_SECRET` in production so run tokens stay valid across restarts. Set `ADMIN_EXPORT_KEY` before exporting subscribers.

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

The sim is integer-only and shared by the browser and the server, so a submitted log replays to the same score. The suite checks 365 daily seeds for a clear lane.
