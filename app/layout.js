import './globals.css';import Link from 'next/link';
export const metadata={title:'Future Farms Agriculture Consultancy Firm'};
export default function Layout({children}){return(<html lang="en"><body>
<header><nav><Link className="logo" href="/">🌱 Future Farms<span>AGRICULTURE CONSULTANCY</span></Link><Link href="/">Home</Link><Link href="/who-we-work-with">Who We Work With</Link><Link href="/services">Services</Link><Link href="/our-approach">Our Approach</Link><Link href="/why-choose-us">Why Choose Us</Link><Link href="/our-work">Our Work</Link><Link href="/contact" className="btn">Request Support</Link></nav></header>
{children}
<footer><div className="footer-grid">
<div><div className="footer-brand">🌱 Future Farms Agriculture<br/>Consultancy Firm</div><p>Practical advice. Stronger farms. Better livelihoods.</p></div>
<div><h4>&nbsp;</h4><Link href="/">Home</Link><Link href="/services">Services</Link><Link href="/why-choose-us">Why Choose Us</Link><Link href="/contact">Contact</Link></div>
<div><h4>Who We Work With</h4><Link href="/who-we-work-with">Who We Work With</Link><Link href="/our-approach">Our Approach</Link><Link href="/our-work">Our Work</Link></div>
<div><h4>Contact</h4><p>📍 Area 47, Lilongwe</p><p>📞 +265 999 123 456</p><p>✉️ hello@futurefarms.example</p></div>
</div><div className="footer-bottom">© 2026 Future Farms Agriculture Consultancy Firm. Practical advice. Stronger farms. Better livelihoods.</div></footer>
</body></html>)}
