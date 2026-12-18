import fs from "node:fs";
import path from "node:path";
import { DatabaseSync } from "node:sqlite";
import pg from "pg";

const GGP_SQLITE = `
CREATE TABLE IF NOT EXISTS ggp_players (
  player_id TEXT PRIMARY KEY,
  username TEXT NOT NULL DEFAULT '',
  username_key TEXT UNIQUE,
  town TEXT NOT NULL DEFAULT '',
  email TEXT NOT NULL DEFAULT '',
  invite_code TEXT NOT NULL UNIQUE,
  invited_by TEXT NOT NULL DEFAULT '',
  tee TEXT NOT NULL DEFAULT 'patrao',
  helmet TEXT NOT NULL DEFAULT 'black',
  invite_unlocked INTEGER NOT NULL DEFAULT 0,
  created_at INTEGER NOT NULL,
  updated_at INTEGER NOT NULL
);
CREATE TABLE IF NOT EXISTS ggp_runs (
  id TEXT PRIMARY KEY,
  player_id TEXT NOT NULL,
  circuit_id TEXT NOT NULL,
  season_id TEXT NOT NULL,
  nickname TEXT NOT NULL DEFAULT '',
  score INTEGER NOT NULL,
  finish_ms INTEGER NOT NULL,
  distance_mm INTEGER NOT NULL,
  hearts INTEGER NOT NULL,
  finish_state TEXT NOT NULL,
  pitstop_correct INTEGER NOT NULL,
  ist_date TEXT NOT NULL,
  created_at INTEGER NOT NULL,
  ip_hash TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS ggp_circuit_progress (
  player_id TEXT NOT NULL,
  circuit_id TEXT NOT NULL,
  best_score INTEGER NOT NULL,
  best_finish_ms INTEGER NOT NULL,
  cleared INTEGER NOT NULL,
  updated_at INTEGER NOT NULL,
  PRIMARY KEY (player_id, circuit_id)
);
CREATE TABLE IF NOT EXISTS ggp_email_subscribers (
  email TEXT PRIMARY KEY,
  username TEXT NOT NULL,
  player_id TEXT NOT NULL,
  opted_in INTEGER NOT NULL,
  created_at INTEGER NOT NULL,
  updated_at INTEGER NOT NULL
);
CREATE TABLE IF NOT EXISTS ggp_used_tokens (
  jti TEXT PRIMARY KEY,
  used_at INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_ggp_runs_circuit ON ggp_runs(season_id, circuit_id, score DESC);
CREATE INDEX IF NOT EXISTS idx_ggp_runs_player ON ggp_runs(player_id, circuit_id);
`;

const GGP_PG = GGP_SQLITE.replaceAll("INTEGER", "BIGINT").replaceAll("created_at BIGINT", "created_at BIGINT");

function pgSql(sql) {
  let index = 0;
  return sql.replace(/\?/g, () => `$${++index}`);
}

function neonSsl(url) {
  if (/sslmode=disable/i.test(url)) return false;
  if (/localhost|127\.0\.0\.1/i.test(url)) return false;
  return { rejectUnauthorized: false };
}

function wrapSqlite(db) {
  return {
    kind: "sqlite",
    async get(sql, params = []) {
      return db.prepare(sql).get(...params) || null;
    },
    async all(sql, params = []) {
      return db.prepare(sql).all(...params);
    },
    async run(sql, params = []) {
      return db.prepare(sql).run(...params);
    },
    async exec(sql) {
      db.exec(sql);
    },
    async transaction(fn) {
      db.exec("BEGIN IMMEDIATE");
      try {
        const result = await fn(this);
        db.exec("COMMIT");
        return result;
      } catch (error) {
        try {
          db.exec("ROLLBACK");
        } catch {
          /* already closed */
        }
        throw error;
      }
    },
    async close() {
      db.close();
    },
  };
}

