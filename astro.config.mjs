import { defineConfig } from "astro/config";
import tailwind from "@astrojs/tailwind";
import sitemap from "@astrojs/sitemap";

// Static output. trailingSlash "always" matches every internal link and the
// sitemap's URL form, so canonical tags never split between /food and
// /food/ variants of the same page.
export default defineConfig({
  site: "https://shepherdflagstaff.com",
  trailingSlash: "always",
  integrations: [tailwind({ applyBaseStyles: false }), sitemap()],
});
