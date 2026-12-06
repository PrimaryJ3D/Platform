import { createFileRoute } from "@tanstack/react-router";
import { renderPage, securityHeaders } from "@/lib/render-page";

export const Route = createFileRoute("/press")({
  head: () => ({
    meta: [
      { title: "Media accreditation - House of Collaboration 2027" },
      { name: "description", content: "Apply for media accreditation for House of Collaboration in Davos, 17-21 January 2027." },
      { property: "og:title", content: "Media accreditation - House of Collaboration 2027" },
      { property: "og:description", content: "Apply for media accreditation for House of Collaboration in Davos, 17-21 January 2027." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  server: {
    handlers: {
      GET: async () => new Response(renderPage("/press"), { headers: securityHeaders }),
    },
  },
});