function wrapPg(pool) {
  const query = (client, sql, params = []) => client.query(pgSql(sql), params);
  return {
    kind: "postgres",
    async get(sql, params = []) {
      const result = await query(pool, sql, params);
      return result.rows[0] || null;
    },
    async all(sql, params = []) {
      const result = await query(pool, sql, params);
      return result.rows;
    },
    async run(sql, params = []) {
      const result = await query(pool, sql, params);
      return { changes: result.rowCount || 0 };
    },
    async exec(sql) {
      await pool.query(sql);
    },
    async transaction(fn) {
      const client = await pool.connect();
      const tx = {
        async get(sql, params = []) {
          const result = await query(client, sql, params);
          return result.rows[0] || null;
        },
        async run(sql, params = []) {
          const result = await query(client, sql, params);
          return { changes: result.rowCount || 0 };
        },
        async exec(sql) {
          await client.query(sql);
        },
      };
      try {
        await client.query("BEGIN");
        const result = await fn(tx);
        await client.query("COMMIT");
        return result;
      } catch (error) {
        try {
          await client.query("ROLLBACK");
        } catch {
          /* connection already broken */
        }
        throw error;
      } finally {
        client.release();
      }
    },
    async close() {
      await pool.end();
    },
  };
}

export async function openStore(options = {}) {
  const databaseUrl = options.databaseUrl ?? process.env.DATABASE_URL ?? "";
  if (databaseUrl) {
    const pool = new pg.Pool({
      connectionString: databaseUrl,
      ssl: neonSsl(databaseUrl),
      max: 4,
    });
    const store = wrapPg(pool);
    await store.exec(GGP_PG);
    return store;
  }
  const dbPath = options.dbPath || path.join(process.cwd(), "data", "pavlo.sqlite");
  if (dbPath !== ":memory:") fs.mkdirSync(path.dirname(dbPath), { recursive: true });
  const db = new DatabaseSync(dbPath);
  try {
    db.exec("PRAGMA journal_mode = WAL");
  } catch {
    /* memory databases can skip WAL */
  }
  db.exec("PRAGMA busy_timeout = 3000");
  db.exec(GGP_SQLITE);
  return wrapSqlite(db);
}

export async function findGgpPlayer(store, playerId) {
  return store.get(
    `SELECT player_id, username, town, email, invite_code, invited_by, tee, helmet, invite_unlocked
     FROM ggp_players WHERE player_id = ?`,
    [playerId],
  );
}

export async function findGgpUsername(store, usernameKey) {
  return store.get("SELECT player_id, username FROM ggp_players WHERE username_key = ?", [usernameKey]);
}

export async function findInvite(store, code) {
  return store.get("SELECT player_id, invite_code FROM ggp_players WHERE invite_code = ?", [code]);
}

export async function insertGgpPlayer(store, row) {
  await store.run(
    `INSERT INTO ggp_players (
      player_id, username, username_key, town, email, invite_code, invited_by, tee, helmet, invite_unlocked, created_at, updated_at
    ) VALUES (?, '', NULL, '', '', ?, '', 'patrao', 'black', 0, ?, ?)`,
    [row.playerId, row.inviteCode, row.now, row.now],
  );
}

export async function claimGgpPlayer(store, row) {
  await store.run(
    `UPDATE ggp_players
     SET username = ?, username_key = ?, town = ?, email = ?, tee = ?, helmet = ?, updated_at = ?
     WHERE player_id = ?`,
    [row.username, row.usernameKey, row.town, row.email, row.tee, row.helmet, row.updatedAt, row.playerId],
  );
  if (row.email) {
    const sub = await store.get("SELECT email FROM ggp_email_subscribers WHERE email = ?", [row.email]);
    if (sub) {
      await store.run(
        "UPDATE ggp_email_subscribers SET username = ?, player_id = ?, opted_in = 1, updated_at = ? WHERE email = ?",
        [row.username, row.playerId, row.updatedAt, row.email],
      );
    } else {
      await store.run(
        `INSERT INTO ggp_email_subscribers (email, username, player_id, opted_in, created_at, updated_at)
         VALUES (?, ?, ?, 1, ?, ?)`,
        [row.email, row.username, row.playerId, row.updatedAt, row.updatedAt],
      );
    }
  }
}

export async function unlockInvite(store, playerId, invitedBy, now) {
  await store.run(
    "UPDATE ggp_players SET invite_unlocked = 1, invited_by = ?, helmet = 'invite', updated_at = ? WHERE player_id = ?",
    [invitedBy, now, playerId],
  );
}

