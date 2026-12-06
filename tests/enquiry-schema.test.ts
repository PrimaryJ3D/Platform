import { describe, expect, it } from "vitest";
import { enquirySchema } from "../src/lib/enquiry-schema";

const contact = {
  kind: "contact", name: "Test visitor", email: "visitor@example.org",
  message: "A partnership enquiry for the House.", consent: "yes", website: "",
};

describe("public enquiry validation", () => {
  it("accepts a valid contact enquiry", () => {
    expect(enquirySchema.safeParse(contact).success).toBe(true);
  });
  it("requires explicit consent", () => {
    expect(enquirySchema.safeParse({ ...contact, consent: "no" }).success).toBe(false);
  });
  it("rejects invalid email addresses", () => {
    expect(enquirySchema.safeParse({ ...contact, email: "not-an-email" }).success).toBe(false);
  });
  it("never accepts a password", () => {
    expect(enquirySchema.safeParse({ ...contact, password: "not-collected" }).success).toBe(false);
  });
  it("never accepts payment details", () => {
    expect(enquirySchema.safeParse({ ...contact, cardNumber: "not-collected" }).success).toBe(false);
  });
  it("permits newsletter signup without a contact message", () => {
    expect(enquirySchema.safeParse({ kind: "newsletter", email: "reader@example.org", consent: "yes" }).success).toBe(true);
  });
  it("bounds message length", () => {
    expect(enquirySchema.safeParse({ ...contact, message: "x".repeat(4001) }).success).toBe(false);
  });
});