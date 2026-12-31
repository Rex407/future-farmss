import { Pool } from "@neondatabase/serverless";

let _pool;
export function db() {
  if (!_pool) {
    if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL is not set");
    _pool = new Pool({ connectionString: process.env.DATABASE_URL });
  }
  return _pool;
}

export const q = async (text, params = []) => (await db().query(text, params)).rows;