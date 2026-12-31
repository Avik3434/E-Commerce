import { drizzle } from "drizzle-orm/node-postgres";

import { env } from './env.js';
import { Pool } from "pg";

export const pool = new Pool({
  connectionString: env.DATABASE_URL,
});

export const db = drizzle(pool)
