import assert from "node:assert/strict";
import test from "node:test";
import { createApp } from "../server/app.js";
import { timingOk } from "../server/token.js";
import { drive, seedFor } from "../shared/sim.js";
import { createRider } from "./ggp-rider.js";
import { istDateString } from "../shared/time.js";

const RAVI = "11111111-1111-4111-8111-111111111111";
const MEERA = "22222222-2222-4222-8222-222222222222";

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
  assert.equal(timingOk({ now, startedAt: now - 42_000, exp: now + 10_000, finishMs: 40_000, relax: false }), true);
  assert.equal(timingOk({ now, startedAt: now - 5_000, exp: now + 10_000, finishMs: 40_000, relax: false }), false);
});

test("headers allow goashirts to frame the game", async () => {
  const server = await listen();
  try {
    const response = await fetch(`${server.base}/`);
    assert.equal(response.headers.get("x-frame-options"), null);
    const csp = response.headers.get("content-security-policy");
    assert.match(csp, /frame-ancestors 'self' https:\/\/goashirts\.com https:\/\/\*\.goashirts\.com/);
    const html = await response.text();
    assert.match(html, /embed/);
    assert.match(html, /Goa Grand Prix/);
    const health = await json(`${server.base}/api/health`);
    assert.equal(health.body.simVersion, 6);
    assert.equal(health.body.db, "sqlite");
  } finally {
    await server.close();
  }
});

test("session, claim, invite cosmetic, and email opt-in", async () => {
  const server = await listen();
  try {
    const session = await json(`${server.base}/api/ggp/session`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ playerId: RAVI }),
    });
    assert.equal(session.status, 200);
    assert.match(session.body.inviteCode, /^GOA-[A-Z0-9]{4}$/);

    const claimed = await json(`${server.base}/api/ggp/players/claim`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        playerId: RAVI,
        username: "RaviGoa",
        email: "ravi@example.com",
        optIn: true,
      }),
    });
    assert.equal(claimed.status, 200, JSON.stringify(claimed.body));

    const guest = await json(`${server.base}/api/ggp/session`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ playerId: MEERA }),
    });
    const redeemed = await json(`${server.base}/api/ggp/invite/redeem`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ playerId: MEERA, code: session.body.inviteCode }),
    });
    assert.equal(redeemed.status, 200, JSON.stringify(redeemed.body));
    assert.equal(redeemed.body.cosmetic, "invite");
    assert.equal(guest.body.inviteUnlocked, false);

    const denied = await fetch(`${server.base}/api/admin/subscribers.csv`);
    assert.equal(denied.status, 401);
    const csv = await fetch(`${server.base}/api/admin/subscribers.csv`, { headers: { "x-admin-key": "export-secret" } });
    assert.equal(csv.status, 200);
    assert.match(await csv.text(), /ravi@example.com,RaviGoa/);
  } finally {
    await server.close();
  }
});

test("a replayed circuit lands on the season and circuit boards", async () => {
  const server = await listen();
  try {
    await json(`${server.base}/api/ggp/players/claim`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ playerId: RAVI, username: "RaviGoa" }),
    });
    const started = await json(`${server.base}/api/ggp/runs/start`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ playerId: RAVI, circuitId: "morjim" }),
    });
    assert.equal(started.status, 200, JSON.stringify(started.body));
    assert.equal(started.body.seed, seedFor("morjim", istDateString()));
    const ridden = drive("morjim", started.body.seed, createRider());
    assert.equal(ridden.result.finishState, "PAVLO");
    const bad = await json(`${server.base}/api/ggp/runs/submit`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        token: started.body.token,
        playerId: RAVI,
        circuitId: "morjim",
        score: ridden.result.score + 4000,
        finishMs: ridden.result.finishMs,
        distance: ridden.result.distance,
        finishState: ridden.result.finishState,
        events: ridden.events,
      }),
    });
    assert.equal(bad.status, 422);

    const saved = await json(`${server.base}/api/ggp/runs/submit`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        token: started.body.token,
        playerId: RAVI,
        circuitId: "morjim",
        events: ridden.events,
        pitstopChoice: null,
        ...ridden.result,
      }),
    });
    assert.equal(saved.status, 200, JSON.stringify(saved.body));

    const again = await json(`${server.base}/api/ggp/runs/submit`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        token: started.body.token,
        playerId: RAVI,
        circuitId: "morjim",
        events: ridden.events,
        ...ridden.result,
      }),
    });
    assert.equal(again.status, 409);

    const season = await json(`${server.base}/api/ggp/leaderboard?scope=season&playerId=${RAVI}`);
    assert.equal(season.body.empty, false);
    assert.equal(season.body.entries[0].nickname, "RaviGoa");
    assert.equal(season.body.you.rank, 1);
    const circuit = await json(`${server.base}/api/ggp/leaderboard?scope=circuit&circuitId=morjim&playerId=${RAVI}`);
    assert.equal(circuit.body.entries[0].score, ridden.result.score);
  } finally {
    await server.close();
  }
});

test("start is rate limited", async () => {
  const server = await listen({ limits: { startPerMin: 2 } });
  try {
    for (let i = 0; i < 2; i++) {
      const ok = await json(`${server.base}/api/ggp/runs/start`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ playerId: RAVI, circuitId: "panjim" }),
      });
      assert.equal(ok.status, 200);
    }
    const blocked = await json(`${server.base}/api/ggp/runs/start`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ playerId: RAVI, circuitId: "panjim" }),
    });
    assert.equal(blocked.status, 429);
  } finally {
    await server.close();
  }
});
