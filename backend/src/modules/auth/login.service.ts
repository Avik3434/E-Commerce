import { hashPassword } from "../../shared/utils/password.js";
import { randomBytes } from "node:crypto";
import type { SessionMeta } from "./session.service.js";
import { pool } from "../../config/database.js";
import { verifyPassword } from "../../shared/utils/password.js";
import { AppError } from "../../shared/errors/app-error.js";
import { withTransaction } from "../../shared/utils/transaction.js";
import { createSession } from "./session.service.js";

const DUMMY_HASHED_PASSWORD = await hashPassword(
  randomBytes(16).toString('hex')
);

interface loginInput {
  email: string
  password: string
}

export async function loginUser(
  input: loginInput,
  meta: SessionMeta
) {
  const email = input.email.trim().toLowerCase()

  const result = await pool.query(
    `SELECT id, email, password_hash, first_name, last_name,
       status, email_verified_at
        FROM users
        WHERE email = $1`,
    [email]
  );

  const user = result.rows[0];

  const passwordOk = await verifyPassword(
    user?.password_hash ?? DUMMY_HASHED_PASSWORD,
    input.password
  );

  if (!user || !passwordOk) {
    throw new AppError("Invalid email or password", 401);
  }

  if (user.status === 'pending') {
    throw new AppError("Please verify your email before loggin in", 403);
  };

  if (user.status !== 'active') {
    throw new AppError("This account can not be logged in", 403);
  };

  if (!user.email_verified_at) {
    throw new AppError("Please verify your email before logging in", 403);
  }
  
  const session = await withTransaction((client) => createSession(client, user.id, meta))

  return {
    user: {
      id: user.id as string,
      email: user.email as string,
      firstName: user.first_name as string,
      lastName: user.last_name as string
    },
    sessionId: session.sessionId,
    refreshToken: session.refreshToken
  }
}

export async function getCurrentUser(userId: string) {
  const result = await pool.query(
    `SELECT id, email, first_name, last_name, status FROM users WHERE id = $1`,
    [userId]
  );
  const user = result.rows[0];

  if (!user || user.status !== "active") {
    throw new AppError("Authentication required", 401);
  }

  return {
    id: user.id as string,
    email: user.email as string,
    firstName: user.first_name as string,
    lastName: user.last_name as string,
  };
}