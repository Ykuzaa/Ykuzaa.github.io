import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";

export default defineConfig({
  output: "static",
  site: process.env.SITE_URL ?? "https://ykuzaa.github.io",
  base: process.env.BASE_PATH ?? "/",
  trailingSlash: "always",
  integrations: [mdx()],
});
