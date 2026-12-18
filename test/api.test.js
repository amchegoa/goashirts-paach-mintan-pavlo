import assert from "node:assert/strict";
import test from "node:test";
import { createApp } from "../server/app.js";
import { timingOk } from "../server/token.js";
import { drive } from "../shared/sim.js";
import { createRider } from "./rider.js";

const RAVI = "11111111-1111-4111-8111-111111111111";
const MEERA = "22222222-2222-4222-8222-222222222222";
const JOAO = "33333333-3333-4333-8333-333333333333";

async function listen(options = {}) {
  const app = await createApp({
    dbPath: ":memory:",
    secret: "test-secret",
    relaxTiming: true,
    adminKey: "export-secret",
    ...options,
  });
  return new Promise((resolve, reject) => {
    const server = app.listen(0, "127.0.0.1", () => {
      const port = server.address().port;
      resolve({
        app,
        base: `http://127.0.0.1:${port}`,
        close: () =>
          new Promise((done) => {
            server.close(async () => {
              await app.db.close();
              done();
            });
          }),
      });
    });
    server.on("error", reject);
  });
}

async function json(url, options) {
  const response = await fetch(url, options);
  const body = await response.json();
  return { status: response.status, body, headers: response.headers };
}

test("wall-clock bounds reject sped-up and stretched runs", () => {
  const now = 1_000_000;
  assert.equal(
    timingOk({ now, startedAt: now - 52_000, exp: now + 10_000, finishMs: 50_000, relax: false }),
    true,
  );
  assert.equal(
    timingOk({ now, startedAt: now - 5_000, exp: now + 10_000, finishMs: 50_000, relax: false }),
    false,
  );
  assert.equal(
    timingOk({ now, startedAt: now - 180_000, exp: now + 10_000, finishMs: 50_000, relax: false }),
    false,
  );
});

test("headers allow goashirts to frame the game", async () => {
  const server = await listen();
  try {
    const response = await fetch(`${server.base}/`);
    assert.equal(response.headers.get("x-frame-options"), null);
    const csp = response.headers.get("content-security-policy");
    assert.match(csp, /frame-ancestors 'self' https:\/\/goashirts\.com https:\/\/\*\.goashirts\.com/);
    assert.doesNotMatch(csp, /frame-ancestors 'none'/);
    const html = await response.text();
    assert.match(html, /embed/);
    assert.match(html, /paach mintan pavlo/i);
    const health = await json(`${server.base}/api/health`);
    assert.equal(health.body.simVersion, 2);
    assert.equal(health.body.db, "sqlite");
  } finally {
    await server.close();
  }
});

test("empty board invites the first rider", async () => {
  const server = await listen();
  try {
    const board = await json(`${server.base}/api/leaderboard?period=daily`);
    assert.equal(board.status, 200);
    assert.equal(board.body.empty, true);
    assert.equal(board.body.entries.length, 0);
    assert.equal(board.body.you, null);
    assert.equal(board.body.reset, "Resets midnight IST");
  } finally {
    await server.close();
  }
});

test("username check, claim, and email opt-in persist", async () => {
  const server = await listen();
  try {
    const free = await json(`${server.base}/api/players/check-username?username=RaviGoa&playerId=${RAVI}`);
    assert.equal(free.status, 200);
    assert.equal(free.body.available, true);

    const claimed = await json(`${server.base}/api/players/claim`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        playerId: RAVI,
        username: "RaviGoa",
        town: "Panjim",
        email: "ravi@example.com",
        optIn: true,
      }),
    });
    assert.equal(claimed.status, 200, JSON.stringify(claimed.body));
    assert.equal(claimed.body.username, "RaviGoa");

    const taken = await json(`${server.base}/api/players/check-username?username=ravigoa&playerId=${MEERA}`);
    assert.equal(taken.body.available, false);
    assert.equal(taken.body.reason, "taken");

    const mine = await json(`${server.base}/api/players/check-username?username=RaviGoa&playerId=${RAVI}`);
    assert.equal(mine.body.available, true);

    const clash = await json(`${server.base}/api/players/claim`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ playerId: MEERA, username: "RaviGoa", town: "Margao" }),
    });
    assert.equal(clash.status, 409);

    const noOpt = await json(`${server.base}/api/players/claim`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        playerId: JOAO,
        username: "JoaoRide",
        town: "Mapusa",
        email: "joao@example.com",
        optIn: false,
      }),
    });
    assert.equal(noOpt.status, 200);

    const denied = await fetch(`${server.base}/api/admin/subscribers.csv`);
    assert.equal(denied.status, 401);
    const wrong = await fetch(`${server.base}/api/admin/subscribers.csv?key=nope`);
    assert.equal(wrong.status, 401);
    const csv = await fetch(`${server.base}/api/admin/subscribers.csv`, { headers: { "x-admin-key": "export-secret" } });
    assert.equal(csv.status, 200);
    const text = await csv.text();
    assert.match(text, /ravi@example.com,RaviGoa,Panjim/);
    assert.doesNotMatch(text, /joao@example.com/);

    const query = await fetch(`${server.base}/api/admin/subscribers.csv?key=export-secret`);
    assert.equal(query.status, 200);
  } finally {
    await server.close();
  }
});

