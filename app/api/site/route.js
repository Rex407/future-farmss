import { getSite } from "../../../lib/data";
export const dynamic = "force-dynamic";
export async function GET() {
  try { return Response.json(await getSite()); } catch { return Response.json({ error: "Database unavailable" }, { status: 500 }); }
}
