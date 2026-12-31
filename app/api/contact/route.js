import { q } from "../../../lib/db.mjs";

const s = (v, n) => String(v ?? "").trim().slice(0, n);
export async function POST(req) {
  const b = await req.json().catch(() => ({}));
  if (b.website) return Response.json({ ok: true }); // spam trap
  const d = { name: s(b.name, 120), organisation: s(b.organisation, 160), phone: s(b.phone, 40), email: s(b.email, 160), service: s(b.service, 200), message: s(b.message, 4000), read: false, created: new Date().toISOString() };
  if (!d.name || !d.phone || !d.message) return Response.json({ error: "Please fill in your name, phone and message." }, { status: 400 });
  if (d.email && !/^\S+@\S+\.\S+$/.test(d.email)) return Response.json({ error: "Please check your email address." }, { status: 400 });
  await q(`INSERT INTO items (type, sort, data) VALUES ('messages', 0, $1::jsonb)`, [JSON.stringify(d)]);
  return Response.json({ ok: true });
}
