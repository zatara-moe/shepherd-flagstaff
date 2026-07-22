import { defineConfig } from "astro/config";
import tailwind from "@astrojs/tailwind";
import sitemap from "@astrojs/sitemap";

// Static output. trailingSlash keeps /food/ style URLs consistent with the
// generated links and the sitemap, so no redirect games are ever needed.
export default defineConfig({
  site: "https://shepherdflagstaff.com",
  trailingSlash: "ignore",
  integrations: [tailwind({ applyBaseStyles: false }), sitemap()],
});