test("admin export is hidden when the key is unset", async () => {
  const server = await listen({ adminKey: "" });
  try {
    const missing = await fetch(`${server.base}/api/admin/subscribers.csv?key=anything`);
    assert.equal(missing.status, 404);
  } finally {
    await server.close();
  }
});

test("a real run lands on the daily, weekly, and all-time boards", async () => {
  const server = await listen();
  try {
    const started = await json(`${server.base}/api/runs/start`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ playerId: RAVI }),
    });
    assert.equal(started.status, 200);
    assert.equal(started.body.simVersion, 2);
    assert.equal(typeof started.body.token, "string");
    const ridden = drive(started.body.seed, createRider());
    assert.equal(ridden.result.finishState, "PAVLO");
    const bad = await json(`${server.base}/api/runs/submit`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        token: started.body.token,
        playerId: RAVI,
        username: "Ravi",
        town: "Panjim",
        score: ridden.result.score + 5000,
        finishMs: ridden.result.finishMs,
        distance: ridden.result.distance,
        maxCombo: ridden.result.maxCombo,
        finishState: ridden.result.finishState,
        events: ridden.events,
      }),
    });
    assert.equal(bad.status, 422);
    assert.equal(bad.body.error, "mismatch");

    const saved = await json(`${server.base}/api/runs/submit`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        token: started.body.token,
        playerId: RAVI,
        username: "Ravi",
        town: "Panjim",
        ...ridden.result,
        events: ridden.events,
      }),
    });
    assert.equal(saved.status, 200, JSON.stringify(saved.body));
    assert.equal(saved.body.score, ridden.result.score);
    assert.equal(saved.body.rank.daily.rank, 1);
    assert.equal(saved.body.rank.daily.behind, 0);
    assert.equal(saved.body.rank.weekly.rank, 1);
    assert.equal(saved.body.rank.alltime.rank, 1);

    const again = await json(`${server.base}/api/runs/submit`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        token: started.body.token,
        playerId: RAVI,
        username: "Ravi",
        town: "Panjim",
        ...ridden.result,
        events: ridden.events,
      }),
    });
    assert.equal(again.status, 409);

    const forged = await json(`${server.base}/api/runs/start`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ playerId: MEERA }),
    });
    const rejected = await json(`${server.base}/api/runs/submit`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        token: `${forged.body.token}x`,
        playerId: MEERA,
        username: "Meera",
        town: "Margao",
        ...ridden.result,
        events: ridden.events,
      }),
    });
    assert.equal(rejected.status, 401);

    const crashStart = await json(`${server.base}/api/runs/start`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ playerId: MEERA }),
    });
    const crashed = drive(crashStart.body.seed, () => ({ left: true }));
    const low = await json(`${server.base}/api/runs/submit`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        token: crashStart.body.token,
        playerId: MEERA,
        username: "Meera",
        town: "Margao",
        ...crashed.result,
        events: crashed.events,
      }),
    });
    assert.equal(low.status, 200, JSON.stringify(low.body));
    assert.ok(low.body.score < saved.body.score);
    assert.equal(low.body.rank.daily.rank, 2);
    assert.equal(low.body.rank.daily.behind, saved.body.score - low.body.score);
    assert.equal(low.body.rank.daily.aheadName, "Ravi");

    const board = await json(`${server.base}/api/leaderboard?period=daily&playerId=${MEERA}`);
    assert.equal(board.body.empty, false);
    assert.equal(board.body.entries[0].nickname, "Ravi");
    assert.equal(board.body.entries[0].town, "Panjim");
    assert.equal(board.body.you.rank, 2);
    assert.equal(board.body.entries[1].you, true);

    const week = await json(`${server.base}/api/leaderboard?period=weekly&playerId=${RAVI}`);
    assert.equal(week.body.reset, "Resets Monday IST");
    assert.equal(week.body.you.rank, 1);
    const all = await json(`${server.base}/api/leaderboard?period=alltime&playerId=${RAVI}`);
    assert.equal(all.body.entries.length, 2);
  } finally {
    await server.close();
  }
});

test("start is rate limited", async () => {
  const server = await listen({ limits: { startPerMin: 2 } });
  try {
    for (let i = 0; i < 2; i++) {
      const ok = await json(`${server.base}/api/runs/start`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ playerId: RAVI }),
      });
      assert.equal(ok.status, 200);
    }
    const blocked = await json(`${server.base}/api/runs/start`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ playerId: RAVI }),
    });
    assert.equal(blocked.status, 429);
  } finally {
    await server.close();
  }
});
