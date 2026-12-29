"use client";
import { useState } from "react";
import Link from "next/link";
import { SITE } from "../data/site";

const links = [["/", "Home"], ["/#about", "About Us"], ["/#services", "Services"], ["/#projects", "Projects"], ["/#gallery", "Gallery"], ["/#contact", "Contact"]];

export default function Nav() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <div className="topbar"><div className="wrap">
        <span>📞 {SITE.phone}</span><span>✉️ {SITE.email}</span><span>📍 {SITE.location}</span>
      </div></div>
      <header className="nav"><div className="wrap bar">
        <Link href="/" className="logo"><span className="leaf">🍃</span>Future <b>Farms</b></Link>
        <button className="burger" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>☰</button>
        <nav className={open ? "open" : ""} aria-label="Main">
          {links.map(([h, l]) => <Link key={l} href={h} onClick={() => setOpen(false)}>{l}</Link>)}
          <Link href="/#contact" className="btn gold" onClick={() => setOpen(false)}>Request Consultation</Link>
        </nav>
      </div></header>
    </>
  );
}
