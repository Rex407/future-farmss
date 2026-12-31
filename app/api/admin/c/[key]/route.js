import { guard } from "../../../../../lib/auth";
import { q } from "../../../../../lib/db.mjs";
import { clean, collection } from "../../../../../lib/content";

export async function GET(_r, { params }) {
  const bad = await guard(); if (bad) return bad;
  const { key } = await params; const def = collection(key);
  if (!def) return Response.json({ error: "Not found" }, { status: 404 });
  const rows = await q(`SELECT id, sort, visible, data FROM items WHERE type=$1 ORDER BY ${def.newestFirst ? "id DESC" : "sort, id"}`, [key]);
  return Response.json({ items: rows });
}
export async function POST(req, { params }) {
  const bad = await guard(true); if (bad) return bad;
  const { key } = await params; const def = collection(key);
  if (!def || def.readonly) return Response.json({ error: "Not allowed" }, { status: 400 });
  const body = await req.json();
  const { data, errors } = clean(def.fields, body);
  if (Object.keys(errors).length) return Response.json({ errors }, { status: 400 });
  const sort = Number.isFinite(Number(body.sort)) && body.sort !== "" && body.sort != null ? Math.trunc(Number(body.sort)) : null;
  const rows = await q(
    `INSERT INTO items (type, sort, visible, data) VALUES ($1, COALESCE($2::int, (SELECT COALESCE(MAX(sort),0)+1 FROM items WHERE type=$1)), $3::boolean, $4::jsonb) RETURNING id, sort, visible, data`,
    [key, sort, body.visible !== false, JSON.stringify(data)]);
  return Response.json({ item: rows[0] });
}
