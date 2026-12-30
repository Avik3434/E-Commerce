import { Redis } from "ioredis";
import { env } from "./env.js";

const redis = new Redis(env.REDIS_URL, {
  maxRetriesPerRequest: 3,

  retryStrategy(times: number): number {
    return Math.min(times * 200, 2000);
  },
});

redis.on("connect", () => {
  console.log("Redis connected successfully");
});

redis.on("error", (error: Error) => {
  console.error("Redis connection error:", error);
});

export default redis;