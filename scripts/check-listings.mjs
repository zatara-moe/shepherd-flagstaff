// The weekly listing check. Runs on GitHub (see .github/workflows/listing-check.yml).
//
// It opens the web page behind each listing and asks three questions:
//   1. Does the page still open?
//   2. Is the phone number we show still on it?
//   3. Are the hours we show still on it, and has its hours text changed?
// It never edits a listing or its "verified" month. It writes what it found to
// checks/report.md and keeps one GitHub issue open while something needs a look.
//
// Every page is compared with how it looked when a person last agreed with it
// (checks/state.json). Agreeing is either editing the listing file, or closing
// the GitHub issue, which means "I looked at all of these".
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { fileURLToPath } from "node:url";
import yaml from "js-yaml";

const UA = "ShepherdFlagstaffListingCheck/1.0 (+https://shepherdflagstaff.com/about/)";
const DUE_MONTHS = 5; // the build refuses listings older than 6 months
const DOWN_RUNS = 2;  // a page must fail this many weeks running before we say so
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const hash = (s) => crypto.createHash("sha256").update(s).digest("hex").slice(0, 16);

// ---------- reading a page

const ENT = { amp: "&", nbsp: " ", ndash: "-", mdash: "-", lt: "<", gt: ">", quot: '"', rsquo: "'", lsquo: "'" };
/** HTML to plain lines, one per block element. */
export function toLines(html) {
  return html
    .replace(/<!--[\s\S]*?-->/g, " ").replace(/<(script|style|noscript|svg|template)\b[\s\S]*?<\/\1>/gi, " ")
    .replace(/<\/?(p|div|li|ul|ol|tr|td|th|table|h[1-6]|br|section|article|header|footer|dt|dd|option)\b[^>]*>/gi, "\n")
    .replace(/<[^>]+>/g, " ")
    .replace(/&#(x?)([0-9a-f]+);/gi, (_, x, n) => { try { return String.fromCodePoint(parseInt(n, x ? 16 : 10)); } catch { return " "; } })
    .replace(/&([a-z]+);/gi, (m, n) => ENT[n.toLowerCase()] ?? " ")
    .replace(/[\u2010-\u2015]/g, "-").replace(/[\u00a0\u2000-\u200b\u202f]/g, " ")
    .split("\n").map((l) => l.replace(/\s+/g, " ").trim()).filter(Boolean);
}

/** Every 10-digit phone number on the page, digits only. */
export function phonesIn(text) {
  return new Set([...text.matchAll(/(?<!\d)(?:\+?1[\s.-]*)?\(?(\d{3})\)?[\s./-]*(\d{3})[\s.-]*(\d{4})(?!\d)/g)].map((m) => m[1] + m[2] + m[3]));
}

/** Clock times as minutes after midnight: "4-5:30 pm" gives 16:00 and 17:30. */
export function timesIn(text) {
  const out = new Set();
  const t = text.toLowerCase().replace(/\bnoon\b|\bmediod[ií]a\b/g, "12 pm").replace(/\bmidnight\b/g, "12 am")
    .replace(/([ap])\.\s?m\.?/g, "$1m").replace(/[\u2010-\u2015]/g, "-");
  const min = (h, m, ap) => ((+h % 12) + (ap === "p" ? 12 : 0)) * 60 + +(m || 0);
  for (const m of t.matchAll(/(?<![\d:])(?:(\d{1,2})(?::(\d{2}))?\s*(?:-|to|until)\s*)?(\d{1,2})(?::(\d{2}))?\s*([ap])m?\b/g)) {
    if (+m[3] > 12 || +m[3] === 0) continue;
    const end = min(m[3], m[4], m[5]); out.add(end);
    if (m[1] && +m[1] <= 12) { const same = min(m[1], m[2], m[5]); out.add(same <= end ? same : (same + 720) % 1440); }
  }
  return out;
}

const DATED = /\b(jan(uary)?|feb(ruary)?|mar(ch)?|apr(il)?|may|june?|july?|aug(ust)?|sept?(ember)?|oct(ober)?|nov(ember)?|dec(ember)?)\.? \d|\b20\d\d\b|\d\/\d/i;
/** Lines that state regular hours. Lines with a date are events or news, which change all the time. */
export function hoursLines(lines) {
  return [...new Set(lines.filter((l) => l.length < 240 && !DATED.test(l) && timesIn(l).size).map((l) => l.toLowerCase()))].sort();
}

async function get(url) {
  for (let i = 0; ; i++) {
    try {
      const r = await fetch(url, { redirect: "follow", signal: AbortSignal.timeout(25000), headers: { "user-agent": UA, accept: "text/html,*/*;q=0.8", "accept-language": "en-US,en" } });
      if (r.ok) {
        if (!/html|text\/plain/.test(r.headers.get("content-type") ?? "")) return { unreadable: "not a web page" };
        const html = await r.text(), lines = toLines(html);
        // A few words means the page is drawn by script, or is a "checking your browser" screen.
        if (lines.join(" ").length < 400) return { unreadable: "the page has almost no text for a script to read" };
        const tel = [...html.matchAll(/tel:([^"'>\s]+)/gi)].map((m) => decodeURIComponent(m[1].replace(/%(?![0-9a-f]{2})/gi, ""))).join("\n");
        return { lines, text: lines.join("\n"), phones: phonesIn(lines.join("\n") + "\n" + tel) };
      }
      if (r.status === 404 || r.status === 410) return { gone: r.status };
      if (i || r.status < 500) return { unreadable: `the site answered ${r.status}` };
    } catch (e) {
      if (i) return { unreadable: e.name === "TimeoutError" ? "the site took too long" : `no connection (${e.cause?.code ?? e.message})` };
    }
    await wait(3000);
  }
}

// ---------- comparing it with the listing

const clock = (m) => `${Math.floor(m / 60) % 12 || 12}${m % 60 ? ":" + String(m % 60).padStart(2, "0") : ""} ${m < 720 ? "am" : "pm"}`;
const nice = (d) => `(${d.slice(0, 3)}) ${d.slice(3, 6)}-${d.slice(6)}`;

/** What the page confirms right now. Only facts the page can confirm are ever watched. */
export function look(item, page) {
  const seen = { lines: hoursLines(page.lines) };
  if (item.phone) seen.phone = page.phones.has(item.phone);
  if (item.times.length) { const on = timesIn(page.text); seen.missingTimes = item.times.filter((t) => !on.has(t)); }
  if (item.expect.length) seen.missingText = item.expect.filter((x) => !page.text.toLowerCase().includes(x.toLowerCase()));
  return seen;
}

/** Things that were true when a person last agreed, and aren't now. */
export function changes(base, now, page) {
  const out = [];
  if (base.phone && now.phone === false) {
    const others = [...page.phones].filter((p) => /^(928|8(00|33|44|55|66|77|88))/.test(p)).slice(0, 4).map(nice);
    out.push(`Our phone number is no longer on their page.${others.length ? ` Numbers there now: ${others.join(", ")}.` : ""}`);
  }
  const lost = (now.missingTimes ?? []).filter((t) => !(base.missingTimes ?? []).includes(t));
  if (lost.length) out.push(`These times from our hours are no longer on their page: ${lost.map(clock).join(", ")}.`);
  const text = (now.missingText ?? []).filter((t) => !(base.missingText ?? []).includes(t));
  if (text.length) out.push(`No longer on their page: ${text.join(", ")}.`);
  return out;
}

const clip = (l) => (l.length > 110 ? l.slice(0, 107) + "..." : l);
export function lineChange(a, b) {
  const gone = a.filter((l) => !b.includes(l)), added = b.filter((l) => !a.includes(l));
  if (!gone.length && !added.length) return "";
  const show = (list) => list.slice(0, 3).map((l) => `"${clip(l)}"`).join("; ") + (list.length > 3 ? ` and ${list.length - 3} more` : "");
  return `The hours wording on their page changed.${gone.length ? ` Gone: ${show(gone)}.` : ""}${added.length ? ` New: ${show(added)}.` : ""}`;
}

// ---------- the listings

export function loadItems(root) {
  const dir = path.join(root, "src/content/resources");
  const conf = JSON.parse(fs.readFileSync(path.join(root, "checks/pages.json"), "utf8"));
  const items = fs.readdirSync(dir).filter((f) => f.endsWith(".md")).sort().map((f) => {
    const raw = fs.readFileSync(path.join(dir, f), "utf8"), d = yaml.load(raw.match(/^---\n([\s\S]*?)\n---/)[1]);
    const slug = f.replace(/\.md$/, ""), phone = String(d.phoneRaw ?? "").split(",")[0].replace(/^1(?=\d{10}$)/, "");
    return { slug, title: d.title, url: conf.pages[slug] ?? d.website, phone: phone.length === 10 ? phone : "", show: d.phone, hours: d.hours,
      times: [...timesIn(d.hours ?? "")], expect: [], verified: String(d.verified), id: hash(raw + (conf.pages[slug] ?? "")) };
  });
  for (const [slug, x] of Object.entries(conf.extra)) items.push({ slug, title: x.title, url: x.url, phone: "", times: [], expect: x.expect, id: hash(JSON.stringify(x)) });
  return items;
}

/** One pass. Returns the new state and what needs a person. */
export async function check(items, old, { today, accepted = false, pause = 4000 }) {
  const pages = {}, state = { places: {} }, flags = [], unread = [], partial = [], confirmed = [];
  // One site at a time each, six sites at once.
  const hosts = {};
  for (const u of new Set(items.map((i) => i.url).filter(Boolean))) (hosts[new URL(u).host] ??= []).push(u);
  const queue = Object.values(hosts);
  const work = (fn) => Promise.all(Array.from({ length: 6 }, async () => { for (let l; (l = queue.pop()); ) for (const u of l) await fn(u); }));
  await work(async (u) => { pages[u] = await get(u); });

  const judge = (it) => {
    const was = old.places?.[it.slug], page = pages[it.url];
    const base = was && was.id === it.id && !accepted ? was.base : null;
    const now = page.lines ? look(it, page) : null;
    return { was, base, page, now, found: base && now ? changes(base, now, page) : [] };
  };
  // Anything that looks wrong is opened a second time before we say so.
  const again = new Set(items.filter((i) => i.url).filter((i) => { const j = judge(i); return j.found.length || j.page.gone; }).map((i) => i.url));
  if (again.size) { await wait(pause); for (const u of again) pages[u] = await get(u); }

  for (const it of items) {
    if (!it.url) { partial.push([it, "it has no web page"]); state.places[it.slug] = { id: it.id }; continue; }
    const { was, base, page, now, found } = judge(it);
    const rec = { id: it.id, base: base ?? now ?? undefined };
    if (page.gone) found.push(`Their page is gone (error ${page.gone}). Find the new address.`);
    else if (!now) {
      rec.down = (was?.down ?? 0) + 1;
      // A site that worked before and has now failed for weeks is news. One that never let us in is not.
      if (rec.base && rec.down >= DOWN_RUNS) found.push(`We could read their page before, but not for ${rec.down} weeks: ${page.unreadable}.`);
      else unread.push([it, page.unreadable]);
    } else {
      if (base) {
        const h = hash(now.lines.join("\n"));
        const diff = lineChange(base.lines ?? [], now.lines);
        // Wording has to hold for two weeks, so a rotating banner isn't reported.
        if (diff && was.next === h && !found.length) found.push(diff);
        if (diff) rec.next = h;
      }
      const no = [];
      if (it.phone && !now.phone) no.push("phone number");
      if (now.missingTimes?.length) no.push(`hours (${now.missingTimes.map(clock).join(", ")} not found)`);
      if (it.hours && !it.times.length) no.push("hours");
      if (no.length) partial.push([it, `their page doesn't show our ${no.join(" or ")}`]);
      else if (!found.length) confirmed.push(it);
    }
    if (found.length) flags.push({ it, found, isNew: hash(found.join()) !== was?.flag });
    if (found.length) rec.flag = hash(found.join());
    state.places[it.slug] = rec;
  }
  const mon = (v) => { const [y, m] = v.split("-"); return +y * 12 + +m; };
  const due = items.filter((i) => i.verified && mon(today.slice(0, 7)) - mon(i.verified) >= DUE_MONTHS);
  state.due = due.length > 0;
  return { state, flags, unread, partial, confirmed, due, newDue: due.length > 0 && !old.due };
}

// ---------- the report

export function report({ flags, unread, partial, confirmed, due }, { today, total }) {
  const link = (i) => (i.verified ? `[${i.title}](https://shepherdflagstaff.com/place/${i.slug}/)` : i.title);
  const src = (i) => (i.url ? ` ([their page](${i.url}))` : "");
  const o = [`# Listing check, ${today}`, "", `${flags.length} need a look. ${confirmed.length} of ${total} confirmed by their own page. ${unread.length + partial.length} can only be fully checked by phone.`, ""];
  if (flags.length) {
    o.push("## Needs a look", "");
    for (const { it, found } of flags) { o.push(`- **${link(it)}**${src(it)}`); if (it.show) o.push(`  - We show: ${it.show}${it.hours ? `. ${it.hours}` : ""}`); for (const f of found) o.push(`  - ${f}`); }
    o.push("", "Fix the listing file if we're wrong. If everything here is fine as it is, close the GitHub issue, and next week's check will treat these pages as correct.", "");
  }
  if (due.length) {
    o.push("## Due for a check by a person", "", `These were last checked ${DUE_MONTHS} months ago or more. At 6 months the site still works, but it can't publish updates until "verified" is renewed.`, "");
    for (const i of due) o.push(`- ${link(i)}: ${i.show ?? i.url}. Last checked ${i.verified}.${i.hours ? ` Ask: are these hours right? ${i.hours}` : ""}`);
    o.push("");
  }
  const list = (h, rows) => { if (rows.length) { o.push("<details>", `<summary>${h} (${rows.length})</summary>`, ""); for (const [i, why] of rows) o.push(`- ${link(i)}${src(i)}: ${why}.${i.show ? ` Call ${i.show}.` : ""}`); o.push("", "</details>", ""); } };
  list("Check by phone: the script can't open their page", unread);
  list("Check by phone: their page doesn't show everything we list", partial);
  return o.join("\n");
}

// ---------- the GitHub issue: one, reused, assigned to the owner so it emails them

const TITLE = "Listings that need a look";
async function gh(method, p, body) {
  const r = await fetch(`${process.env.GITHUB_API_URL ?? "https://api.github.com"}/repos/${process.env.GITHUB_REPOSITORY}${p}`, { method, body: body && JSON.stringify(body),
    headers: { authorization: `Bearer ${process.env.GITHUB_TOKEN}`, accept: "application/vnd.github+json", "user-agent": UA } });
  if (!r.ok) throw new Error(`GitHub ${method} ${p}: ${r.status} ${await r.text()}`);
  return r.json();
}

async function main() {
  const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
  const file = path.join(root, "checks/state.json");
  const old = fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, "utf8")) : {};
  const useIssue = process.env.OPEN_ISSUE === "true";
  let issue = useIssue && old.issue ? await gh("GET", `/issues/${old.issue}`) : null;
  const accepted = issue?.state === "closed" && old.open === true;
  const items = loadItems(root), today = new Intl.DateTimeFormat("en-CA", { timeZone: "America/Phoenix" }).format(new Date());
  const res = await check(items, old, { today, accepted });
  // If almost nothing opened, the trouble is ours, not theirs. Keep last week's record.
  const tried = items.filter((i) => i.url).length;
  if (res.unread.length > tried * 0.6) throw new Error(`Only ${tried - res.unread.length} of ${tried} pages opened. Nothing was changed.`);
  const text = report(res, { today, total: items.length });
  const { state } = res;
  if (old.issue) state.issue = old.issue;
  if (useIssue) {
    const need = res.flags.length || res.due.length, fresh = res.flags.filter((f) => f.isNew);
    if (need && (!issue || issue.state === "closed")) {
      issue = await gh("POST", "/issues", { title: TITLE, body: text, assignees: [process.env.GITHUB_REPOSITORY_OWNER] });
      state.issue = issue.number;
    } else if (need) {
      await gh("PATCH", `/issues/${issue.number}`, { body: text });
      if (fresh.length || res.newDue) await gh("POST", `/issues/${issue.number}/comments`, { body: `New this week: ${[...fresh.map((f) => f.it.title), res.newDue && `${res.due.length} listings due for a check by a person`].filter(Boolean).join(", ")}. The list above is up to date.` });
    } else if (issue?.state === "open") {
      await gh("POST", `/issues/${issue.number}/comments`, { body: "Everything on this list has been sorted out. Closing it." });
      await gh("PATCH", `/issues/${issue.number}`, { state: "closed" });
    }
    state.open = Boolean(need);
  }
  state.checked = today;
  fs.writeFileSync(file, JSON.stringify(state, null, 1) + "\n");
  fs.writeFileSync(path.join(root, "checks/report.md"), text + "\n");
  if (process.env.GITHUB_STEP_SUMMARY) fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, text);
  console.log(text.split("\n")[2]);
}
if (process.argv[1] === fileURLToPath(import.meta.url)) main().catch((e) => { console.error(e.message); process.exit(1); });
