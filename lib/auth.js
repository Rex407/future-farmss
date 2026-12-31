import { SignJWT, jwtVerify } from "jose";
import { cookies, headers } from "next/headers";
import crypto from "node:crypto";

const NAME = "ff_admin";
const key = () => {
  const s = process.env.AUTH_SECRET;
  if (!s || s.length < 32) throw new Error("AUTH_SECRET must be set (32+ characters)");
  return new TextEncoder().encode(s);
};
const same = (a, b) => {
  const x = crypto.createHash("sha256").update(String(a)).digest(), y = crypto.createHash("sha256").update(String(b)).digest();
  return crypto.timingSafeEqual(x, y);
};
export const checkLogin = (email, password) =>
  !!process.env.ADMIN_EMAIL && !!process.env.ADMIN_PASSWORD &&
  same(String(email).trim().toLowerCase(), process.env.ADMIN_EMAIL.trim().toLowerCase()) & same(password, process.env.ADMIN_PASSWORD);

export async function startSession() {
  const token = await new SignJWT({ role: "admin" }).setProtectedHeader({ alg: "HS256" }).setExpirationTime("7d").sign(key());
  (await cookies()).set(NAME, token, { httpOnly: true, sameSite: "lax", secure: process.env.NODE_ENV === "production", path: "/", maxAge: 60 * 60 * 24 * 7 });
}
export async function endSession() { (await cookies()).delete(NAME); }
export async function isAdmin() {
  try {
    const t = (await cookies()).get(NAME)?.value;
    if (!t) return false;
    await jwtVerify(t, key());
    return true;
  } catch { return false; }
}
// For API routes that change data: must be logged in and called from this site.
export async function guard(write = false) {
  if (!(await isAdmin())) return Response.json({ error: "Please log in again." }, { status: 401 });
  if (write) {
    const h = await headers(), o = h.get("origin");
    if (o && new URL(o).host !== h.get("host")) return Response.json({ error: "Blocked." }, { status: 403 });
  }
  return null;
}
