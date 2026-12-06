import { z } from "zod";

// Shared by the submission handler and its regression tests. No sensitive fields.
export const enquirySchema = z.object({
  kind: z.enum(["contact", "field-guide", "newsletter"]),
  topic: z.string().trim().max(160).optional().default(""),
  source: z.enum(["/", "/hoc", "/hoc/contact"]).optional().default("/"),
  name: z.string().trim().max(100).optional().default(""),
  email: z.email().max(254),
  organisation: z.string().trim().max(160).optional().default(""),
  message: z.string().trim().max(4000).optional().default(""),
  consent: z.literal("yes"),
  website: z.string().max(200).optional().default(""),
}).strict().superRefine((data, context) => {
  if (data.kind !== "newsletter" && !data.name) {
    context.addIssue({ code: "custom", path: ["name"], message: "Please enter your name." });
  }
  if (data.kind === "contact" && data.message.length < 10) {
    context.addIssue({ code: "custom", path: ["message"], message: "Please enter a message of at least 10 characters." });
  }
});