import { randomUUID } from "node:crypto";
import svgCaptcha from "svg-captcha";

import redis from "../../config/redis.js";

const CAPTCHA_TTL = 180;
const CAPTCHA_MAX_ATTEMPTS = 5;
const CAPTCHA_PREFIX = "captcha:";
const VERIFY_CAPTCHA_SCRIPT = `
  local stored = redis.call("GET", KEYS[1])

  if not stored then
    return 0
  end

  local challenge = cjson.decode(stored)

  if challenge.attempts >= tonumber(ARGV[2]) then
    redis.call("DEL", KEYS[1])
    return 0
  end

  if challenge.answer == ARGV[1] then
    redis.call("DEL", KEYS[1])
    return 1
  end

  challenge.attempts = challenge.attempts + 1

  if challenge.attempts >= tonumber(ARGV[2]) then
    redis.call("DEL", KEYS[1])
  else
    redis.call(
      "SET",
      KEYS[1],
      cjson.encode(challenge),
      "KEEPTTL"
    )
  end

  return 0
`;

export async function generateCaptcha() {
  const captcha = svgCaptcha.create({
    size: 5,
    noise: 3,
    color: true,
    background: "#F7F5EF",
    ignoreChars: "0o1i",
    charPreset: "23456789abcdefghjkmnpqrstuvwxyz",
  })

  const captchaId = randomUUID();
  const answer = captcha.text.toLowerCase();

  await redis.set(
    `${CAPTCHA_PREFIX}${captchaId}`,
    JSON.stringify({
      answer,
      attempts: 0,
    }),
    "EX",
    CAPTCHA_TTL,
  );

  return {
    captchaId,
    image:
      `data:image/svg+xml;base64,${Buffer.from(captcha.data).toString("base64")}`
  };
}

interface VerifyCaptchaPayload {
  captchaId: string;
  userAnswer: string;
}

export async function verifyCaptcha({
  captchaId,
  userAnswer,
}: VerifyCaptchaPayload): Promise<boolean> {
  const key = `${CAPTCHA_PREFIX}${captchaId}`;

  const result = await redis.eval(
    VERIFY_CAPTCHA_SCRIPT,
    1,
    key,
    userAnswer.trim().toLowerCase(),
    CAPTCHA_MAX_ATTEMPTS,
  );

  return result === 1;
}