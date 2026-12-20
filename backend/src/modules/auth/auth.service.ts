import { randomUUID, randomBytes } from "node:crypto";
import { pool } from "../../config/database.js";
import { hashPassword, verifyPassword } from "../../shared/utils/password.js";
import { generateToken, hashToken } from '../../shared/utils/token.js';
import { AppError } from "../../shared/errors/app-error.js";
import { withTransaction } from "../../shared/utils/transaction.js";

import { createSession, type SessionMeta } from "./session.service.js";

interface RegisterInput {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  phone?: string;
}

export async function registerUser(input: RegisterInput) {
  const email = input.email.trim().toLowerCase();
  const userId = randomUUID();

  const passwordHash = await hashPassword(input.password);
  const verificationToken = generateToken();
  const verificationTokenHash = hashToken(verificationToken);

  const client = await pool.connect();

  try {
    await client.query("BEGIN");

    const userResult = await client.query(
      `INSERT INTO users (
        id, email, password_hash, first_name, last_name,
        phone, status, created_at, updated_at
      )
      VALUES ($1, $2, $3, $4, $5, $6, 'pending', NOW(), NOW())
      ON CONFLICT (email) DO NOTHING
      RETURNING id, email, first_name, last_name, status, created_at`,
      [
        userId,
        email,
        passwordHash,
        input.firstName,
        input.lastName,
        input.phone ?? null,
      ]
    );

    if (userResult.rowCount === 0) {
      throw new AppError("Email is already registered", 409);
    }

    const user = userResult.rows[0];

    await client.query(
      `INSERT INTO user_tokens (
        id, user_id, token_hash, purpose, expires_at, created_at
      )
      VALUES (
        $1, $2, $3, 'email_verification',
        NOW() + INTERVAL '24 hours', NOW()
      )`,
      [randomUUID(), user.id, verificationTokenHash]
    );

    await client.query("COMMIT");

    return { user, verificationToken };
  } catch (error) {
    try {
      await client.query("ROLLBACK");
    } catch (rollbackError) {
      console.error("Transaction rollback failed:", rollbackError);
    }

    throw error;
  } finally {
    client.release();
  }
}

export async function verifyEmail(token: string) {
  const tokenHash = hashToken(token);

  const client = await pool.connect();

  try {
    await client.query("BEGIN");

    const tokenResult = await client.query(
      `SELECT id, user_id
       FROM user_tokens
       WHERE token_hash = $1
         AND purpose = 'email_verification'
         AND used_at IS NULL
         AND expires_at > NOW()
       FOR UPDATE`,
      [tokenHash]
    );

    if (tokenResult.rowCount === 0) {
      throw new AppError("Invalid or expired verification token", 400);
    }

    const verificationToken = tokenResult.rows[0];

    await client.query(
      `UPDATE users
        SET email_verified_at = NOW(),
            status = 'active',
            updated_at = NOW()
        WHERE id = $1
          AND email_verified_at IS NULL
          AND status = 'pending';`,
      [verificationToken.user_id]
    );

    await client.query(
      `UPDATE user_tokens
       SET used_at = NOW()
       WHERE id = $1`,
      [verificationToken.id]
    );

    await client.query("COMMIT");

    return { verified: true };
  } catch (error) {
    try {
      await client.query("ROLLBACK");
    } catch (rollbackError) {
      console.error("Transaction rollback failed:", rollbackError);
    }

    throw error;
  } finally {
    client.release();
  }
}

const RESEND_COOLDOWN_SECONDS = 120;

export async function createResendVerificationToken(
  email: string
) {
  const client = await pool.connect();
  try {
    await client.query("BEGIN");

    const userResult = await client.query(
      `SELECT id, email
       FROM users
       WHERE email = $1
         AND email_verified_at IS NULL
       FOR UPDATE`,
      [email.trim().toLowerCase()]
    );

    if (userResult.rowCount === 0) {
      await client.query("ROLLBACK");
      return null;
    };

    const user = userResult.rows[0];

    const recent = await client.query(
      `SELECT 1
       FROM user_tokens
       WHERE user_id = $1
         AND purpose = 'email_verification'
         AND created_at > NOW() - ($2 * INTERVAL '1 second')
       LIMIT 1`,
      [user.id, RESEND_COOLDOWN_SECONDS]
    );

    if (recent.rows.length > 0) {
      await client.query("ROLLBACK");
      return null;
    }

    await client.query(
      `UPDATE user_tokens
       SET used_at = NOW()
       WHERE user_id = $1
         AND purpose = 'email_verification'
         AND used_at IS NULL`,
      [user.id]
    );

    const token = generateToken();

    await client.query(
      `INSERT INTO user_tokens (id, user_id, token_hash, purpose, expires_at, created_at)
       VALUES ($1, $2, $3, 'email_verification', NOW() + INTERVAL '24 hours', NOW())`,
      [randomUUID(), user.id, hashToken(token)]
    );

    await client.query("COMMIT");

    return { email: user.email as string, token };
  } catch (error) {
    try {
      await client.query("ROLLBACK");
    } catch (rollbackError) {
      console.error("Transaction rollback failed:", rollbackError);
    }
    throw error;
  } finally {
    client.release();
  }
}
