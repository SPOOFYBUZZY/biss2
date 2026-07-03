import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const ContactSchema = z.object({
  fullName: z.string().trim().min(2).max(120),
  company: z.string().trim().min(1).max(160),
  email: z.string().trim().email().max(255),
  mobile: z.string().trim().min(6).max(32),
  city: z.string().trim().min(1).max(120),
  industry: z.string().trim().min(1).max(120),
  subject: z.string().trim().min(2).max(200),
  message: z.string().trim().min(10).max(4000),
});

export const submitContact = createServerFn({ method: "POST" })
  .inputValidator((data: unknown) => ContactSchema.parse(data))
  .handler(async ({ data }) => {
    // TODO: wire email delivery (Lovable Cloud email or DB persistence).
    // For now, log the submission server-side so it appears in server logs.
    console.log("[BISS contact] submission received:", {
      fullName: data.fullName,
      company: data.company,
      email: data.email,
      subject: data.subject,
    });
    return { ok: true, receivedAt: new Date().toISOString() };
  });
