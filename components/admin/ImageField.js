"use client";
import { useRef, useState } from "react";

export function ImageField({ value, onChange }) {
  const ref = useRef(null);
  const [busy, setBusy] = useState(false), [err, setErr] = useState(""), [link, setLink] = useState(false);
  async function pick(e) {
    const file = e.target.files?.[0]; e.target.value = "";
    if (!file) return;
    setBusy(true); setErr("");
    try {
      const fd = new FormData(); fd.append("file", file);
      const r = await fetch("/api/admin/upload", { method: "POST", body: fd });
      const j = await r.json();
      if (!r.ok) throw new Error(j.error || "Upload failed");
      onChange(j.url);
    } catch (x) { setErr(x.message); }
    setBusy(false);
  }
  return (
    <div className="img-field">
      {value ? <img src={value} alt="Preview" className="img-prev" /> : <div className="img-empty">No image</div>}
      <div className="row">
        <button type="button" className="btn" onClick={() => ref.current.click()} disabled={busy}>{busy ? "Uploading…" : value ? "Replace image" : "Upload image"}</button>
        {value && <button type="button" className="btn ghost danger" onClick={() => onChange("")}>Remove</button>}
        <button type="button" className="btn ghost" onClick={() => setLink(!link)}>Paste link</button>
      </div>
      {link && <input className="inp" placeholder="https://… image link" value={value || ""} onChange={(e) => onChange(e.target.value)} />}
      {err && <p className="err">{err}</p>}
      <input ref={ref} type="file" accept="image/jpeg,image/png,image/webp,image/gif" hidden onChange={pick} />
    </div>
  );
}

export function ImagesField({ value = [], onChange }) {
  return (
    <div className="imgs">
      {value.map((u, i) => (
        <div className="imgs-item" key={i}>
          <ImageField value={u} onChange={(v) => onChange(v ? value.map((x, k) => (k === i ? v : x)) : value.filter((_, k) => k !== i))} />
        </div>
      ))}
      <button type="button" className="btn ghost" onClick={() => onChange([...value, ""])}>+ Add image</button>
    </div>
  );
}
