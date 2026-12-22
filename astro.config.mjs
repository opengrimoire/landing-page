import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://opengrimoire.org",
  vite: {
    // Never inline scripts or styles: the Content-Security-Policy in public/_headers only allows files.
    build: { assetsInlineLimit: 0 },
    plugins: [tailwindcss()],
  },
  integrations: [sitemap()],
});
