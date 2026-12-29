import Link from "next/link";
import { notFound } from "next/navigation";
import Nav from "../../../components/Nav";
import Footer from "../../../components/Footer";
import { SERVICES } from "../../../data/site";

export function generateStaticParams() { return SERVICES.map((s) => ({ slug: s.slug })); }

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const s = SERVICES.find((x) => x.slug === slug);
  return s ? { title: s.title, description: s.desc } : {};
}

export default async function ServicePage({ params }) {
  const { slug } = await params;
  const s = SERVICES.find((x) => x.slug === slug);
  if (!s) notFound();
  return (
    <>
      <Nav />
      <main>
        <section className="phead" style={{ "--img": `url(/images/service-${s.slug}.jpg)` }}><div className="wrap">
          <Link href="/#services" className="back">← All services</Link>
          <span className="ico big">{s.icon}</span><h1>{s.title}</h1><p className="lead">{s.desc}</p>
        </div></section>
        <section><div className="wrap narrow">
          <h2>What we offer</h2>
          <ul className="checks">{s.items.map((i) => <li key={i}>{i}</li>)}</ul>
          <div className="cta"><Link href="/#contact" className="btn green">Request this service</Link></div>
        </div></section>
      </main>
      <Footer />
    </>
  );
}
