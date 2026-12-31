"use client";
import { useEffect, useState, useCallback } from "react";
import { Field, toForm, check } from "./Field";

const api = async (url, method = "GET", body) => {
  const r = await fetch(url, { method, headers: body ? { "content-type": "application/json" } : undefined, body: body ? JSON.stringify(body) : undefined });
  const j = await r.json().catch(() => ({}));
  if (r.status === 401) { location.href = "/admin/login"; }
  return { ok: r.ok, ...j };
};

function Flash({ m }) { return m ? <div className={"flash " + m.t}>{m.text}</div> : null; }

function SingletonForm({ keyName, def }) {
  const [form, setForm] = useState(null), [vis, setVis] = useState(true), [errs, setErrs] = useState({}), [m, setM] = useState(null), [busy, setBusy] = useState(false);
  useEffect(() => { api(`/api/admin/s/${keyName}`).then((j) => { if (j.data) { setForm(toForm(def.fields, j.data)); setVis(j.data.visible !== false); } }); }, [keyName, def]);
  if (!form) return <p className="muted">Loading…</p>;
  async function save(e) {
    e.preventDefault();
    const er = check(def.fields, form); setErrs(er);
    if (Object.keys(er).length) return setM({ t: "err", text: "Please fill in the highlighted fields." });
    setBusy(true);
    const j = await api(`/api/admin/s/${keyName}`, "PUT", { ...form, visible: vis });
    setBusy(false);
    if (j.errors) { setErrs(j.errors); return setM({ t: "err", text: "Please fix the highlighted fields." }); }
    setM(j.ok ? { t: "ok", text: "Saved. Your website is updated." } : { t: "err", text: j.error || "Could not save." });
    if (j.ok) window.scrollTo({ top: 0, behavior: "smooth" });
  }
  return (
    <form className="card" onSubmit={save}>
      <Flash m={m} />
      {def.toggle && <label className="check"><input type="checkbox" checked={vis} onChange={(e) => setVis(e.target.checked)} /> Show this section on the website</label>}
      {def.fields.map((f) => <Field key={f.name} f={f} value={form[f.name]} error={errs[f.name]} onChange={(v) => setForm({ ...form, [f.name]: v })} />)}
      <button className="btn primary" disabled={busy}>{busy ? "Saving…" : "Save changes"}</button>
    </form>
  );
}

function ItemForm({ keyName, def, item, onDone, onFlash }) {
  const [form, setForm] = useState(toForm(def.fields, item?.data)), [sort, setSort] = useState(item?.sort ?? ""), [vis, setVis] = useState(item?.visible ?? true);
  const [errs, setErrs] = useState({}), [busy, setBusy] = useState(false);
  async function save(e) {
    e.preventDefault();
    const er = check(def.fields, form); setErrs(er);
    if (Object.keys(er).length) return onFlash({ t: "err", text: "Please fill in the highlighted fields." });
    setBusy(true);
    const body = { ...form, sort, visible: vis };
    const j = item ? await api(`/api/admin/c/${keyName}/${item.id}`, "PUT", body) : await api(`/api/admin/c/${keyName}`, "POST", body);
    setBusy(false);
    if (j.errors) { setErrs(j.errors); return onFlash({ t: "err", text: "Please fix the highlighted fields." }); }
    if (!j.ok) return onFlash({ t: "err", text: j.error || "Could not save." });
    onFlash({ t: "ok", text: "Saved. Your website is updated." }); onDone();
  }
  return (
    <form className="card" onSubmit={save}>
      <h3>{item ? "Edit" : "Add new"} {def.label.toLowerCase()}</h3>
      {def.fields.map((f) => <Field key={f.name} f={f} value={form[f.name]} error={errs[f.name]} onChange={(v) => setForm({ ...form, [f.name]: v })} />)}
      <div className="fld"><label>Order number</label><input className="inp" type="number" value={sort} onChange={(e) => setSort(e.target.value)} placeholder="Leave empty to add at the end" /><small>Lower numbers appear first.</small></div>
      <label className="check"><input type="checkbox" checked={vis} onChange={(e) => setVis(e.target.checked)} /> Show on the website</label>
      <div className="row"><button className="btn primary" disabled={busy}>{busy ? "Saving…" : "Save"}</button><button type="button" className="btn ghost" onClick={onDone}>Cancel</button></div>
    </form>
  );
}

const thumbOf = (def, d) => { for (const f of def.fields) { if (f.type === "image" && d[f.name]) return d[f.name]; if (f.type === "images" && d[f.name]?.[0]) return d[f.name][0]; } return ""; };

