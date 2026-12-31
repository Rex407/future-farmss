"use client";
import { useState } from "react";
import "../admin.css";

export default function Login() {
  const [err, setErr] = useState(""), [busy, setBusy] = useState(false);
  async function go(e) {
    e.preventDefault(); setBusy(true); setErr("");
    const f = new FormData(e.target);
    const r = await fetch("/api/login", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ email: f.get("email"), password: f.get("password") }) });
    const j = await r.json().catch(() => ({}));
    if (r.ok) location.href = "/admin"; else { setErr(j.error || "Login failed."); setBusy(false); }
  }
  return (
    <div className="login">
      <form className="card lcard" onSubmit={go}>
        <div className="lmark" aria-hidden="true">🌱</div>
        <h1>Welcome back</h1>
        <p className="muted">Sign in to manage the Future Farms website.</p>
        <div className="fld"><label>Email</label><input className="inp" name="email" type="email" required autoComplete="username" /></div>
        <div className="fld"><label>Password</label><input className="inp" name="password" type="password" required autoComplete="current-password" /></div>
        {err && <p className="err">{err}</p>}
        <button className="btn primary" disabled={busy}>{busy ? "Signing in…" : "Log in"}</button>
        <a className="lback" href="/">← Back to website</a>
      </form>
    </div>
  );
}
