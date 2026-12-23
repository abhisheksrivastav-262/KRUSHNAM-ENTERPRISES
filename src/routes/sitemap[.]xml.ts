import { createFileRoute } from "@tanstack/react-router";
import { products, servicePages } from "@/lib/catalogue";

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: ({ request }) => {
        const origin = new URL(request.url).origin;
        const paths = ["/", "/about", "/products", "/services", "/contact",
          ...products.map((p) => p.path), ...servicePages.map((p) => p.path)];
        const urls = paths.map((path) => `<url><loc>${origin}${path}</loc></url>`).join("");
        return new Response(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>`, {
          headers: { "Content-Type": "application/xml; charset=utf-8" },
        });
      },
    },
  },
});
