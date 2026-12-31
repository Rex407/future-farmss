import { put } from "@vercel/blob";
import { guard } from "../../../../lib/auth";

const OK = ["image/jpeg", "image/png", "image/webp", "image/gif"];
export async function POST(req) {
  const bad = await guard(true); if (bad) return bad;
  if (!process.env.BLOB_READ_WRITE_TOKEN) return Response.json({ error: "Image storage is not set up yet (BLOB_READ_WRITE_TOKEN). You can paste an image link instead." }, { status: 500 });
  const file = (await req.formData()).get("file");
  if (!file || typeof file === "string") return Response.json({ error: "No file received." }, { status: 400 });
  if (!OK.includes(file.type)) return Response.json({ error: "Please choose a JPG, PNG, WebP or GIF image." }, { status: 400 });
  if (file.size > 5 * 1024 * 1024) return Response.json({ error: "Image is larger than 5 MB. Please use a smaller one." }, { status: 400 });
  const name = file.name.replace(/[^a-z0-9._-]/gi, "-").slice(-60);
  const blob = await put(`future-farms/${Date.now()}-${name}`, file, { access: "public", addRandomSuffix: true });
  return Response.json({ url: blob.url });
}
