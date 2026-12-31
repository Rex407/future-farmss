// Defines every editable field. The admin forms, API validation and seed all use this file.
const mk = (type) => (name, label, o = {}) => ({ name, label, type, ...o });
const text = mk("text"), area = mk("textarea"), list = mk("list"), image = mk("image"), images = mk("images"),
  num = mk("number"), url = mk("url"), email = mk("email"), icon = mk("icon"), rating = mk("rating");

export const ICON_NAMES = ["Sprout", "Tractor", "Leaf", "TreePine", "BriefcaseBusiness", "ChartColumn", "ClipboardList", "Database", "FolderKanban", "GraduationCap", "Handshake", "Network", "Users", "ShieldCheck", "BadgeCheck", "Check", "Clock", "Mail", "Phone", "MapPin", "MessageCircle"];

const head = (t = true) => [text("kicker", "Small heading above the title"), text("title", "Section title", { required: true }), ...(t ? [area("sub", "Intro text under the title")] : [])];

export const SINGLETONS = {
  settings: { label: "Site Settings", toggle: false, fields: [
    image("logo", "Logo", { help: "Square image works best. Leave empty to use the leaf icon." }),
    text("site_name", "Site name", { required: true }), text("tagline", "Tagline under the name"),
    text("phone", "Phone number", { required: true }),
    text("whatsapp", "WhatsApp number", { required: true, help: "Digits only with country code, e.g. 265999123456" }),
    area("whatsapp_message", "WhatsApp pre-filled message"),
    email("email", "Email", { required: true }), text("address", "Address (short)", { required: true }),
    url("facebook", "Facebook link"), url("twitter", "X / Twitter link"), url("linkedin", "LinkedIn link"), url("instagram", "Instagram link"),
    text("header_cta", "Header button text"), area("footer_text", "Footer text"), text("copyright", "Copyright line (year is added automatically)"),
    text("seo_title", "Browser / Google title"), area("seo_description", "Google description"),
  ] },
  hero: { label: "Hero Section", toggle: true, fields: [
    images("images", "Background / slider images", { help: "Add several to make a slideshow." }),
    text("kicker", "Small line above headline"), text("headline", "Headline (first part)", { required: true }),
    text("highlight", "Headline highlighted words"), area("subtitle", "Subtitle", { required: true }),
    text("btn1_text", "Button 1 text"), text("btn1_link", "Button 1 link", { help: "e.g. #services" }),
    text("btn2_text", "Button 2 text"), text("btn2_link", "Button 2 link", { help: "e.g. #contact" }),
  ] },
  about: { label: "About Section", toggle: true, fields: [
    text("kicker", "Small heading"), text("title", "Title", { required: true }), area("description", "Description", { required: true }),
    text("mission_title", "Mission heading"), area("mission", "Mission"), text("vision_title", "Vision heading"), area("vision", "Vision"),
    text("values_title", "Core values heading"), list("values", "Core values", { help: "One value per line." }),
    text("badge", "Badge text on photos"), images("images", "About images", { help: "First 4 images are used." }),
  ] },
  services_section: { label: "Services heading", toggle: true, fields: head() },
  why_section: { label: "Why Choose Us heading", toggle: true, fields: head(false) },
  clients_section: { label: "Who We Work With heading", toggle: true, fields: [text("title", "Section title", { required: true })] },
  process_section: { label: "Our Process heading", toggle: true, fields: head(false) },
  projects_section: { label: "Projects heading", toggle: true, fields: head() },
  gallery_section: { label: "Gallery heading", toggle: true, fields: head() },
  testimonials_section: { label: "Testimonials heading", toggle: true, fields: head(false) },
  team_section: { label: "Team heading", toggle: true, fields: head() },
  faq_section: { label: "FAQ heading", toggle: true, fields: head() },
  cta: { label: "Call-to-action banner", toggle: true, fields: [
    text("title", "Title", { required: true }), area("text", "Text"), text("button1", "WhatsApp button text"), text("button2", "Second button text"),
  ] },
  contact: { label: "Contact Section", toggle: true, fields: [
    ...head(), text("details_title", "Contact details heading"), text("hours", "Opening hours"),
    text("location_title", "Location heading"), area("location_text", "Location description"),
    list("regions", "Areas we work in", { help: "One per line." }), url("map_link", "Google Maps link"),
  ] },
};

