import { ACCESS_TOKEN_TTL_MINUTES } from "../../modules/auth/auth.constants.js";
import { jwtVerify, SignJWT } from "jose";
import { env } from '../../config/env.js'

const secret = new TextEncoder().encode(env.JWT_SECRET)

export async function signAccessToken(userId: string, sessionId: string) {
  return new SignJWT({ sid: sessionId })
    .setProtectedHeader({ alg: "HS256" })
    .setSubject(userId)
    .setIssuedAt()
    .setExpirationTime(`${ACCESS_TOKEN_TTL_MINUTES}m`)
    .sign(secret)
}

export async function verifyAccessToken(token: string) {
  const { payload } = await jwtVerify(token, secret, { algorithms: ['HS256'] })

  if (typeof payload.sub !== 'string' || typeof payload.sid !== 'string') {
    throw new Error("Malformed token");
  }
  return { userId: payload.sub, sessionId: payload.sid };
}