export async function saveGgpRun(store, jti, row) {
  try {
    await store.transaction(async (tx) => {
      await tx.run("INSERT INTO ggp_used_tokens (jti, used_at) VALUES (?, ?)", [jti, row.createdAt]);
      await tx.run(
        `INSERT INTO ggp_runs (
          id, player_id, circuit_id, season_id, nickname, score, finish_ms, distance_mm, hearts,
          finish_state, pitstop_correct, ist_date, created_at, ip_hash
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          row.id,
          row.playerId,
          row.circuitId,
          row.seasonId,
          row.nickname,
          row.score,
          row.finishMs,
          row.distance,
          row.hearts,
          row.finishState,
          row.pitstopCorrect ? 1 : 0,
          row.istDate,
          row.createdAt,
          row.ipHash,
        ],
      );
      const prior = await tx.get(
        "SELECT best_score, best_finish_ms, cleared FROM ggp_circuit_progress WHERE player_id = ? AND circuit_id = ?",
        [row.playerId, row.circuitId],
      );
      const bestScore = Math.max(Number(prior?.best_score || 0), row.score);
      const bestFinish = prior ? Math.min(Number(prior.best_finish_ms), row.finishMs) : row.finishMs;
      const cleared = prior?.cleared || row.finishState === "PAVLO" ? 1 : 0;
      if (prior) {
        await tx.run(
          `UPDATE ggp_circuit_progress
           SET best_score = ?, best_finish_ms = ?, cleared = ?, updated_at = ?
           WHERE player_id = ? AND circuit_id = ?`,
          [bestScore, bestFinish, cleared, row.createdAt, row.playerId, row.circuitId],
        );
      } else {
        await tx.run(
          `INSERT INTO ggp_circuit_progress (player_id, circuit_id, best_score, best_finish_ms, cleared, updated_at)
           VALUES (?, ?, ?, ?, ?, ?)`,
          [row.playerId, row.circuitId, bestScore, bestFinish, cleared, row.createdAt],
        );
      }
    });
    return true;
  } catch (error) {
    const message = String(error?.message || error);
    if (message.includes("UNIQUE") || message.includes("duplicate key")) return false;
    throw error;
  }
}

export async function clearedCircuits(store, playerId) {
  const rows = await store.all(
    "SELECT circuit_id FROM ggp_circuit_progress WHERE player_id = ? AND cleared = 1",
    [playerId],
  );
  return rows.map((row) => row.circuit_id);
}

export async function seasonBoard(store, seasonId) {
  const rows = await store.all(
    `SELECT player_id, circuit_id, MAX(score) AS best
     FROM ggp_runs
     WHERE season_id = ? AND nickname <> ''
     GROUP BY player_id, circuit_id`,
    [seasonId],
  );
  const days = await store.all(
    `SELECT player_id, COUNT(DISTINCT ist_date) AS days
     FROM ggp_runs
     WHERE season_id = ? AND nickname <> ''
     GROUP BY player_id`,
    [seasonId],
  );
  const names = await store.all(
    `SELECT player_id, nickname FROM ggp_runs WHERE season_id = ? AND nickname <> ''`,
    [seasonId],
  );
  const nameOf = new Map();
  for (const row of names) nameOf.set(row.player_id, row.nickname);
  const dayOf = new Map(days.map((row) => [row.player_id, Number(row.days)]));
  const totals = new Map();
  for (const row of rows) {
    const current = totals.get(row.player_id) || 0;
    totals.set(row.player_id, current + Number(row.best));
  }
  return [...totals.entries()]
    .map(([playerId, sum]) => {
      const bonus = Math.min(dayOf.get(playerId) || 0, 20) * 15;
      return { player_id: playerId, nickname: nameOf.get(playerId) || "", score: sum + bonus, bonus };
    })
    .sort((a, b) => b.score - a.score || a.nickname.localeCompare(b.nickname));
}

export async function circuitBoard(store, seasonId, circuitId) {
  return store.all(
    `SELECT player_id, nickname, score, finish_ms
     FROM (
       SELECT player_id, nickname, score, finish_ms, created_at,
              ROW_NUMBER() OVER (PARTITION BY player_id ORDER BY score DESC, finish_ms ASC, created_at ASC) AS rn
       FROM ggp_runs
       WHERE season_id = ? AND circuit_id = ? AND nickname <> ''
     ) ranked
     WHERE rn = 1
     ORDER BY score DESC, finish_ms ASC`,
    [seasonId, circuitId],
  );
}

export async function listGgpSubscribers(store) {
  return store.all(
    `SELECT email, username, created_at
     FROM ggp_email_subscribers
     WHERE opted_in = 1
     ORDER BY created_at ASC`,
  );
}
