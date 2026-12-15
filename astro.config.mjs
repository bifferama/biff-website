import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import vercel from "@astrojs/vercel";

const site = process.env.SITE_URL || "https://example.com";

export default defineConfig({
  site,
  output: "static",
  adapter: vercel(),
  integrations: [
    sitemap({
      filter: (page) => !page.includes("/epk/print"),
    }),
  ],
});
