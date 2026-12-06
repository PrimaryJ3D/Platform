import { createFileRoute } from "@tanstack/react-router";
import { enquirySchema } from "@/lib/enquiry-schema";

const responseHeaders = {
  "Cache-Control": "no-store",
  "X-Content-Type-Options": "nosniff",
};

export const Route = createFileRoute("/api/public/enquiry")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const reply = (message: string, status: number, ok = false) =>
          Response.json({ ok, message }, { status, headers: responseHeaders });
        // Browser submissions only. No CORS permission is granted to other origins.
        if (request.headers.get("origin") !== new URL(request.url).origin) {
          return reply("This form can only be submitted from the J3D.AI site.", 403);
        }
        const contentType = request.headers.get("content-type") ?? "";
        if (!contentType.startsWith("application/json") &&
            !contentType.startsWith("application/x-www-form-urlencoded")) {
          return reply("Unsupported form format.", 415);
        }
        const advertisedLength = Number(request.headers.get("content-length") ?? "0");
        if (advertisedLength > 16000) return reply("Your message is too long.", 413);
        let raw: unknown;
        try {
          const body = await request.text();
          if (new TextEncoder().encode(body).length > 16000) {
            return reply("Your message is too long.", 413);
          }
          raw = contentType.startsWith("application/json")
            ? JSON.parse(body)
            : Object.fromEntries(new URLSearchParams(body));
        } catch {
          return reply("Please check your form and try again.", 400);
        }
        const result = enquirySchema.safeParse(raw);
        if (!result.success) {
          return reply("Please check your name, email, message and consent.", 422);
        }
        if (result.data.website) {
          // Quietly discard honeypot submissions. No data is stored or emailed.
          return reply("Thank you for your message.", 200, true);
        }
        // Intentional stop point requested by the owner:
        // Airtable connection, table mappings, team notification delivery and
        // an approved rate-limit strategy must exist before accepting real data.
        // Never claim a submission was saved when the delivery path is absent.
        const mailbox = result.data.kind === "field-guide" ? "davos@j3d.ai" : "hello@j3d.ai";
        return reply(`This form is not connected yet. Please email ${mailbox}; your details have not been submitted.`, 503);
      },
      GET: async () => Response.json(
        { ok: false, message: "Submit this form using POST." },
        { status: 405, headers: { ...responseHeaders, Allow: "POST" } },
      ),
    },
  },
});