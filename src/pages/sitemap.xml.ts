import type { APIRoute } from "astro";

const routes = ["", "research/", "publications/", "cv/", "coursework/", "contact/"];

export const GET: APIRoute = ({ site }) => {
  const base = import.meta.env.BASE_URL;
  const urls = routes
    .map((route) => `  <url><loc>${new URL(`${base}${route}`, site)}</loc></url>`)
    .join("\n");

  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
    { headers: { "Content-Type": "application/xml; charset=utf-8" } },
  );
};
