import { SINGLETONS, COLLECTIONS } from "./schema.mjs";

const safeUrl = (v) => (/^(https?:\/\/|\/|#|mailto:|tel:)/i.test(v) ? v : "");
const str = (v, max = 5000) => String(v ?? "").trim().slice(0, max);

// Checks and cleans submitted values against the field list. Returns { data, errors }.
export function clean(fields, input, { toggle = false } = {}) {
  const data = {}, errors = {};
  for (const f of fields) {
    let v = input[f.name];
    switch (f.type) {
      case "number": v = v === "" || v == null ? null : Number(v); if (v !== null && !Number.isFinite(v)) v = null; break;
      case "rating": v = Math.min(5, Math.max(1, parseInt(v) || 5)); break;
      case "list": v = (Array.isArray(v) ? v : String(v ?? "").split("\n")).map((x) => str(x, 300)).filter(Boolean).slice(0, 60); break;
      case "images": v = (Array.isArray(v) ? v : []).map((x) => safeUrl(str(x, 2000))).filter(Boolean).slice(0, 60); break;
      case "image": case "url": v = safeUrl(str(v, 2000)); break;
      case "email": v = str(v, 200); if (v && !/^\S+@\S+\.\S+$/.test(v)) errors[f.name] = "Enter a valid email address."; break;
      default: v = str(v, f.type === "textarea" ? 8000 : 400);
    }
    const empty = v === "" || v === null || (Array.isArray(v) && !v.length);
    if (f.required && empty && !errors[f.name]) errors[f.name] = `${f.label} is required.`;
    data[f.name] = v;
  }
  if (toggle) data.visible = input.visible !== false;
  return { data, errors };
}
export const singleton = (k) => SINGLETONS[k];
export const collection = (k) => COLLECTIONS[k];
