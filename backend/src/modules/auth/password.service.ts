import { randomUUID } from "node:crypto";
import { AppError } from "../../shared/errors/app-error.js";
import { hashPassword, verifyPassword} from "../../shared/utils/password.js";
import { generateToken, hashToken } from "../../shared/utils/token.js";
import { withTransaction } from "../../shared/utils/transaction.js";
import {
  PASSWORD_RESET_TTL_MINUTES,
  PASSWORD_RESET_COOLDOWN_SECONDS,
} from "./auth.constants.js";
import { pool } from "../../config/database.js";

export async function createPasswordResetToken(email: string) {
  return withTransaction(async (client) => {
    const userResult = await client.query(
      `SELECT id, email
       FROM users
       WHERE email = $1
         AND status = 'active'
         AND email_verified_at IS NOT NULL
       FOR UPDATE`,
      [email]
    );
    
    const user = userResult.rows[0];
    if (!user) return null;

    const recent = await client.query(
      `SELECT 1
       FROM user_tokens
       WHERE user_id = $1
         AND purpose = 'password_reset'
         AND created_at > NOW() - ($2 * INTERVAL '1 second')
       LIMIT 1`,
      [user.id, PASSWORD_RESET_COOLDOWN_SECONDS]
    );
    if (recent.rows.length > 0) return null;

    // Only one reset link works at a time
    await client.query(
      `UPDATE user_tokens SET used_at = NOW()
       WHERE user_id = $1 AND purpose = 'password_reset' AND used_at IS NULL`,
      [user.id]
    );

    const token = generateToken();

    await client.query(
      `INSERT INTO user_tokens (id, user_id, token_hash, purpose, expires_at, created_at)
       VALUES ($1, $2, $3, 'password_reset', NOW() + ($4 * INTERVAL '1 minute'), NOW())`,
      [randomUUID(), user.id, hashToken(token), PASSWORD_RESET_TTL_MINUTES]
    );

    return { email: user.email as string, token };
  });
}

export async function resetPassword(token: string, newPassword: string) {
  // Hash before opening the transaction so the DB connection isn't held during argon2
  const passwordHash = await hashPassword(newPassword);

  await withTransaction(async (client) => {
    const tokenResult = await client.query(
      `SELECT ut.id, ut.user_id
       FROM user_tokens ut
       JOIN users u ON u.id = ut.user_id
       WHERE ut.token_hash = $1
         AND ut.purpose = 'password_reset'
         AND ut.used_at IS NULL
         AND ut.expires_at > NOW()
         AND u.status = 'active'
       FOR UPDATE OF ut`,
      [hashToken(token)]
    );
    const row = tokenResult.rows[0];

    // Throwing rolls back, which is fine: nothing has been written yet
    if (!row) throw new AppError("Invalid or expired reset token", 400);

    await client.query(
      `UPDATE users SET password_hash = $2, updated_at = NOW() WHERE id = $1`,
      [row.user_id, passwordHash]
    );

    // Burn this token and any other outstanding reset tokens
    await client.query(
      `UPDATE user_tokens SET used_at = NOW()
       WHERE user_id = $1 AND purpose = 'password_reset' AND used_at IS NULL`,
      [row.user_id]
    );

    // Kill every session: any stolen login stops working at its next refresh
    await client.query(
      `UPDATE sessions SET revoked_at = NOW()
       WHERE user_id = $1 AND revoked_at IS NULL`,
      [row.user_id]
    );
  });
}

export async function changePassword(
  userId: string,
  currentSessionId: string,
  currentPassword: string,
  newPassword: string
) {
  const result = await pool.query(
    `SELECT password_hash FROM users WHERE id = $1 AND status = 'active'`,
    [userId]
  );
  const user = result.rows[0];
  if (!user) throw new AppError("Authentication required", 401);

  // Your verifyPassword takes (hash, password)
  const ok = await verifyPassword(user.password_hash, currentPassword);
  if (!ok) throw new AppError("Current password is incorrect", 400);

  const newHash = await hashPassword(newPassword);

  await withTransaction(async (client) => {
    await client.query(
      `UPDATE users SET password_hash = $2, updated_at = NOW() WHERE id = $1`,
      [userId, newHash]
    );

    // Log out every other device, but keep this one signed in
    await client.query(
      `UPDATE sessions SET revoked_at = NOW()
       WHERE user_id = $1 AND id <> $2 AND revoked_at IS NULL`,
      [userId, currentSessionId]
    );
  });
}