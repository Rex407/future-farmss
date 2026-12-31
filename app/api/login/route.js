import { checkLogin, startSession } from "../../../lib/auth";
const fails = new Map(); // simple brute-force guard (per server instance)

export async function POST(req) {
  const ip = (req.headers.get("x-forwarded-for") || "x").split(",")[0], rec = fails.get(ip) || { n: 0, t: Date.now() };
  if (Date.now() - rec.t > 15 * 60 * 1000) { rec.n = 0; rec.t = Date.now(); }
  if (rec.n >= 6) return Response.json({ error: "Too many attempts. Try again in 15 minutes." }, { status: 429 });
  const { email, password } = await req.json().catch(() => ({}));
  if (!checkLogin(email || "", password || "")) {
    fails.set(ip, { n: rec.n + 1, t: rec.t });
    await new Promise((r) => setTimeout(r, 600));
    return Response.json({ error: "Wrong email or password." }, { status: 401 });
  }
  fails.delete(ip);
  await startSession();
  return Response.json({ ok: true });
}
