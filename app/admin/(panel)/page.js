import Link from "next/link";
import { q } from "../../../lib/db.mjs";

const CARDS = [["services", "Services", "services"], ["gallery", "Gallery images", "gallery"], ["projects", "Projects", "projects"], ["messages", "Messages", "messages"], ["testimonials", "Testimonials", "testimonials"], ["team", "Team members", "team"], ["faq", "FAQ", "faq"]];

export default async function Dashboard() {
  let rows = [], failed = false;
  try { rows = await q(`SELECT type, count(*)::int AS n, count(*) FILTER (WHERE NOT coalesce((data->>'read')::boolean,false))::int AS unread FROM items GROUP BY type`); } catch { failed = true; }
  const by = Object.fromEntries(rows.map((r) => [r.type, r]));
  return (
    <div>
      <h1>Dashboard</h1>
      {failed && <div className="flash err">Cannot reach the database. Check DATABASE_URL and run <code>npm run db:setup</code>.</div>}
      <div className="stats">
        {CARDS.map(([k, label, slug]) => (
          <Link key={k} href={`/admin/${slug}`} className="stat"><b>{by[k]?.n || 0}</b><span>{label}</span>{k === "messages" && by.messages?.unread > 0 && <em>{by.messages.unread} new</em>}</Link>
        ))}
      </div>
      <p className="muted">Pick a section on the left to edit it. Changes appear on the website straight away.</p>
    </div>
  );
}
