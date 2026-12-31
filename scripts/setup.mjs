// Creates the tables and loads the starting content. Safe to run again: it will not overwrite your edits.
import { Pool } from "@neondatabase/serverless";
import { SINGLES, ITEMS } from "../lib/seed.mjs";

if (!process.env.DATABASE_URL) { console.error("DATABASE_URL missing. Create .env.local first."); process.exit(1); }
const pool = new Pool({ connectionString: process.env.DATABASE_URL });
const q = async (t, p = []) => (await pool.query(t, p)).rows;

await q(`CREATE TABLE IF NOT EXISTS singletons (key text PRIMARY KEY, data jsonb NOT NULL DEFAULT '{}')`);
await q(`CREATE TABLE IF NOT EXISTS items (id serial PRIMARY KEY, type text NOT NULL, sort int NOT NULL DEFAULT 0, visible boolean NOT NULL DEFAULT true, data jsonb NOT NULL DEFAULT '{}', created_at timestamptz NOT NULL DEFAULT now())`);
await q(`CREATE INDEX IF NOT EXISTS items_type_idx ON items (type, sort)`);

const done = await q(`SELECT 1 FROM singletons WHERE key='_seeded'`);
if (done.length) { console.log("Database already set up. Nothing changed."); await pool.end(); process.exit(0); }

for (const [key, data] of Object.entries(SINGLES)) {
  await q(`INSERT INTO singletons (key, data) VALUES ($1, $2::jsonb) ON CONFLICT (key) DO NOTHING`, [key, JSON.stringify(data)]);
}
for (const [type, rows] of Object.entries(ITEMS)) {
  let i = 1;
  for (const data of rows) await q(`INSERT INTO items (type, sort, data) VALUES ($1, $2, $3::jsonb)`, [type, i++, JSON.stringify(data)]);
}
await q(`INSERT INTO singletons (key, data) VALUES ('_seeded', '{}') ON CONFLICT DO NOTHING`);
console.log("Done. Tables created and Future Farms content loaded.");
await pool.end();