import { createHash, randomBytes } from "node:crypto";

/**
 * Generates a cryptographically secure random token.
 *
 * @returns A hexadecimal token string.
 */
export function generateToken(): string {
  return randomBytes(32).toString("hex");
}

/**
 * Creates a SHA-256 hash of a token.
 *
 * @param token - The original token.
 * @returns The SHA-256 hash in hexadecimal format.
 */
export function hashToken(token: string): string {
  return createHash("sha256").update(token).digest("hex");
}
