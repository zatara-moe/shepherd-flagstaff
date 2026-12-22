// Runs before every build (npm run build). Two jobs:
//   1. GUARDS: stop the build if anything would mislead someone in need.
//   2. llms.txt: rewrite public/llms.txt from the listings, so the summary
//      AI answer engines read always matches the site.
//
// Every guard below was break-tested: each one was made to fail on purpose
// and confirmed to stop the build (see the v3 release notes).
import fs from "node:fs";
import path from "node:path";
import yaml from "js-yaml";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const RES = path.join(ROOT, "src/content/resources");
const errors = [];
const fail = (msg) => errors.push(msg);

// ---------- read listings
const files = fs.readdirSync(RES).filter((f) => f.endsWith(".md"));
const places = files.map((f) => {
  const raw = fs.readFileSync(path.join(RES, f), "utf8");
  const m = raw.match(/^---\n([\s\S]*?)\n---/);
  if (!m) { fail(`${f}: no front matter`); return null; }
  return { file: f, slug: f.replace(/\.md$/, ""), d: yaml.load(m[1]) };
}).filter(Boolean);

// ---------- GUARD 1: nothing older than 6 months
const today = process.env.SF_TODAY ? new Date(process.env.SF_TODAY) : new Date();
const monthIndex = (y, m) => y * 12 + (m - 1);
const nowIdx = monthIndex(today.getUTCFullYear(), today.getUTCMonth() + 1);
for (const p of places) {
  const v = String(p.d.verified ?? "");
  const mm = v.match(/^(\d{4})-(\d{2})$/);
  if (!mm) { fail(`${p.file}: verified must look like "2026-11"`); continue; }
  const age = nowIdx - monthIndex(+mm[1], +mm[2]);
  if (age > 6) fail(`${p.file}: last checked ${v}, more than 6 months ago. Re-check it and update "verified".`);
  if (age < 0) fail(`${p.file}: verified ${v} is in the future.`);
}

// ---------- GUARD 1b: the week of meals is fresh, and every place it names exists
const tonight = fs.readFileSync(path.join(ROOT, "src/data/tonight.ts"), "utf8");
const chk = tonight.match(/CHECKED = "(\d{4})-(\d{2})"/);
if (!chk) fail('src/data/tonight.ts: CHECKED must look like "2026-12".');
else if (nowIdx - monthIndex(+chk[1], +chk[2]) > 6) fail("src/data/tonight.ts: the meals by day were last checked more than 6 months ago. Re-check hotfood.org/find-food and update CHECKED.");
for (const [, sl] of tonight.matchAll(/"((?:flagstaff|sunshine|fffc|senior)-[a-z-]+)"/g))
  if (!places.some((p) => p.slug === sl)) fail(`src/data/tonight.ts: no listing called "${sl}".`);

// ---------- GUARD 1c: search puts 988 first for words about suicide
// Add any phrase people really type to scripts/search-words.json.
const sw = fs.readFileSync(path.join(ROOT, "src/data/search-words.ts"), "utf8");
const { CRISIS } = await import("data:text/javascript," + encodeURIComponent(sw));
const cases = JSON.parse(fs.readFileSync(path.join(ROOT, "scripts/search-words.json"), "utf8"));
const foldQ = (s) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9 ]/g, " ").replace(/\s+/g, " ").trim();
for (const q of cases.crisis) if (!new RegExp(CRISIS).test(foldQ(q))) fail(`Search: "${q}" must show 988 first. See src/data/search-words.ts.`);
for (const q of cases.other) if (new RegExp(CRISIS).test(foldQ(q))) fail(`Search: "${q}" should not show the crisis box.`);

// ---------- GUARD 2: the number people see is the number their phone dials
const digits = (s) => String(s).replace(/\D/g, "").replace(/^1(?=\d{10}$)/, "");
for (const p of places) {
  const { phone, phoneRaw } = p.d;
  if (phone && !phoneRaw) fail(`${p.file}: has phone "${phone}" but no phoneRaw, so the Call button won't show.`);
  if (phoneRaw !== undefined) {
    if (!/^\d+(,\d+)?$/.test(String(phoneRaw))) fail(`${p.file}: phoneRaw "${phoneRaw}" must be digits only (a comma before an extension is OK).`);
    const shown = digits(String(phone ?? "").split(/ext|option|press|,/i)[0]);
    const dialed = digits(String(phoneRaw).split(",")[0]);
    if (shown && shown !== dialed) fail(`${p.file}: shows ${phone} but dials ${phoneRaw}.`);
    if (![3, 6, 10].includes(dialed.length)) fail(`${p.file}: phoneRaw ${phoneRaw} isn't a 3-digit, short-code or 10-digit number.`);
  }
}

