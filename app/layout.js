'use client';import './globals.css';import Link from 'next/link';import {useState} from 'react';
const socials=[['Facebook','f','https://facebook.com'],['Instagram','◎','https://instagram.com'],['X','𝕏','https://x.com'],['LinkedIn','in','https://linkedin.com'],['WhatsApp','✆','https://wa.me/265999123456'],['YouTube','▶','https://youtube.com']];
function Socials(){return(<div className="socials">{socials.map(([name,icon,url])=>(<a key={name} href={url} target="_blank" rel="noreferrer" aria-label={name} title={name}>{icon}</a>))}</div>)}
const links=[['Home','/'],['Who We Work With','/who-we-work-with'],['Services','/services'],['Our Approach','/our-approach'],['Why Choose Us','/why-choose-us'],['Our Work','/our-work']];
export default function Layout({children}){const [open,setOpen]=useState(false);return(<html lang="en"><body>
<header><nav>
<Link className="logo" href="/" onClick={()=>setOpen(false)}>🌱 Future Farms<span>AGRICULTURE CONSULTANCY</span></Link>
<div className="desktop-menu">{links.map(([label,href])=>(<Link key={href} href={href}>{label}</Link>))}<Socials/><Link href="/contact" className="btn">Request Support</Link></div>
<button className="hamburger" aria-label="Menu" onClick={()=>setOpen(!open)}>{open?'✕':'☰'}</button>
</nav>
{open&&(<div className="mobile-menu">{links.map(([label,href])=>(<Link key={href} href={href} onClick={()=>setOpen(false)}>{label}</Link>))}<Link href="/contact" className="btn" onClick={()=>setOpen(false)}>Request Support</Link><Socials/></div>)}
</header>
{children}
<footer><div className="footer-grid">
<div><div className="footer-brand">🌱 Future Farms Agriculture<br/>Consultancy Firm</div><p>Practical advice. Stronger farms. Better livelihoods.</p><Socials/></div>
<div><h4>Quick Links</h4><Link href="/">Home</Link><Link href="/services">Services</Link><Link href="/why-choose-us">Why Choose Us</Link><Link href="/contact">Contact</Link></div>
<div><h4>Who We Work With</h4><Link href="/who-we-work-with">Who We Work With</Link><Link href="/our-approach">Our Approach</Link><Link href="/our-work">Our Work</Link></div>
<div><h4>Contact</h4><p>📍 Area 47, Lilongwe</p><p>📞 +265 999 123 456</p><p>✉️ hello@futurefarms.example</p><Socials/></div>
</div><div className="footer-bottom">© 2026 Future Farms Agriculture Consultancy Firm. Practical advice. Stronger farms. Better livelihoods.</div></footer>
</body></html>)}
