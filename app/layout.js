import "./globals.css";
import "./extra.css";
import { q } from "../lib/db.mjs";
import { SINGLES } from "../lib/seed.mjs";
import HeaderFX from "../components/HeaderFX";

export const dynamic = "force-dynamic";

export async function generateMetadata() {
  let s = SINGLES.settings;
  try { const r = await q(`SELECT data FROM singletons WHERE key='settings'`); if (r[0]) s = { ...s, ...r[0].data }; } catch {}
  return {
    title: s.seo_title || s.site_name,
    description: s.seo_description,
    keywords: ["Agriculture Consultancy Malawi", "Agricultural Extension Malawi", "MEAL Consultancy Malawi"],
    openGraph: { title: s.seo_title || s.site_name, description: s.seo_description, type: "website" },
  };
}

export default function RootLayout({ children }) {
  return (<html lang="en"><body>{children}<HeaderFX /></body></html>);
}
