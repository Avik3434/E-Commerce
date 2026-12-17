import { randomUUID } from "node:crypto";
import { pool } from "../../config/database.js";
import { hashPassword } from "../../shared/utils/password.js";
import { generateToken, hashToken } from '../../shared/utils/token.js';
import { AppError } from "../../shared/errors/app-error.js";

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
      VALUES ($1, $2, $3, $4, $5, $6, 'active', NOW(), NOW())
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