import { q } from "./db.mjs";
import { SINGLES } from "./seed.mjs";

// Turns database rows into the exact data the website needs.
export function buildSite(rows, singles) {
  const S = (k) => ({ ...(SINGLES[k] || {}), ...(singles[k] || {}) });
  const by = (t) => rows.filter((r) => r.type === t && r.visible).sort((a, b) => a.sort - b.sort || a.id - b.id).map((r) => ({ id: r.id, ...r.data }));
  const st = S("settings");
  const digits = String(st.whatsapp || "").replace(/\D/g, "");
  const on = (k, n = 1) => S(k).visible !== false && n > 0;
  const gallery = by("gallery").map((g) => ({ id: g.id, img: g.img, title: g.title, category: g.category || "Other", place: g.location || "", alt: g.title, pos: "center" }));
  const D = {
    settings: st,
    waLink: `https://wa.me/${digits}${st.whatsapp_message ? `?text=${encodeURIComponent(st.whatsapp_message)}` : ""}`,
    social: [["facebook", "Facebook"], ["twitter", "X (Twitter)"], ["linkedin", "LinkedIn"], ["instagram", "Instagram"]]
      .filter(([k]) => st[k]).map(([k, n]) => ({ label: `${st.site_name} on ${n}`, href: st[k], icon: n.startsWith("X") ? "Twitter" : n })),
    nav: by("nav"),
    hero: { ...S("hero"), images: S("hero").images || [] },
    stats: by("stats").map((s) => ({ ...s, value: Number(s.value) || 0, suffix: s.suffix || "" })),
    about: S("about"),
    services: by("services").map((s) => ({ ...s, imgAlt: s.title, pos: "center", bullets: s.bullets || [] })),
    why: by("why"), clients: by("clients"), process: by("process"),
    gallery, categories: ["All", ...new Set(gallery.map((g) => g.category))],
    projects: by("projects"), team: by("team"), faq: by("faq"),
    testimonials: by("testimonials").map((t) => ({ ...t, quote: t.message, role: t.position, place: t.organisation, rating: t.rating || 5 })),
    contact: { ...S("contact"), regions: S("contact").regions || [] }, cta: S("cta"),
    sec: Object.fromEntries(["services", "why", "clients", "process", "projects", "gallery", "testimonials", "team", "faq"].map((k) => [k, S(k + "_section")])),
  };
  D.show = {
    hero: on("hero"), about: on("about"), services: on("services_section", D.services.length), why: on("why_section", D.why.length),
    clients: on("clients_section", D.clients.length), process: on("process_section", D.process.length),
    projects: on("projects_section", D.projects.length), gallery: on("gallery_section", gallery.length),
    testimonials: on("testimonials_section", D.testimonials.length), team: on("team_section", D.team.length),
    faq: on("faq_section", D.faq.length), cta: on("cta"), contact: on("contact"),
  };
  return D;
}

export async function getSite() {
  const [rows, s] = await Promise.all([
    q(`SELECT id, type, sort, visible, data FROM items WHERE type <> 'messages'`),
    q(`SELECT key, data FROM singletons WHERE key <> '_seeded'`),
  ]);
  return buildSite(rows, Object.fromEntries(s.map((r) => [r.key, r.data])));
}
