import { z } from "zod";
import { profile } from "@/data/portfolio";

/**
 * Contact delivery configuration.
 *
 * Set VITE_FORMSPREE_ENDPOINT (e.g. https://formspree.io/f/xxxxxxx) — Formspree
 * delivers submissions straight to the inbox configured on the form. No private
 * key ever lives in this codebase; a Formspree endpoint is a public URL.
 *
 * Until it is configured, submissions fall back to a pre-filled email draft
 * addressed to the inbox below, so nothing is ever silently discarded.
 */
export const FORMSPREE_ENDPOINT: string =
  (import.meta.env["VITE_FORMSPREE_ENDPOINT"] as string | undefined) ?? "";

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(80, "Name is too long"),
  email: z.string().trim().email("Enter a valid email address").max(160),
  subject: z.string().trim().min(3, "Please add a subject").max(120),
  message: z
    .string()
    .trim()
    .min(20, "Please write at least 20 characters")
    .max(2000, "Message is too long"),
});

export type ContactValues = z.infer<typeof contactSchema>;

export type SendResult = { mode: "sent" | "mail-client" };

export async function sendContactMessage(values: ContactValues): Promise<SendResult> {
  if (FORMSPREE_ENDPOINT) {
    const response = await fetch(FORMSPREE_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        name: values.name,
        email: values.email,
        _replyto: values.email,
        subject: values.subject,
        message: values.message,
      }),
    });
    if (!response.ok) {
      throw new Error("Message could not be delivered. Please try again.");
    }
    return { mode: "sent" };
  }

  const body = `${values.message}\n\n—\n${values.name} (${values.email})`;
  const href = `mailto:${profile.email}?subject=${encodeURIComponent(
    values.subject,
  )}&body=${encodeURIComponent(body)}`;
  window.location.href = href;
  return { mode: "mail-client" };
}
