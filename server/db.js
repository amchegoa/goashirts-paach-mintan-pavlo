import fs from "node:fs";
import path from "node:path";
import { DatabaseSync } from "node:sqlite";

const SCHEMA = `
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
CREATE INDEX IF NOT EXISTS idx_runs_day ON runs(ist_date, score DESC, finish_ms ASC);
CREATE INDEX IF NOT EXISTS idx_runs_week ON runs(ist_week, score DESC, finish_ms ASC);
CREATE INDEX IF NOT EXISTS idx_runs_player ON runs(player_id);
`;

export function openDatabase(dbPath) {
  if (dbPath !== ":memory:") fs.mkdirSync(path.dirname(dbPath), { recursive: true });
  const db = new DatabaseSync(dbPath);
  try {
    db.exec("PRAGMA journal_mode = WAL");
  } catch {
    /* memory databases can skip WAL */
  }
  db.exec("PRAGMA busy_timeout = 3000");
  db.exec(SCHEMA);
  return db;
}

export function saveRun(db, jti, row) {
  db.exec("BEGIN IMMEDIATE");
  try {
    db.prepare("INSERT INTO used_tokens (jti, used_at) VALUES (?, ?)").run(jti, row.createdAt);
    db.prepare(
      `INSERT INTO runs (
        id, player_id, nickname, town, score, finish_ms, distance_mm, max_combo,
        finish_state, reason, ist_date, ist_week, created_at, ip_hash
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    ).run(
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
    );
    db.exec("COMMIT");
    return true;
  } catch (error) {
    try {
      db.exec("ROLLBACK");
    } catch {
      /* already closed */
    }
    if (String(error?.message || error).includes("UNIQUE")) return false;
    throw error;
  }
}

export function bestRuns(db, period, istDate, istWeek) {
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
    )
    WHERE rn = 1
    ORDER BY score DESC, finish_ms ASC, created_at ASC
  `;
  return db.prepare(sql).all(...params);
}
