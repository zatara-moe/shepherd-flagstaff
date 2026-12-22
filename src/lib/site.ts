import type { CollectionEntry } from "astro:content";
import type { Lang } from "../i18n";

export const SITE = "https://shepherdflagstaff.com";
export const SITE_NAME = "Shepherd Flagstaff";
// Where corrections go. Public on davidzatara.com.
export const EMAIL = "hello@davidzatara.com";
export const TZ = "America/Phoenix"; // Arizona: no daylight saving time.

export type Place = CollectionEntry<"resources">;

const MONTHS = ["", "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"];

/** "2026-07" -> "July 2026" */
export function verifiedLabel(v: string) {
  const [y, m] = v.split("-");
  return m ? `${MONTHS[Number(m)]} ${y}` : y;
}

/** Last day of the verified month (never later than today), for dateModified. */
export function verifiedDate(v: string) {
  const [y, m] = v.split("-").map(Number);
  return new Date(Math.min(Date.UTC(y, m, 0), Date.now())).toISOString().slice(0, 10);
}

export const placeUrl = (p: Place) => `/place/${p.slug}/`;

/** Escape text, then turn phone numbers like (928) 225-2533 into tap-to-call
 *  links and keep each number on one line. For tips, steps and answers. */
const PAGE_LINKS: [string, string][] = [
  ["For kids and families page", "/kids-corner/"], ["página Para niños y familias", "/es/kids-corner/"],
  ["Free meals by day page", "/free-meals/"], ["página de comidas día por día", "/es/free-meals/"],
  ["Money and bills on this site", "/money/"], ["Dinero y cuentas en este sitio", "/es/money/"],
];
export function linkPhones(text: string) {
  const esc = text.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!);
  // Text that names one of our own pages links to it.
  const linked = PAGE_LINKS.reduce((s, [phrase, to]) => s.replace(phrase, `<a class="tlink" href="${to}">${phrase}</a>`), esc);
  return linked.replace(/(\(\d{3}\) \d{3}-\d{4}|\b\d{3}-\d{3}-\d{4}\b)/g, (m) => {
    const d = m.replace(/\D/g, "");
    return `<a class="tel" href="tel:${d}">${m}</a>`;
  });
}

type TextField = "summary" | "description" | "tag" | "hours" | "expect" | "bring" | "languages";
/** A listing's text in the reader's language. Spanish falls back to English. */
export function pt(p: Place, field: TextField, lang: Lang = "en"): string | undefined {
  if (lang === "es") { const v = (p.data.es as Record<string, string | undefined> | undefined)?.[field]; if (v) return v; }
  return p.data[field] as string | undefined;
}

/** Every need page a place shows on: its main need plus any "also". */
export const needsOf = (p: Place) => [p.data.category, ...p.data.also];

export function placesFor(all: Place[], need: string) {
  return all
    .filter((p) => needsOf(p).includes(need as never))
    .sort((a, b) => {
      // Main-need listings first, in their set order; cross-listed after.
      const am = a.data.category === need ? 0 : 1;
      const bm = b.data.category === need ? 0 : 1;
      return am - bm || a.data.order - b.data.order || a.data.title.localeCompare(b.data.title);
    });
}

/** Opens Apple Maps on iPhone and Google Maps everywhere else. */
export function directionsUrl(address: string) {
  const q = encodeURIComponent(/flagstaff|az\b|arizona/i.test(address) ? address : `${address}, Flagstaff, AZ`);
  return `https://www.google.com/maps/dir/?api=1&destination=${q}`;
}

const DAY_SCHEMA: Record<string, string> = {
  Mo: "Monday", Tu: "Tuesday", We: "Wednesday", Th: "Thursday", Fr: "Friday", Sa: "Saturday", Su: "Sunday",
};

/** schema.org node for one place. The type matches what the place is. */
export function placeSchema(p: Place, lang: Lang = "en") {
  const d = p.data;
  const type =
    d.kind === "government" ? "GovernmentOrganization"
    : d.kind === "clinic" ? "MedicalClinic"
    : d.kind === "school" ? "EducationalOrganization"
    : "NGO";
  const node: Record<string, unknown> = {
    "@type": type,
    "@id": `${SITE}${placeUrl(p)}#place`,
    name: d.title,
    description: pt(p, "description", lang),
    url: d.website ?? `${SITE}${placeUrl(p)}`,
    areaServed: { "@type": "City", name: "Flagstaff, Arizona" },
  };
  if (d.phone && /\d{3}\D*\d{4}/.test(d.phone)) node.telephone = d.phone;
  if (d.address)
    node.address = { "@type": "PostalAddress", streetAddress: d.address.replace(/,?\s*Flagstaff.*$/i, ""),
      addressLocality: "Flagstaff", addressRegion: "AZ", addressCountry: "US" };
  if (d.website) node.sameAs = [d.website];
  const spoken = ["English", "Spanish", "Navajo", "Hopi"].filter((l) => d.languages?.includes(l));
  if (spoken.length) node.knowsLanguage = spoken;
  if (d.open247) {
    node.openingHoursSpecification = [{ "@type": "OpeningHoursSpecification",
      dayOfWeek: Object.values(DAY_SCHEMA), opens: "00:00", closes: "23:59" }];
  } else if (d.open) {
    node.openingHoursSpecification = d.open.map((r) => ({ "@type": "OpeningHoursSpecification",
      dayOfWeek: r.days.map((x) => DAY_SCHEMA[x]), opens: r.opens, closes: r.closes }));
  }
  return node;
}

export function breadcrumb(items: { name: string; path: string }[], lang: Lang = "en") {
  return {
    "@type": "BreadcrumbList",
    itemListElement: [lang === "es" ? { name: "Inicio", path: "/es/" } : { name: "Home", path: "/" }, ...items].map((it, i) => ({
      "@type": "ListItem", position: i + 1, name: it.name, item: `${SITE}${it.path}`,
    })),
  };
}

export function faqSchema(faqs: { q: string; a: string }[]) {
  return {
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
}
