'use client';import './globals.css';import Link from 'next/link';import {useState} from 'react';
const socials=[['Facebook','f','https://facebook.com'],['Instagram','◎','https://instagram.com'],['X','𝕏','https://x.com'],['LinkedIn','in','https://linkedin.com'],['WhatsApp','✆','https://wa.me/265999123456'],['YouTube','▶','https://youtube.com']];
function Socials(){return(<div className="socials">{socials.map(([n,i,u])=>(<a key={n} href={u} target="_blank" rel="noreferrer" aria-label={n} title={n}>{i}</a>))}</div>)}
const links=[['Home','/'],['About Us','/who-we-work-with'],['Services','/services'],['Projects','/our-work'],['Gallery','/our-work'],['Contact','/contact']];
export default function Layout({children}){const [open,setOpen]=useState(false);return(<html lang="en"><head><title>Future Farms | Agriculture Consultancy Malawi</title><meta name="description" content="Agriculture Consultancy Malawi, Agricultural Extension Malawi, MEAL Consultancy Malawi. Expert consultancy, research, training and agribusiness solutions."/></head><body>
<div className="topbar"><span>📞 +265 999 123 456</span><span>✉️ hello@futurefarms.example</span><span>📍 Lilongwe, Malawi</span></div>
<header><nav><Link className="logo" href="/" onClick={()=>setOpen(false)}>🌿 Future Farms<span>AGRICULTURE CONSULTANCY</span></Link>
<div className="desktop-menu">{links.map(([l,h])=>(<Link key={l} href={h}>{l}</Link>))}<Socials/><Link href="/contact" className="btn">Request Consultation</Link></div>
<button className="hamburger" aria-label="Menu" onClick={()=>setOpen(!open)}>{open?'✕':'☰'}</button></nav>
{open&&(<div className="mobile-menu">{links.map(([l,h])=>(<Link key={l} href={h} onClick={()=>setOpen(false)}>{l}</Link>))}<Link href="/contact" className="btn" onClick={()=>setOpen(false)}>Request Consultation</Link><Socials/></div>)}
</header>{children}
<a className="whatsapp-float" href="https://wa.me/265999123456" target="_blank" rel="noreferrer" aria-label="WhatsApp">✆</a>
<footer><div className="footer-grid">
<div><div className="footer-brand">🌿 Future Farms Agriculture<br/>Consultancy Firm</div><p>Practical advice. Stronger farms. Better livelihoods.</p><Socials/></div>
<div><h4>Quick Links</h4><Link href="/">Home</Link><Link href="/who-we-work-with">About Us</Link><Link href="/services">Services</Link><Link href="/our-work">Projects & Gallery</Link><Link href="/contact">Contact</Link></div>
<div><h4>Our Services</h4><Link href="/services">Extension & Advisory</Link><Link href="/services">Research & Surveys</Link><Link href="/services">Cooperative Development</Link><Link href="/services">Training & Capacity Building</Link><Link href="/services">MEAL</Link></div>
<div><h4>Contact</h4><p>📍 Area 47, Lilongwe, Malawi</p><p>📞 +265 999 123 456</p><p>✉️ hello@futurefarms.example</p></div>
</div><div className="footer-bottom">© 2026 Future Farms Agriculture Consultancy Firm. Growing Malawi's Agriculture Future.</div></footer>
</body></html>)}
