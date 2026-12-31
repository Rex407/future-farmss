"use client";
import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { MENU } from "../../lib/schema.mjs";

export default function Shell({ children }) {
  const [open, setOpen] = useState(false), path = usePathname();
  async function out() { await fetch("/api/logout", { method: "POST" }); location.href = "/admin/login"; }
  return (
    <div className="shell">
      <header className="top"><button className="burger" onClick={() => setOpen(!open)} aria-label="Menu">☰</button><b>Future Farms Admin</b><a href="/" target="_blank" rel="noopener noreferrer">View site ↗</a></header>
      <aside className={open ? "side open" : "side"}>
        <Link href="/admin" className={path === "/admin" ? "on" : ""} onClick={() => setOpen(false)}>Dashboard</Link>
        {MENU.map((m) => <Link key={m.slug} href={`/admin/${m.slug}`} className={path === `/admin/${m.slug}` ? "on" : ""} onClick={() => setOpen(false)}>{m.label}</Link>)}
        <button onClick={out}>Log out</button>
      </aside>
      <main className="main">{children}</main>
    </div>
  );
}