export const COLLECTIONS = {
  stats: { label: "Stat", title: "label", fields: [num("value", "Number", { required: true }), text("suffix", "Suffix (e.g. +)"), text("label", "Label", { required: true })] },
  services: { label: "Service", title: "title", sub: "short", fields: [
    text("title", "Title", { required: true }), area("short", "Short description", { required: true }),
    area("intro", "Full description", { required: true }), list("bullets", "Bullet points", { help: "One per line." }),
    image("img", "Image", { required: true }), icon("icon", "Icon"),
  ] },
  why: { label: "Card", title: "title", sub: "description", fields: [icon("icon", "Icon"), text("title", "Title", { required: true }), area("description", "Description", { required: true })] },
  clients: { label: "Partner type", title: "name", fields: [text("name", "Name", { required: true }), image("logo", "Logo (optional)")] },
  process: { label: "Step", title: "title", sub: "description", fields: [text("title", "Title", { required: true }), area("description", "Description", { required: true })] },
  projects: { label: "Project", title: "title", sub: "description", fields: [
    text("title", "Title", { required: true }), text("category", "Category"), text("location", "Location"), text("date", "Date", { help: "e.g. March 2025" }),
    area("description", "Description"), image("cover", "Cover image"), images("gallery", "Gallery images"),
  ] },
  gallery: { label: "Photo", title: "title", sub: "category", fields: [
    image("img", "Image", { required: true }), text("title", "Title", { required: true }), text("category", "Category", { required: true }), text("location", "Location"),
  ] },
  testimonials: { label: "Testimonial", title: "name", sub: "message", fields: [
    text("name", "Name", { required: true }), text("organisation", "Organisation"), text("position", "Position"),
    area("message", "Message", { required: true }), image("photo", "Photo"), rating("rating", "Star rating"),
  ] },
  team: { label: "Team member", title: "name", sub: "position", fields: [
    text("name", "Name", { required: true }), text("position", "Position", { required: true }), area("bio", "Bio"), image("photo", "Photo"), text("phone", "Phone"), email("email", "Email"),
  ] },
  faq: { label: "Question", title: "question", sub: "answer", fields: [text("question", "Question", { required: true }), area("answer", "Answer", { required: true })] },
  nav: { label: "Menu link", title: "label", sub: "href", fields: [text("label", "Label", { required: true }), text("href", "Link", { required: true, help: "e.g. #about" })] },
  messages: { label: "Message", title: "name", sub: "message", readonly: true, newestFirst: true, fields: [
    text("name", "Name"), text("organisation", "Organisation"), text("phone", "Phone"), email("email", "Email"), text("service", "Service"), area("message", "Message"),
  ] },
};

export const MENU = [
  { slug: "settings", label: "Site Settings", singleton: "settings" },
  { slug: "hero", label: "Hero Section", singleton: "hero", collection: "stats", collectionTitle: "Hero stats" },
  { slug: "about", label: "About Section", singleton: "about" },
  { slug: "services", label: "Services", singleton: "services_section", collection: "services" },
  { slug: "why", label: "Why Choose Us", singleton: "why_section", collection: "why" },
  { slug: "clients", label: "Who We Work With", singleton: "clients_section", collection: "clients" },
  { slug: "process", label: "Our Process", singleton: "process_section", collection: "process" },
  { slug: "projects", label: "Projects", singleton: "projects_section", collection: "projects" },
  { slug: "gallery", label: "Gallery", singleton: "gallery_section", collection: "gallery" },
  { slug: "testimonials", label: "Testimonials", singleton: "testimonials_section", collection: "testimonials" },
  { slug: "team", label: "Team", singleton: "team_section", collection: "team" },
  { slug: "faq", label: "FAQ", singleton: "faq_section", collection: "faq" },
  { slug: "cta", label: "Call-to-action banner", singleton: "cta" },
  { slug: "contact", label: "Contact Section", singleton: "contact" },
  { slug: "navigation", label: "Menu links", collection: "nav" },
  { slug: "messages", label: "Contact Messages", collection: "messages" },
];
