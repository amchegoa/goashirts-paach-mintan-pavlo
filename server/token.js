import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";

export function loadSecret(file) {
  if (process.env.RUN_SECRET) return process.env.RUN_SECRET;
  if (fs.existsSync(file)) return fs.readFileSync(file, "utf8").trim();
  fs.mkdirSync(path.dirname(file), { recursive: true });
  const secret = crypto.randomBytes(32).toString("hex");
  fs.writeFileSync(file, secret, { mode: 0o600 });
  return secret;
}

export function signToken(secret, payload) {
  const body = Buffer.from(JSON.stringify(payload)).toString("base64url");
  const sig = crypto.createHmac("sha256", secret).update(body).digest("base64url");
  return `${body}.${sig}`;
}

export function verifyToken(secret, token) {
  if (typeof token !== "string") return null;
  const dot = token.indexOf(".");
  if (dot <= 0) return null;
  const body = token.slice(0, dot);
  const sig = token.slice(dot + 1);
  const expected = crypto.createHmac("sha256", secret).update(body).digest("base64url");
  const left = Buffer.from(sig);
  const right = Buffer.from(expected);
  if (left.length !== right.length || !crypto.timingSafeEqual(left, right)) return null;
  try {
    return JSON.parse(Buffer.from(body, "base64url").toString("utf8"));
  } catch {
    return null;
  }
}

export function timingOk({ now, startedAt, exp, finishMs, relax }) {
  if (relax) return true;
  if (!Number.isFinite(startedAt) || !Number.isFinite(exp) || !Number.isFinite(finishMs)) return false;
  if (now > exp) return false;
  const wall = now - startedAt;
  if (finishMs < 2000) return false;
  if (wall < finishMs - 3000) return false;
  if (wall > 200000) return false;
  if (wall > finishMs * 2.4 + 8000) return false;
  return true;
}
