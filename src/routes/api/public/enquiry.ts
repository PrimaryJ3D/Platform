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
        const validated = enquirySchema.safeParse(raw);
        if (!validated.success) {
          return reply("Please check your name, email, message and consent.", 422);
        }
        if (validated.data.website) {
          // Quietly discard honeypot submissions. No data is stored or emailed.
          return reply("Thank you for your message.", 200, true);
        }
        const {submitEnquiry}=await import("@/lib/form-delivery.server");
        try {
          const result=await submitEnquiry(validated.data,request);
          const headers=new Headers(responseHeaders);
          if ("token" in result && result.token) {
            const secure=new URL(request.url).protocol==="https:"?"; Secure":"";
            headers.set("Set-Cookie",`hoc_guide=${result.token}; HttpOnly; SameSite=Lax; Path=/guide; Max-Age=604800${secure}`);
          }
          const {GUIDE_PATH}=await import("@/lib/form-config");
          return Response.json({ok:result.ok,message:result.message,...("token" in result?{download:GUIDE_PATH}:{})},{status:result.status,headers});
        } catch (error) {
          console.error("Form delivery failed",error);
          return reply("Your submission could not be completed. Please try again or email our team; no confirmation email has been sent.",502);
        }
      },
      GET: async () => Response.json(
        { ok: false, message: "Submit this form using POST." },
        { status: 405, headers: { ...responseHeaders, Allow: "POST" } },
      ),
    },
  },
});