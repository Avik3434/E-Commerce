import { randomUUID } from "node:crypto";
import type { PoolClient } from "pg";
import { pool } from "../../config/database.js";
import { AppError } from "../../shared/errors/app-error.js";
import { generateToken, hashToken } from "../../shared/utils/token.js";
import { withTransaction } from "../../shared/utils/transaction.js";
import { SESSION_TTL_DAYS, REFRESH_TOKEN_TTL_DAYS } from "./auth.constants.js";

export interface SessionMeta {
  userAgent?: string | null;
  ip?: string | null;
}

export async function createSession(
  client: PoolClient,
  userId: string,
  meta: SessionMeta
) {
  const sessionId = randomUUID();
  const refreshToken = generateToken();

  const sessionResult = await client.query(
    `INSERT INTO sessions (id, user_id, user_agent, ip_address, expires_at)
     VALUES ($1, $2, $3, $4, NOW() + ($5 * INTERVAL '1 day'))
     RETURNING expires_at`,
    [
      sessionId,
      userId,
      meta.userAgent?.slice(0, 255) ?? null,
      meta.ip ?? null,
      SESSION_TTL_DAYS,
    ]
  );

  const sessionExpiresAt: Date = sessionResult.rows[0].expires_at;

  await client.query(
    `INSERT INTO refresh_tokens (id, session_id, token_hash, expires_at)
     VALUES ($1, $2, $3, LEAST(NOW() + ($4 * INTERVAL '1 day'), $5::timestamptz))`,
    [
      randomUUID(),
      sessionId,
      hashToken(refreshToken),
      REFRESH_TOKEN_TTL_DAYS,
      sessionExpiresAt,
    ]
  );

  return { sessionId, refreshToken };
}

export async function rotateRefreshToken(refreshToken: string) {
  const outcome = await withTransaction(async (client) => {
    const result = await client.query(
      `SELECT rt.id, rt.session_id, rt.used_at,
              rt.revoked_at AS token_revoked_at,
              (rt.expires_at <= NOW()) AS expired,
              s.user_id, s.revoked_at,
              s.expires_at AS session_expires_at,
              (s.expires_at <= NOW()) AS session_expired,
              u.status
       FROM refresh_tokens rt
       JOIN sessions s ON s.id = rt.session_id
       JOIN users u ON u.id = s.user_id
       WHERE rt.token_hash = $1
       FOR UPDATE OF rt, s`,
      [hashToken(refreshToken)]
    );

    const row = result.rows[0];
    if (!row) return { ok: false as const };

    // A used token is being presented again: treat it as theft and kill the session.
    // Returning (not throwing) lets this revocation commit.
    if (row.used_at) {
      await client.query(
        `UPDATE sessions SET revoked_at = NOW()
         WHERE id = $1 AND revoked_at IS NULL`,
        [row.session_id]
      );
      return { ok: false as const };
    }

    if (
      row.token_revoked_at ||
      row.revoked_at ||
      row.expired ||
      row.session_expired ||
      row.status !== "active"
    ) {
      return { ok: false as const };
    }

    const newRefreshToken = generateToken();
    const newTokenId = randomUUID();

    // Sliding window: a fresh TTL, but never past the session's hard cap
    await client.query(
      `INSERT INTO refresh_tokens (id, session_id, token_hash, expires_at)
       VALUES ($1, $2, $3, LEAST(NOW() + ($4 * INTERVAL '1 day'), $5::timestamptz))`,
      [
        newTokenId,
        row.session_id,
        hashToken(newRefreshToken),
        REFRESH_TOKEN_TTL_DAYS,
        row.session_expires_at,
      ]
    );

    // The new row must exist before replaced_by can point at it
    await client.query(
      `UPDATE refresh_tokens
       SET used_at = NOW(), replaced_by = $2
       WHERE id = $1`,
      [row.id, newTokenId]
    );

    await client.query(
      `UPDATE sessions SET last_used_at = NOW() WHERE id = $1`,
      [row.session_id]
    );

    return {
      ok: true as const,
      userId: row.user_id as string,
      sessionId: row.session_id as string,
      refreshToken: newRefreshToken,
    };
  });

  if (!outcome.ok) {
    throw new AppError("Invalid or expired session", 401);
  }

  return outcome;
}

export async function revokeSessionByRefreshToken(refreshToken: string) {
  await pool.query(
    `UPDATE sessions SET revoked_at = NOW()
     WHERE revoked_at IS NULL
       AND id = (SELECT session_id FROM refresh_tokens WHERE token_hash = $1)`,
    [hashToken(refreshToken)]
  );
}

export async function revokeAllSessions(userId: string) {
  await pool.query(
    `UPDATE sessions SET revoked_at = NOW()
     WHERE user_id = $1 AND revoked_at IS NULL`,
    [userId]
  );
}