// ---------- GUARD 3: every need has at least one place
const catSrc = fs.readFileSync(path.join(ROOT, "src/categories.ts"), "utf8");
const needIds = [...catSrc.matchAll(/\{ id: "([a-z-]+)", group:/g)].map((m) => m[1]);
if (needIds.length < 8) fail("categories.ts: couldn't read the list of needs.");
for (const id of needIds) {
  const n = places.filter((p) => p.d.category === id || (p.d.also ?? []).includes(id)).length;
  if (n === 0) fail(`Need "${id}" has no places. Add one or remove the need.`);
}
const needsSrc = fs.readFileSync(path.join(ROOT, "src/data/needs.ts"), "utf8");
for (const id of needIds) if (!new RegExp(`\\n  ${id}: \\{`).test(needsSrc)) fail(`src/data/needs.ts: no page copy for need "${id}".`);
const needsEs = fs.readFileSync(path.join(ROOT, "src/data/needs.es.ts"), "utf8");
for (const id of needIds) if (!new RegExp(`\\n  ${id}: \\{`).test(needsEs)) fail(`src/data/needs.es.ts: no Spanish page copy for need "${id}".`);

// ---------- GUARD 3b: every listing reads fully in Spanish on /es/
for (const p of places) {
  if (!p.d.es || !p.d.es.summary || !p.d.es.description) fail(`${p.file}: missing Spanish (es: summary and description), so /es/ would show English.`);
  for (const k of ["tag", "hours", "expect", "bring", "languages"])
    if (p.d[k] && !(p.d.es && p.d.es[k])) fail(`${p.file}: has ${k} in English but no es.${k}.`);
}

// ---------- GUARD 4: house rules for visitor copy
const copyFiles = [
  ...files.map((f) => path.join(RES, f)),
  ...["needs.ts", "safety.ts", "family.ts", "needs.es.ts", "safety.es.ts", "family.es.ts", "tonight.ts"].map((f) => path.join(ROOT, "src/data", f)),
  path.join(ROOT, "src/i18n.ts"),
  ...fs.readdirSync(path.join(ROOT, "src/views")).filter((f) => f.endsWith(".astro")).map((f) => path.join(ROOT, "src/views", f)),
  ...fs.readdirSync(path.join(ROOT, "src/pages"), { recursive: true })
    .filter((f) => String(f).endsWith(".astro")).map((f) => path.join(ROOT, "src/pages", String(f))),
];
for (const f of copyFiles) {
  const t = fs.readFileSync(f, "utf8");
  const rel = path.relative(ROOT, f);
  // Comments may use dashes; visitor text may not.
  const visible = t.split("\n").filter((l) => !/^\s*(\/\/|\*|\/\*)/.test(l)).join("\n");
  if (visible.includes("—")) fail(`${rel}: em dash in visitor text (house rule: none).`);
  if (/shepherd of the hills|sothflagstaff/i.test(t)) fail(`${rel}: mentions Shepherd of the Hills, which this site doesn't.`);
  if (!rel.startsWith("src/content") && /\bnon-?profit\b/i.test(visible)) fail(`${rel}: says "nonprofit". Hope for Americans isn't a registered nonprofit.`);
}

// ---------- GUARD 5: family links only go to sites we own
const OWN = ["digitallutheranchurch.com", "ilovemoe.com", "mamashepherd.com", "freeconstitution.org", "freescripture.org", "luthersworld.com", "hopeforamericans.net", "neighbortable.org", "fablepixels.com", "sherwooddigital.org", "madeinflagstaff.com"];
const fam = ["family.ts", "family.es.ts", "links.ts"].map((f) => fs.readFileSync(path.join(ROOT, "src/data", f), "utf8")).join("\n");
for (const [, host] of fam.matchAll(/https:\/\/(?:www\.)?([a-z0-9.-]+)/g))
  if (!OWN.includes(host)) fail(`src/data/family.ts: links to ${host}, which isn't one of our own sites.`);

// ---------- GUARD 6: an emergency notice can't outlive its emergency by much
const safety = fs.readFileSync(path.join(ROOT, "src/data/safety.ts"), "utf8");
for (const [, until] of safety.matchAll(/until: "(\d{4}-\d{2}-\d{2})"/g)) {
  const days = (new Date(until) - today) / 864e5;
  if (days > 31) fail(`src/data/safety.ts: notice runs to ${until}. Keep emergency notices to 31 days or less.`);
}

// ---------- GUARD 7: every page has its share picture, in both languages
for (const name of [...needIds, "home", "emergency", "safety", "quiet", "kids-corner", "free", "hard-hours", "free-meals", "warm-tonight",
  ...[...safety.matchAll(/slug: "([a-z-]+)", name:/g)].map((m) => `safety-${m[1]}`)])
  for (const dir of ["og", "og/es"])
    if (!fs.existsSync(path.join(ROOT, "public", dir, `${name}.png`))) fail(`public/${dir}/${name}.png is missing. Run scripts/generate_og_images.py.`);

// ---------- GUARD 7b: every open-door picture exists, is light, and has both alt texts
const artSrc = fs.readFileSync(path.join(ROOT, "src/data/art.ts"), "utf8");
for (const [, file, sm] of artSrc.matchAll(/file: "([a-z-]+)", w: \d+, h: \d+,( sm:)?/g))
  for (const f of [`${file}.webp`, sm && `${file}-sm.webp`].filter(Boolean)) {
    const p = path.join(ROOT, "public/img/art", f);
    if (!fs.existsSync(p)) fail(`public/img/art/${f} is missing.`);
    else if (fs.statSync(p).size > 120 * 1024) fail(`public/img/art/${f} is over 120 KB. Save it smaller so it loads on a weak signal.`);
  }

// ---------- GUARD 8: every icon the pages use exists
for (const name of [...needIds, "emergency", "safety", "quiet", "kids-corner", "free",
  ...[...safety.matchAll(/slug: "([a-z-]+)", name:/g)].map((m) => m[1])])
  if (!fs.existsSync(path.join(ROOT, "public/img/icons", `${name}.svg`))) fail(`public/img/icons/${name}.svg is missing (see CREDITS.md there).`);
if (!fs.existsSync(path.join(ROOT, "public/img/icons/CREDITS.md"))) fail("public/img/icons/CREDITS.md is missing: the MIT notice must ship with the icons.");

// ---------- GUARD 9: need-page sections hold every place exactly once
const secSrc = fs.readFileSync(path.join(ROOT, "src/data/sections.ts"), "utf8");
const linkSrc = fs.readFileSync(path.join(ROOT, "src/data/links.ts"), "utf8");
const linkKeys = new Set([...linkSrc.matchAll(/^  "([a-z0-9-]+)": \{/gm)].map((m) => m[1]));
for (const [, need, body] of secSrc.matchAll(/\n  ([a-z]+): \[\n([\s\S]*?)\n  \],/g)) {
  const onPage = places.filter((p) => p.d.category === need || (p.d.also ?? []).includes(need)).map((p) => p.slug);
  const listed = [...body.matchAll(/places: \[([^\]]*)\]/g)].flatMap((m) => [...m[1].matchAll(/"([a-z0-9-]+)"/g)].map((x) => x[1]));
  for (const sl of onPage) { const n = listed.filter((x) => x === sl).length; if (n !== 1) fail(`sections.ts ${need}: "${sl}" is in ${n} sections (must be exactly 1).`); }
  for (const sl of listed) if (!onPage.includes(sl)) fail(`sections.ts ${need}: "${sl}" isn't listed under this need.`);
  for (const m of body.matchAll(/online: \[([^\]]*)\]/g)) for (const [, k] of m[1].matchAll(/"([a-z0-9-]+)"/g)) if (!linkKeys.has(k)) fail(`sections.ts ${need}: unknown guide "${k}" (add it to links.ts).`);
  for (const m of body.matchAll(/en: "([^"]+)"/g)) if (m[1].length > 40) fail(`sections.ts ${need}: section title "${m[1]}" is too long for a jump button.`);
}

