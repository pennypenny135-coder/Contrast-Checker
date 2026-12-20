import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import * as schema from "./schema"; // 如果你有用 schema 嘅話，照返原本 import

const globalForDb = globalThis as typeof globalThis & {
  pool?: Pool;
};

export function getDb() {
  const databaseUrl = process.env.DATABASE_URL;
  if (!databaseUrl) {
    throw new Error("DATABASE_URL is required");
  }

  if (!globalForDb.pool) {
    globalForDb.pool = new Pool({
      connectionString: databaseUrl,
    });
  }

  return drizzle(globalForDb.pool, { schema });
}
