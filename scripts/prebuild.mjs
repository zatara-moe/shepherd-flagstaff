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

// ---------- GUARD 4: house rules for visitor copy
const copyFiles = [
  ...files.map((f) => path.join(RES, f)),
  ...["needs.ts", "safety.ts", "family.ts"].map((f) => path.join(ROOT, "src/data", f)),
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
const OWN = ["digitallutheranchurch.com", "ilovemoe.com", "mamashepherd.com", "freeconstitution.org", "freescripture.org", "luthersworld.com", "hopeforamericans.net"];
const fam = fs.readFileSync(path.join(ROOT, "src/data/family.ts"), "utf8");
for (const [, host] of fam.matchAll(/https:\/\/(?:www\.)?([a-z0-9.-]+)/g))
  if (!OWN.includes(host)) fail(`src/data/family.ts: links to ${host}, which isn't a Hope for Americans site.`);

// ---------- GUARD 6: an emergency notice can't outlive its emergency by much
const safety = fs.readFileSync(path.join(ROOT, "src/data/safety.ts"), "utf8");
for (const [, until] of safety.matchAll(/until: "(\d{4}-\d{2}-\d{2})"/g)) {
  const days = (new Date(until) - today) / 864e5;
  if (days > 31) fail(`src/data/safety.ts: notice runs to ${until}. Keep emergency notices to 31 days or less.`);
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
const names = Object.fromEntries([...catSrc.matchAll(/\{ id: "([a-z-]+)", group: "[a-z-]+", name: "([^"]+)", sub: "([^"]+)"/g)].map((m) => [m[1], [m[2], m[3]]]));
let out = `# Shepherd Flagstaff

> Free help in Flagstaff, Arizona and Coconino County, built for a phone.
> ${places.length} places for food, shelter, bills, health, legal aid, crisis
> lines, veterans, families, Native American families, disability and more,
> each checked by hand with the month it was last checked. Plus guides for
> flood, wildfire, snow and outages. No account, no ads, no tracking.
> Built by Hope for Americans, a group of free websites made in Flagstaff.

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
- [Free games for kids](${SITE}/kids-corner/): no download, no ads
- [Free things to do](${SITE}/free/)
- [Every place, one list](${SITE}/all/)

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
console.log(`✓ guards passed (${places.length} places, ${needIds.length} needs). llms.txt written.`);
