import { defineConfig } from "astro/config";
import tailwind from "@astrojs/tailwind";
import sitemap from "@astrojs/sitemap";
import fs from "node:fs";

// Sitemap dates are real check dates, not build times, so search engines
// can trust them: a place page is dated by the month it was last checked
// (the 1st, so the date never moves between builds), a need page by its
// newest place, and the home and list pages by the newest place overall.
// Spanish pages share the English dates.
const RES = new URL("./src/content/resources/", import.meta.url);
const lastmod = {};
const needDate = {};
let newest = "";
for (const f of fs.readdirSync(RES)) {
  const s = fs.readFileSync(new URL(f, RES), "utf8");
  const m = s.match(/verified:\s*"?(\d{4})-(\d{2})/);
  if (!m) continue;
  const iso = `${m[1]}-${m[2]}-01`;
  lastmod[`/place/${f.replace(/\.md$/, "")}/`] = iso;
  const cat = s.match(/^category:\s*"?([a-z-]+)/m)?.[1];
  const also = (s.match(/^also:\s*\[(.*)\]/m)?.[1] ?? "").match(/[a-z-]+/g) ?? [];
  for (const n of [cat, ...also].filter(Boolean)) if (!needDate[n] || iso > needDate[n]) needDate[n] = iso;
  if (iso > newest) newest = iso;
}
for (const [n, iso] of Object.entries(needDate)) lastmod[`/${n}/`] = iso;
for (const p of ["/", "/all/", "/emergency/"]) lastmod[p] = newest;

// Static output. trailingSlash "always" matches every internal link and the
// sitemap's URL form, so canonical tags never split between /food and
// /food/ variants of the same page.
export default defineConfig({
  site: "https://shepherdflagstaff.com",
  trailingSlash: "always",
  integrations: [
    tailwind({ applyBaseStyles: false }),
    sitemap({
      filter: (page) => !page.includes("/offline/"),
      serialize(item) {
        const p = new URL(item.url).pathname.replace(/^\/es\//, "/");
        if (lastmod[p]) item.lastmod = lastmod[p];
        return item;
      },
    }),
  ],
});
