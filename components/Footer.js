import Link from "next/link";
import { SITE, SERVICES } from "../data/site";

export default function Footer() {
  return (
    <>
      <footer><div className="wrap fgrid">
        <div><div className="logo"><span className="leaf">🍃</span>Future <b>Farms</b></div>
          <p>Expert agricultural consultancy, research, training and agribusiness solutions across Malawi.</p></div>
        <div><h4>Quick Links</h4>
          {[["/#about", "About Us"], ["/#services", "Services"], ["/#projects", "Projects"], ["/#contact", "Contact"]].map(([h, l]) => <Link key={l} href={h}>{l}</Link>)}</div>
        <div><h4>Services</h4>
          {SERVICES.map((s) => <Link key={s.slug} href={`/services/${s.slug}`}>{s.title.split(" and ")[0].replace("Agricultural ", "")}</Link>)}</div>
        <div><h4>Contact</h4><p>{SITE.phone}</p><p>{SITE.email}</p><p>{SITE.location}</p></div>
      </div>
      <div className="wrap copy">&copy; {new Date().getFullYear()} Future Farms Agriculture Consultancy. All rights reserved.</div></footer>
      <a className="wa" href={`https://wa.me/${SITE.whatsapp}`} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp">💬 WhatsApp</a>
    </>
  );
}
