import { guard } from "../../../../../lib/auth";
import { q } from "../../../../../lib/db.mjs";
import { clean, singleton } from "../../../../../lib/content";
import { SINGLES } from "../../../../../lib/seed.mjs";

export async function GET(_r, { params }) {
  const bad = await guard(); if (bad) return bad;
  const { key } = await params; const def = singleton(key);
  if (!def) return Response.json({ error: "Not found" }, { status: 404 });
  const rows = await q(`SELECT data FROM singletons WHERE key=$1`, [key]);
  return Response.json({ data: { ...(SINGLES[key] || {}), ...(rows[0]?.data || {}) } });
}
export async function PUT(req, { params }) {
  const bad = await guard(true); if (bad) return bad;
  const { key } = await params; const def = singleton(key);
  if (!def) return Response.json({ error: "Not found" }, { status: 404 });
  const { data, errors } = clean(def.fields, await req.json(), { toggle: def.toggle });
  if (Object.keys(errors).length) return Response.json({ errors }, { status: 400 });
  await q(`INSERT INTO singletons (key, data) VALUES ($1, $2::jsonb) ON CONFLICT (key) DO UPDATE SET data = EXCLUDED.data`, [key, JSON.stringify(data)]);
  return Response.json({ ok: true, data });
}
