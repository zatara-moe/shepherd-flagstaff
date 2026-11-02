import { defineConfig } from "astro/config";
import tailwind from "@astrojs/tailwind";
import sitemap from "@astrojs/sitemap";
import fs from "node:fs";

// Each place page's sitemap date is the month it was last checked, so
// search engines see real freshness, not a build timestamp.
const RES = new URL("./src/content/resources/", import.meta.url);
const lastmod = {};
for (const f of fs.readdirSync(RES)) {
  const m = fs.readFileSync(new URL(f, RES), "utf8").match(/verified:\s*"?(\d{4})-(\d{2})/);
  if (m) lastmod[`/place/${f.replace(/\.md$/, "")}/`] = new Date(Math.min(Date.UTC(+m[1], +m[2], 0), Date.now())).toISOString();
}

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
        const p = new URL(item.url).pathname;
        if (lastmod[p]) item.lastmod = lastmod[p];
        return item;
      },
    }),
  ],
});
