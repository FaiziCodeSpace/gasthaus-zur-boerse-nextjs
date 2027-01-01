import { SITE_URL } from "@/lib/haus";

const seiten = [
  ["/", 1, "weekly"],
  ["/speisekarte", 0.9, "weekly"],
  ["/kontakt", 0.8, "monthly"],
  ["/impressum", 0.3, "yearly"],
  ["/datenschutz", 0.3, "yearly"],
];

export default function sitemap() {
  return seiten.map(([path, priority, changeFrequency]) => ({ url: `${SITE_URL}${path === "/" ? "" : path}`, lastModified: new Date(), changeFrequency, priority }));
}