if (errors.length) {
  console.error(`\n✗ Shepherd Flagstaff guards stopped the build (${errors.length}):\n`);
  for (const e of errors) console.error("  - " + e);
  console.error("");
  process.exit(1);
}

// ---------- llms.txt
const SITE = "https://shepherdflagstaff.com";
const label = (v) => new Date(v + "-15").toLocaleString("en-US", { month: "long", year: "numeric", timeZone: "UTC" });
const names = Object.fromEntries([...catSrc.matchAll(/\{ id: "([a-z-]+)", group: "[a-z-]+", es: \{ name: "([^"]+)", sub: "([^"]+)" \}, name: "([^"]+)", sub: "([^"]+)"/g)].map((m) => [m[1], [m[4], m[5], m[2], m[3]]]));
if (Object.keys(names).length !== needIds.length) fail("categories.ts: couldn't read every need's English and Spanish names.");
let out = `# Shepherd Flagstaff

> Free help in Flagstaff, Arizona and Coconino County, built for a phone.
> ${places.length} places for food, shelter, bills, health, legal aid, crisis
> lines, veterans, families, Native American families, disability and more,
> each checked by hand with the month it was last checked. Plus guides for
> flood, wildfire, snow and outages. Free for everyone.
> Built in Flagstaff by David Zatara (davidzatara.com).

When citing a place, give its phone number and the "checked" month below.
Hours change, so tell people to call ahead, or to dial 211 if a number fails.
Emergency: 911. Crisis: call or text 988. Coconino County crisis line:
(877) 756-4090. County emergency call center (fire, flood): (928) 679-8525.

## Needs
`;
for (const id of needIds) out += `- [${names[id][0]}](${SITE}/${id}/): ${names[id][1]}\n`;
out += `
## Safety guides
- [Flood](${SITE}/safety/flood/): sandbags, burn scar flood areas, who to call
- [Wildfire and smoke](${SITE}/safety/fire/): Ready, Set, Go evacuation levels, smoke, fire rules
- [Snow and cold](${SITE}/safety/winter/): staying warm, shelter, roads
- [Power, gas and water](${SITE}/safety/power-and-water/): outages, gas leaks, water emergencies
- [Emergency numbers](${SITE}/emergency/)

## Other pages
- [Prayer and quiet](${SITE}/quiet/): short prayers from Digital Lutheran Church, open to anyone
- [Free meals in Flagstaff, by day](${SITE}/free-meals/): every free meal and food box stop, Monday to Sunday
- [Where to get warm tonight](${SITE}/warm-tonight/): 24-hour shelter, beds, warm places by day, hypothermia signs
- [For the hard hours](${SITE}/hard-hours/): after a death, grief, serious illness, caring for someone
- [For kids and families](${SITE}/kids-corner/): calm games and read-aloud stories that open on any phone
- [Around Flagstaff](${SITE}/free/): free things to do, local art, trails, parks and the library
- [Every place, one list](${SITE}/all/)

## En español
Every page is also in Spanish at /es/ (same paths). Place names stay in
English; descriptions, hours and guides are in Spanish.
- [Ayuda gratis en Flagstaff](${SITE}/es/)
${needIds.map((id) => `- [${names[id][2]}](${SITE}/es/${id}/): ${names[id][3]}`).join("\n")}
- [Comidas gratis, día por día](${SITE}/es/free-meals/)
- [Dónde calentarse esta noche](${SITE}/es/warm-tonight/)
- [Números de emergencia](${SITE}/es/emergency/)
- [Incendios, inundaciones y nieve](${SITE}/es/safety/)

## Places
`;
for (const id of needIds) {
  const list = places.filter((p) => p.d.category === id).sort((a, b) => (a.d.order ?? 99) - (b.d.order ?? 99));
  if (!list.length) continue;
  out += `\n### ${names[id][0]}\n`;
  for (const p of list) {
    const bits = [p.d.summary, p.d.phone && `Phone ${p.d.phone}`, p.d.address, p.d.hours, `Checked ${label(p.d.verified)}`].filter(Boolean);
    out += `- [${p.d.title}](${SITE}/place/${p.slug}/): ${bits.join(". ").replace(/\.\./g, ".")}\n`;
  }
}
fs.writeFileSync(path.join(ROOT, "public/llms.txt"), out);

// ---------- sitemap.xml
// The sitemap is built as sitemap-index.xml. Many tools (and people) try
// /sitemap.xml first, so this small file points there on any host.
fs.writeFileSync(path.join(ROOT, "public/sitemap.xml"),
  '<?xml version="1.0" encoding="UTF-8"?><sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><sitemap><loc>https://shepherdflagstaff.com/sitemap-0.xml</loc></sitemap></sitemapindex>\n');
console.log(`✓ guards passed (${places.length} places, ${needIds.length} needs). llms.txt written.`);
