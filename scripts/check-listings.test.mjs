// node --test scripts/check-listings.test.mjs
import test from "node:test";
import assert from "node:assert/strict";
import http from "node:http";
import { check, timesIn, phonesIn, toLines, hoursLines, report } from "./check-listings.mjs";

const pad = `<p>${"About our kitchen and the people who run it. ".repeat(12)}</p>`;
const GOOD = `${pad}<p>Call 928.526.2211</p><p>Dinner: 4:00 p.m. &ndash; 5:30 p.m.</p>`;
const site = { "/": GOOD };
const srv = http.createServer((q, r) => { const b = site[q.url]; if (typeof b === "number" || !b) { r.writeHead(b || 404); return r.end(); } r.writeHead(200, { "content-type": "text/html" }); r.end(b); });
await new Promise((r) => srv.listen(0, r));
test.after(() => srv.close());
const item = (o = {}) => ({ slug: "a", title: "A", url: `http://localhost:${srv.address().port}/`, phone: "9285262211", show: "(928) 526-2211", hours: "4-5:30 pm", times: [...timesIn("4-5:30 pm")], expect: [], verified: "2026-12", id: "1", ...o });
const run = (old, o = {}, items = [item()]) => check(items, old, { today: "2026-12-22", pause: 0, ...o });
const said = (r) => r.flags.flatMap((f) => f.found).join(" ");

test("reads times and phones", () => {
  assert.deepEqual([...timesIn("9 am-1 pm")].sort((a, b) => a - b), [540, 780]);
  assert.deepEqual([...timesIn("4-5:30 pm")].sort((a, b) => a - b), [960, 1050]);
  assert.deepEqual([...timesIn("10 a.m. to noon")].sort((a, b) => a - b), [600, 720]);
  assert.deepEqual([...timesIn("11-1 pm")].sort((a, b) => a - b), [660, 780]);
  assert.equal(timesIn("room 12 and 2026").size, 0);
  assert.ok(phonesIn("+1 (928) 526-2211").has("9285262211"));
  assert.equal(hoursLines(toLines("<p>Gala December 5, 6 pm</p><p>Open 9 am</p>")).length, 1);
});
test("quiet when nothing changed", async () => {
  site["/"] = GOOD; const a = await run({}); assert.equal(a.confirmed.length, 1);
  const b = await run(a.state); assert.equal(b.flags.length, 0);
});
test("flags a new phone number and lost hours at once, then accepts", async () => {
  site["/"] = GOOD; const a = await run({});
  site["/"] = GOOD.replace("2211", "9999").replace("5:30", "6:30"); const b = await run(a.state);
  assert.match(said(b), /phone number is no longer.*526-9999/); assert.match(said(b), /5:30 pm/);
  assert.match(report(b, { today: "2026-12-22", total: 1 }), /Needs a look/);
  const c = await run(b.state); assert.equal(c.flags[0].isNew, false);
  assert.equal((await run(c.state, { accepted: true })).flags.length, 0);
  assert.equal((await run(c.state, {}, [item({ id: "2" })])).flags.length, 0);
});
test("a wording change must hold for two weeks", async () => {
  site["/"] = GOOD; const a = await run({});
  site["/"] = GOOD + "<p>Closed Sundays, office opens 9 am</p>"; const b = await run(a.state); assert.equal(b.flags.length, 0);
  const c = await run(b.state); assert.match(said(c), /wording/);
  site["/"] = GOOD; assert.equal((await run(b.state)).flags.length, 0);
});
test("a gone page is flagged now; a broken site after two weeks; a blocked one never", async () => {
  site["/"] = GOOD; const a = await run({});
  site["/"] = 404; assert.match(said(await run(a.state)), /gone/);
  site["/"] = 403; const b = await run(a.state); assert.equal(b.flags.length, 0); assert.match(said(await run(b.state)), /2 weeks/);
  const n = await run({}); assert.equal((await run((await run(n.state)).state)).flags.length, 0);
});
test("lists old listings as due", async () => {
  site["/"] = GOOD; const r = await run({}, { today: "2027-05-03" }); assert.equal(r.due.length, 1); assert.equal(r.newDue, true);
});
