import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://opengrimoire.org",
  // Keep the spaces between inline elements, which Astro removes by default.
  compressHTML: true,
  vite: {
    build: {
      // Never inline scripts or styles: the Content-Security-Policy in public/_headers only allows files.
      assetsInlineLimit: 0,
      // Oldest browsers Tailwind CSS v4 supports. Without this, Vite drops the prefixes they need.
      cssTarget: ["chrome111", "safari16.4", "firefox128"],
    },
    plugins: [tailwindcss()],
  },
  integrations: [sitemap()],
});
