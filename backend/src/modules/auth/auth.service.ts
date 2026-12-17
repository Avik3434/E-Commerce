import { randomUUID } from "node:crypto";
import { pool } from "../../config/database.js";
import { hashPassword } from "../../shared/utils/password.js";
import { generateToken, hashToken } from '../../shared/utils/token.js';

interface RegisterInput {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  phone?: string;
}

export async function registerUser(input: RegisterInput) {
  const userId = randomUUID();
  const passwordHash = await hashPassword(input.password);
  const verificationToken = generateToken();
  const verificationTokenHash = hashToken(verificationToken);
  const client = await pool.connect();

  try {
    await client.query("BEGIN");

    // Database operations will go here.

    await client.query("COMMIT");
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
} 