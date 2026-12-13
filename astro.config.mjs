import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import tailwind from "@astrojs/tailwind";

export default defineConfig({
  site: "https://lakkireddymahakanth-eng.github.io",
  integrations: [tailwind(), mdx(), sitemap()],
});