function Collection({ keyName, def, title }) {
  const [items, setItems] = useState(null), [q, setQ] = useState(""), [edit, setEdit] = useState(null), [m, setM] = useState(null);
  const load = useCallback(() => api(`/api/admin/c/${keyName}`).then((j) => setItems(j.items || [])), [keyName]);
  useEffect(() => { load(); }, [load]);
  const act = async (id, body, msg) => { const j = await api(`/api/admin/c/${keyName}/${id}`, "PATCH", body); if (j.ok) { if (msg) setM({ t: "ok", text: msg }); load(); } else setM({ t: "err", text: j.error || "Failed" }); };
  const del = async (it) => {
    if (!window.confirm(`Delete “${it.data[def.title] || "this item"}”? This cannot be undone.`)) return;
    const j = await api(`/api/admin/c/${keyName}/${it.id}`, "DELETE");
    setM(j.ok ? { t: "ok", text: "Deleted." } : { t: "err", text: j.error || "Failed" }); load();
  };
  if (edit) return <ItemForm keyName={keyName} def={def} item={edit === "new" ? null : edit} onFlash={setM} onDone={() => { setEdit(null); load(); }} />;
  const shown = (items || []).filter((i) => JSON.stringify(i.data).toLowerCase().includes(q.toLowerCase()));
  const digits = (s) => String(s || "").replace(/\D/g, "");
  return (
    <div>
      <div className="bar"><h2>{title}</h2>{!def.readonly && <button className="btn primary" onClick={() => { setM(null); setEdit("new"); }}>+ Add new</button>}</div>
      <input className="inp" placeholder="Search…" value={q} onChange={(e) => setQ(e.target.value)} />
      <Flash m={m} />
      {!items && <p className="muted">Loading…</p>}
      {items && !shown.length && <p className="muted">{q ? "Nothing matches your search." : "Nothing here yet."}</p>}
      {shown.map((it, i) => {
        const d = it.data, th = thumbOf(def, d);
        return (
          <div className={"item" + (it.visible ? "" : " off") + (def.readonly && !d.read ? " unread" : "")} key={it.id}>
            {th && <img src={th} alt="" className="thumb" />}
            <div className="grow">
              <strong>{d[def.title] || "(untitled)"}</strong>
              {!it.visible && <span className="tag">Hidden</span>}
              {def.readonly && !d.read && <span className="tag new">New</span>}
              {def.readonly ? (
                <div className="msg"><div className="muted">{[d.organisation, d.phone, d.email, d.service].filter(Boolean).join(" · ")}</div><p>{d.message}</p><div className="muted">{d.created && new Date(d.created).toLocaleString()}</div></div>
              ) : def.sub && d[def.sub] ? <div className="muted clip">{d[def.sub]}</div> : null}
              <div className="row acts">
                {def.readonly ? (<>
                  <button className="btn sm" onClick={() => act(it.id, { read: !d.read })}>{d.read ? "Mark unread" : "Mark read"}</button>
                  {digits(d.phone) && <a className="btn sm wa" target="_blank" rel="noopener noreferrer" href={`https://wa.me/${digits(d.phone)}?text=${encodeURIComponent(`Hello ${d.name}, thank you for contacting Future Farms.`)}`} onClick={() => !d.read && act(it.id, { read: true })}>Reply on WhatsApp</a>}
                </>) : (<>
                  <button className="btn sm" onClick={() => act(it.id, { move: "up" })} disabled={i === 0 || !!q} aria-label="Move up">↑</button>
                  <button className="btn sm" onClick={() => act(it.id, { move: "down" })} disabled={i === shown.length - 1 || !!q} aria-label="Move down">↓</button>
                  <button className="btn sm" onClick={() => act(it.id, { visible: !it.visible }, it.visible ? "Hidden from the website." : "Now showing on the website.")}>{it.visible ? "Hide" : "Show"}</button>
                  <button className="btn sm" onClick={() => { setM(null); setEdit(it); }}>Edit</button>
                </>)}
                <button className="btn sm danger" onClick={() => del(it)}>Delete</button>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default function Manager({ menu, singletonDef, collectionDef }) {
  return (
    <div>
      <h1>{menu.label}</h1>
      {menu.singleton && <SingletonForm keyName={menu.singleton} def={singletonDef} />}
      {menu.collection && <div className="sp"><Collection keyName={menu.collection} def={collectionDef} title={menu.collectionTitle || (menu.singleton ? "Items" : "")} /></div>}
    </div>
  );
}
