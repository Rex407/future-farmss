import { SITE, SERVICES } from "../data/site";
export default function sitemap() {
  return [SITE.url, ...SERVICES.map((s) => `${SITE.url}/services/${s.slug}`)].map((url) => ({ url, lastModified: new Date() }));
}
