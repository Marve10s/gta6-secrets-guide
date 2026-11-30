import type { APIRoute } from "astro";
import { regionPath, regions, secretPath, sortedEntries } from "../data/catalog";
import { categories, itemPages, itemsPath } from "../data/items";

const paths = [
  "/",
  "/regions/",
  ...regions.map(({ guide }) => regionPath(guide.slug)),
  itemsPath,
  ...categories.map((category) => category.path),
  ...sortedEntries.map(secretPath),
  ...itemPages.map(({ item }) => item.href),
];

export const GET: APIRoute = ({ site }) => {
  const rows = paths.map((path) => `  <url><loc>${new URL(path, site).href}</loc></url>`).join("\n");
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${rows}\n</urlset>\n`;
  return new Response(body, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
};
