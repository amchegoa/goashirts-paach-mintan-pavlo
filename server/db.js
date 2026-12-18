import fs from "node:fs";
import path from "node:path";
import { DatabaseSync } from "node:sqlite";
import pg from "pg";

const SQLITE_SCHEMA = `
CREATE TABLE IF NOT EXISTS runs (
  id TEXT PRIMARY KEY,
  player_id TEXT NOT NULL,
  nickname TEXT NOT NULL,
  town TEXT NOT NULL DEFAULT '',
  score INTEGER NOT NULL,
  finish_ms INTEGER NOT NULL,
  distance_mm INTEGER NOT NULL,
  max_combo INTEGER NOT NULL,
  finish_state TEXT NOT NULL,
  reason TEXT NOT NULL,
  ist_date TEXT NOT NULL,
  ist_week TEXT NOT NULL,
  created_at INTEGER NOT NULL,
  ip_hash TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS used_tokens (
  jti TEXT PRIMARY KEY,
  used_at INTEGER NOT NULL
);
CREATE TABLE IF NOT EXISTS players (
  player_id TEXT PRIMARY KEY,
  username TEXT NOT NULL,
  username_key TEXT NOT NULL UNIQUE,
  town TEXT NOT NULL DEFAULT '',
  email TEXT NOT NULL DEFAULT '',
  created_at INTEGER NOT NULL,
  updated_at INTEGER NOT NULL
);
CREATE TABLE IF NOT EXISTS email_subscribers (
  email TEXT PRIMARY KEY,
  username TEXT NOT NULL,
  player_id TEXT NOT NULL,
  town TEXT NOT NULL DEFAULT '',
  opted_in INTEGER NOT NULL,
  created_at INTEGER NOT NULL,
  updated_at INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_runs_day ON runs(ist_date, score DESC, finish_ms ASC);
CREATE INDEX IF NOT EXISTS idx_runs_week ON runs(ist_week, score DESC, finish_ms ASC);
CREATE INDEX IF NOT EXISTS idx_runs_player ON runs(player_id);
`;

const PG_SCHEMA = `
CREATE TABLE IF NOT EXISTS runs (
  id TEXT PRIMARY KEY,
  player_id TEXT NOT NULL,
  nickname TEXT NOT NULL,
  town TEXT NOT NULL DEFAULT '',
  score INTEGER NOT NULL,
  finish_ms INTEGER NOT NULL,
  distance_mm INTEGER NOT NULL,
  max_combo INTEGER NOT NULL,
  finish_state TEXT NOT NULL,
  reason TEXT NOT NULL,
  ist_date TEXT NOT NULL,
  ist_week TEXT NOT NULL,
  created_at BIGINT NOT NULL,
  ip_hash TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS used_tokens (
  jti TEXT PRIMARY KEY,
  used_at BIGINT NOT NULL
);
CREATE TABLE IF NOT EXISTS players (
  player_id TEXT PRIMARY KEY,
  username TEXT NOT NULL,
  username_key TEXT NOT NULL UNIQUE,
  town TEXT NOT NULL DEFAULT '',
  email TEXT NOT NULL DEFAULT '',
  created_at BIGINT NOT NULL,
  updated_at BIGINT NOT NULL
);
CREATE TABLE IF NOT EXISTS email_subscribers (
  email TEXT PRIMARY KEY,
  username TEXT NOT NULL,
  player_id TEXT NOT NULL,
  town TEXT NOT NULL DEFAULT '',
  opted_in INTEGER NOT NULL,
  created_at BIGINT NOT NULL,
  updated_at BIGINT NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_runs_day ON runs(ist_date, score DESC, finish_ms ASC);
CREATE INDEX IF NOT EXISTS idx_runs_week ON runs(ist_week, score DESC, finish_ms ASC);
CREATE INDEX IF NOT EXISTS idx_runs_player ON runs(player_id);
`;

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
    await store.exec(PG_SCHEMA);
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
  db.exec(SQLITE_SCHEMA);
  return wrapSqlite(db);
}

