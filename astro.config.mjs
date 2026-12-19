// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  site: "https://lukas-podracky.com",
  integrations: [sitemap()],
  markdown: {
    // Both colour sets as CSS variables; global.css picks one for the current theme.
    shikiConfig: { themes: { light: "github-light-high-contrast", dark: "github-dark-high-contrast" }, defaultColor: false },
  },
  vite: { plugins: [tailwindcss()] },
});
