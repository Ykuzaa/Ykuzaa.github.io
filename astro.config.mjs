import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";

const [owner = "username", repository = "academic-site"] = (
  process.env.GITHUB_REPOSITORY ?? "username/academic-site"
).split("/");
const isUserSite = repository.toLowerCase() === `${owner}.github.io`.toLowerCase();
const defaultBase = process.env.GITHUB_ACTIONS && !isUserSite ? `/${repository}` : "/";

export default defineConfig({
  output: "static",
  site: process.env.SITE_URL ?? `https://${owner}.github.io`,
  base: process.env.BASE_PATH ?? defaultBase,
  trailingSlash: "always",
  integrations: [mdx()],
});