export async function saveRun(store, jti, row) {
  try {
    await store.transaction(async (tx) => {
      await tx.run("INSERT INTO used_tokens (jti, used_at) VALUES (?, ?)", [jti, row.createdAt]);
      await tx.run(
        `INSERT INTO runs (
          id, player_id, nickname, town, score, finish_ms, distance_mm, max_combo,
          finish_state, reason, ist_date, ist_week, created_at, ip_hash
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          row.id,
          row.playerId,
          row.nickname,
          row.town,
          row.score,
          row.finishMs,
          row.distance,
          row.maxCombo,
          row.finishState,
          row.reason,
          row.istDate,
          row.istWeek,
          row.createdAt,
          row.ipHash,
        ],
      );
    });
    return true;
  } catch (error) {
    const message = String(error?.message || error);
    if (message.includes("UNIQUE") || message.includes("duplicate key")) return false;
    throw error;
  }
}

export async function bestRuns(store, period, istDate, istWeek) {
  let where = "";
  const params = [];
  if (period === "daily") {
    where = "WHERE ist_date = ?";
    params.push(istDate);
  } else if (period === "weekly") {
    where = "WHERE ist_week = ?";
    params.push(istWeek);
  }
  const sql = `
    SELECT player_id, nickname, town, score, finish_ms, finish_state, max_combo, distance_mm, created_at
    FROM (
      SELECT player_id, nickname, town, score, finish_ms, finish_state, max_combo, distance_mm, created_at,
             ROW_NUMBER() OVER (
               PARTITION BY player_id
               ORDER BY score DESC, finish_ms ASC, created_at ASC
             ) AS rn
      FROM runs
      ${where}
    ) ranked
    WHERE rn = 1
    ORDER BY score DESC, finish_ms ASC, created_at ASC
  `;
  return store.all(sql, params);
}

export async function findPlayer(store, playerId) {
  return store.get("SELECT player_id, username, town, email FROM players WHERE player_id = ?", [playerId]);
}

export async function findUsername(store, usernameKey) {
  return store.get("SELECT player_id, username, town, email FROM players WHERE username_key = ?", [usernameKey]);
}

export async function findSubscriber(store, email) {
  return store.get(
    "SELECT email, username, player_id, town, opted_in FROM email_subscribers WHERE email = ? AND opted_in = 1",
    [email],
  );
}

export async function claimPlayer(store, row) {
  const now = row.updatedAt;
  const existing = await findPlayer(store, row.playerId);
  if (existing) {
    await store.run(
      "UPDATE players SET username = ?, username_key = ?, town = ?, email = ?, updated_at = ? WHERE player_id = ?",
      [row.username, row.usernameKey, row.town, row.email, now, row.playerId],
    );
  } else {
    await store.run(
      `INSERT INTO players (player_id, username, username_key, town, email, created_at, updated_at)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [row.playerId, row.username, row.usernameKey, row.town, row.email, now, now],
    );
  }
  if (row.email) {
    const sub = await store.get("SELECT email FROM email_subscribers WHERE email = ?", [row.email]);
    if (sub) {
      await store.run(
        "UPDATE email_subscribers SET username = ?, player_id = ?, town = ?, opted_in = 1, updated_at = ? WHERE email = ?",
        [row.username, row.playerId, row.town, now, row.email],
      );
    } else {
      await store.run(
        `INSERT INTO email_subscribers (email, username, player_id, town, opted_in, created_at, updated_at)
         VALUES (?, ?, ?, ?, 1, ?, ?)`,
        [row.email, row.username, row.playerId, row.town, now, now],
      );
    }
  }
}

export async function listSubscribers(store) {
  return store.all(
    `SELECT email, username, town, created_at
     FROM email_subscribers
     WHERE opted_in = 1
     ORDER BY created_at ASC`,
  );
}
