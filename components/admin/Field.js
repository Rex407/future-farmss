"use client";
import { ICON_NAMES } from "../../lib/schema.mjs";
import { ImageField, ImagesField } from "./ImageField";

export function Field({ f, value, onChange, error }) {
  const v = value ?? "";
  let input;
  switch (f.type) {
    case "textarea": input = <textarea className="inp" rows={4} value={v} onChange={(e) => onChange(e.target.value)} />; break;
    case "list": input = <textarea className="inp" rows={6} value={v} onChange={(e) => onChange(e.target.value)} />; break;
    case "number": input = <input className="inp" type="number" value={v} onChange={(e) => onChange(e.target.value)} />; break;
    case "rating": input = <select className="inp" value={v || 5} onChange={(e) => onChange(Number(e.target.value))}>{[5, 4, 3, 2, 1].map((n) => <option key={n} value={n}>{"★".repeat(n)} ({n})</option>)}</select>; break;
    case "icon": input = <select className="inp" value={v || ICON_NAMES[0]} onChange={(e) => onChange(e.target.value)}>{ICON_NAMES.map((n) => <option key={n}>{n}</option>)}</select>; break;
    case "image": input = <ImageField value={v} onChange={onChange} />; break;
    case "images": input = <ImagesField value={Array.isArray(value) ? value : []} onChange={onChange} />; break;
    default: input = <input className="inp" type={f.type === "email" ? "email" : "text"} value={v} onChange={(e) => onChange(e.target.value)} />;
  }
  return (
    <div className={"fld" + (error ? " bad" : "")}>
      <label>{f.label}{f.required && <b className="req"> *</b>}</label>
      {input}
      {f.help && <small>{f.help}</small>}
      {error && <p className="err">{error}</p>}
    </div>
  );
}

// Converts stored values to form state, and checks required fields before saving.
export const toForm = (fields, data = {}) => Object.fromEntries(fields.map((f) => [f.name, f.type === "list" ? (data[f.name] || []).join("\n") : data[f.name] ?? (f.type === "images" ? [] : f.type === "rating" ? 5 : f.type === "icon" ? ICON_NAMES[0] : "")]));
export function check(fields, form) {
  const e = {};
  for (const f of fields) {
    const v = form[f.name];
    if (f.required && (v === "" || v == null || (Array.isArray(v) && !v.filter(Boolean).length))) e[f.name] = `${f.label} is required.`;
  }
  return e;
}
