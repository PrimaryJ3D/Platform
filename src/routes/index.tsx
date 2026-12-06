import { createFileRoute } from "@tanstack/react-router";
import { PAGES, renderPage, securityHeaders } from "@/lib/render-page";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: PAGES["/"]?.title ?? "J3D.AI - Technology and advisory" },
      { name: "description", content: PAGES["/"]?.description ?? "J3D.AI accelerates public-private partnerships." },
      { property: "og:title", content: PAGES["/"]?.title ?? "J3D.AI" },
      { property: "og:description", content: PAGES["/"]?.description ?? "J3D.AI accelerates public-private partnerships." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  server: {
    handlers: {
      GET: async () => new Response(renderPage("/"), { headers: securityHeaders }),
    },
  },
});
