import { guard } from "../../../../../../lib/auth";
import { q } from "../../../../../../lib/db.mjs";
import { clean, collection } from "../../../../../../lib/content";

const get = async (params) => {
  const { key, id } = await params; const def = collection(key);
  return { key, def, id: parseInt(id) };
};

export async function PUT(req, { params }) {
  const bad = await guard(true); if (bad) return bad;
  const { key, def, id } = await get(params);
  if (!def || def.readonly || !id) return Response.json({ error: "Not allowed" }, { status: 400 });
  const body = await req.json();
  const { data, errors } = clean(def.fields, body);
  if (Object.keys(errors).length) return Response.json({ errors }, { status: 400 });
  const sort = body.sort !== "" && body.sort != null && Number.isFinite(Number(body.sort)) ? Math.trunc(Number(body.sort)) : null;
  const rows = await q(`UPDATE items SET data=$3::jsonb, sort=COALESCE($4::int, sort), visible=COALESCE($5::boolean, visible) WHERE id=$1 AND type=$2 RETURNING id, sort, visible, data`,
    [id, key, JSON.stringify(data), sort, typeof body.visible === "boolean" ? body.visible : null]);
  return rows[0] ? Response.json({ item: rows[0] }) : Response.json({ error: "Not found" }, { status: 404 });
}

// Quick actions: show/hide, mark read, move up/down
export async function PATCH(req, { params }) {
  const bad = await guard(true); if (bad) return bad;
  const { key, def, id } = await get(params);
  if (!def || !id) return Response.json({ error: "Not found" }, { status: 404 });
  const b = await req.json();
  if (typeof b.visible === "boolean") await q(`UPDATE items SET visible=$3 WHERE id=$1 AND type=$2`, [id, key, b.visible]);
  if (typeof b.read === "boolean" && key === "messages") await q(`UPDATE items SET data = data || $3::jsonb WHERE id=$1 AND type=$2`, [id, key, JSON.stringify({ read: b.read })]);
  if (b.move === "up" || b.move === "down") {
    const rows = await q(`SELECT id FROM items WHERE type=$1 ORDER BY sort, id`, [key]);
    const ids = rows.map((r) => r.id), i = ids.indexOf(id), j = b.move === "up" ? i - 1 : i + 1;
    if (i >= 0 && j >= 0 && j < ids.length) {
      [ids[i], ids[j]] = [ids[j], ids[i]];
      await q(`UPDATE items SET sort = v.s FROM (SELECT unnest($1::int[]) AS id, generate_series(1, $2::int) AS s) v WHERE items.id = v.id`, [ids, ids.length]);
    }
  }
  return Response.json({ ok: true });
}
export async function DELETE(_r, { params }) {
  const bad = await guard(true); if (bad) return bad;
  const { key, def, id } = await get(params);
  if (!def || !id) return Response.json({ error: "Not found" }, { status: 404 });
  await q(`DELETE FROM items WHERE id=$1 AND type=$2`, [id, key]);
  return Response.json({ ok: true });
}
