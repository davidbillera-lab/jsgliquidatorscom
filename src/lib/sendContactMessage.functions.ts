import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { FORM_NOTIFICATION_FROM, FORM_NOTIFICATION_TO } from "@/lib/formNotificationEmail";
import { LEAD_SERVICES } from "@/lib/leadServices";

const TO_EMAIL = FORM_NOTIFICATION_TO;
const FROM_EMAIL = FORM_NOTIFICATION_FROM;

const ContactSchema = z.object({
  name: z.string().trim().min(1).max(100),
  email: z.string().trim().max(255).regex(/^[^\s@]+@[^\s@]+\.[^\s@]+$/),
  phone: z.string().trim().max(20).optional().default(""),
  service: z.enum(LEAD_SERVICES),
  message: z.string().trim().min(1).max(2000),
});

function escapeHtml(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export const sendContactMessage = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => ContactSchema.parse(input))
  .handler(async ({ data }) => {
    const apiKey = process.env["RESEND_API_KEY"];
    if (!apiKey) throw new Error("RESEND_API_KEY not configured");

    const { name, email, phone, service, message } = data;

    const { screenSubmission, logFilteredSubmission } = await import("@/lib/leadScreening.server");
    const screen = await screenSubmission({ name, email, phone, service, message });
    if (screen.verdict === "solicitation") {
      await logFilteredSubmission({ form: "contact", name, email, phone, service, message, reason: screen.reason });
      return { success: true as const };
    }
    const html = `
      <h2>New Contact Form Submission</h2>
      <p><strong>Name:</strong> ${escapeHtml(name)}</p>
      <p><strong>Email:</strong> ${escapeHtml(email)}</p>
      ${phone ? `<p><strong>Phone:</strong> ${escapeHtml(phone)}</p>` : ""}
      <p><strong>What do you need?</strong> ${escapeHtml(service)}</p>
      <p><strong>Message:</strong></p>
      <p style="white-space:pre-wrap">${escapeHtml(message)}</p>
    `;

    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${apiKey}` },
      body: JSON.stringify({
        from: FROM_EMAIL,
        to: [TO_EMAIL],
        reply_to: email,
        subject: `New Lead: ${name}${service ? ` — ${service}` : ""}`,
        html,
      }),
    });

    if (!res.ok) {
      const details = await res.text();
      console.error(`Resend failed [${res.status}]: ${details}`);
      throw new Error("Email send failed");
    }

    return { success: true as const, leadEventId: crypto.randomUUID() };
  });
