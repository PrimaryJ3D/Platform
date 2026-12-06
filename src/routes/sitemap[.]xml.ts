import { createFileRoute } from "@tanstack/react-router";

const BASE_URL = "https://j3d.ai";

// Canonical route manifest kept in sync with the phase 1 route migration.
const entries: { path: string; priority: string; changefreq?: string }[] = [
  { path: "/", priority: "1.0", changefreq: "weekly" },
  { path: "/hoc", priority: "1.0", changefreq: "weekly" },
  { path: "/hoc/join", priority: "0.9", changefreq: "weekly" },
  { path: "/hoc/the-room", priority: "0.9", changefreq: "weekly" },
  { path: "/hoc/partners", priority: "0.9", changefreq: "weekly" },
  { path: "/hoc/why", priority: "0.8", changefreq: "monthly" },
  { path: "/hoc/contact", priority: "0.8", changefreq: "monthly" },
  { path: "/media", priority: "0.6" },
  { path: "/press", priority: "0.6" },
  { path: "/legal/imprint", priority: "0.3", changefreq: "yearly" },
  { path: "/legal/privacy", priority: "0.3", changefreq: "yearly" },
  { path: "/legal/terms", priority: "0.3", changefreq: "yearly" },
  { path: "/legal/cancellation", priority: "0.3", changefreq: "yearly" },
];

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async () => {
        const urls = entries
          .map(
            (e) =>
              `  <url><loc>${BASE_URL}${e.path}</loc>${e.changefreq ? `<changefreq>${e.changefreq}</changefreq>` : ""}<priority>${e.priority}</priority></url>`,
          )
          .join("\n");
        const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>`;
        return new Response(xml, {
          headers: {
            "Content-Type": "application/xml",
            "Cache-Control": "public, max-age=3600",
          },
        });
      },
    },
  },
});
