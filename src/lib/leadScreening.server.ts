import { createOpenAI } from "@ai-sdk/openai";
import { generateText } from "ai";

export const BLOCKED_DOMAINS = ["heylending.com", "melottogroup.com"];

export type ScreenInput = { name: string; email: string; phone?: string; service: string; message: string };
export type ScreenResult = { verdict: "lead" | "solicitation"; reason: string };

export function blockedDomainReason(email: string): string | null {
  const domain = email.split("@").pop()?.trim().toLowerCase() ?? "";
  const hit = BLOCKED_DOMAINS.find((d) => domain === d || domain.endsWith(`.${d}`));
  return hit ? `Blocked sender domain: ${hit}` : null;
}

/** Parses the model reply. Anything unclear counts as a lead so no real lead is lost. */
export function parseVerdict(text: string): ScreenResult {
  const m = text.match(/\{[\s\S]*\}/);
  try {
    const j = JSON.parse(m ? m[0] : text) as { label?: string; reason?: string };
    if (String(j.label).toUpperCase().includes("SOLICITATION")) {
      return { verdict: "solicitation", reason: String(j.reason ?? "Classified as solicitation").slice(0, 500) };
    }
  } catch {
    /* fall through */
  }
  return { verdict: "lead", reason: "Classified as genuine lead" };
}

const INSTRUCTIONS = `You screen contact-form submissions for JSG ESTATE LIQUIDATORS, a Denver estate sale, auction, consignment, cleanout, junk removal and commercial liquidation company.
Label each submission GENUINE_LEAD or SOLICITATION.
SOLICITATION: the sender is offering to sell services to JSG (website design/redesign, SEO, digital marketing, lead generation, appointment setting, business loans, funding, credit lines, merchant cash advance, insurance, staffing, software pitches), or the message is unrelated to hiring JSG.
GENUINE_LEAD: the sender wants JSG's help with an estate, cleanout, consignment, items or property to sell, a haul, or a commercial liquidation, or asks about those services as a customer.
A mismatch between the selected service and the message (e.g. "Estate cleanout" selected but the message pitches web design) is a strong solicitation signal.
Reply with JSON only: {"label":"GENUINE_LEAD"|"SOLICITATION","reason":"one short sentence"}`;

export async function screenSubmission(input: ScreenInput): Promise<ScreenResult> {
  const blocked = blockedDomainReason(input.email);
  if (blocked) return { verdict: "solicitation", reason: blocked };
  try {
    const apiKey = process.env.LOVABLE_API_KEY;
    if (!apiKey) throw new Error("LOVABLE_API_KEY is not configured");
    const provider = createOpenAI({
      baseURL: "https://ai.gateway.lovable.dev/v1",
      apiKey,
      headers: { "Lovable-API-Key": apiKey },
    });
    const { text } = await generateText({
      model: provider.responses("openai/gpt-6-astra"),
      instructions: INSTRUCTIONS,
      messages: [
        {
          role: "user",
          content: `Name: ${input.name}\nEmail: ${input.email}\nPhone: ${input.phone ?? ""}\nSelected service: ${input.service}\nMessage:\n${input.message}`,
        },
      ],
      maxOutputTokens: 120,
      abortSignal: AbortSignal.timeout(15000),
    });
    return parseVerdict(text);
  } catch (err) {
    // Filter failure must never lose a real lead.
    console.error("Lead screening failed, sending as lead:", err);
    return { verdict: "lead", reason: "Screening unavailable" };
  }
}

export async function logFilteredSubmission(row: {
  form: string; name: string; email: string; phone?: string; service: string; message: string;
  details?: Record<string, unknown>; reason: string;
}) {
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  const { error } = await supabaseAdmin.from("filtered_submissions").insert({
    form: row.form, name: row.name, email: row.email, phone: row.phone ?? null,
    service: row.service, message: row.message, details: (row.details ?? {}) as never, reason: row.reason,
  });
  if (error) console.error("Filtered submission log failed:", error.message);
}
