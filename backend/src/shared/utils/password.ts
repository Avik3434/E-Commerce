import argon2 from "argon2";

/**
 * Hashes a plain-text password using Argon2id.
 *
 * @param password - The plain-text password.
 * @returns A Promise containing the generated password hash.
 */
export async function hashPassword(
  password: string
): Promise<string> {
  return await argon2.hash(password, {
    type: argon2.argon2id,
  });
}

/**
 * Verifies a password against its stored hash.
 *
 * @param hashedPassword - The previously stored password hash.
 * @param password - The password submitted by the user.
 * @returns True if the password matches; otherwise, false.
 */
export async function verifyPassword(
  hashedPassword: string,
  password: string
): Promise<boolean> {
  return await argon2.verify(hashedPassword, password);
}
