import { z } from "zod";
import { profile } from "@/data/portfolio";

/**
 * Contact delivery via Web3Forms.
 */

const WEB3FORMS_KEY_FALLBACK =
  "5219a24a-0449-4815-a641-a7e7bf83ab73";

export const WEB3FORMS_ACCESS_KEY: string =
  (import.meta.env["VITE_WEB3FORMS_KEY"] as string | undefined) ||
  WEB3FORMS_KEY_FALLBACK;

const WEB3FORMS_ENDPOINT =
  "https://api.web3forms.com/submit";

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your name")
    .max(80, "Name is too long"),

  email: z
    .string()
    .trim()
    .email("Enter a valid email address")
    .max(160),

  subject: z
    .string()
    .trim()
    .min(3, "Please add a subject")
    .max(120, "Subject is too long"),

  message: z
    .string()
    .trim()
    .min(20, "Please write at least 20 characters")
    .max(2000, "Message is too long"),
});

export type ContactValues = z.infer<typeof contactSchema>;

export type SendResult = {
  mode: "sent" | "mail-client";
};

export async function sendContactMessage(
  values: ContactValues
): Promise<SendResult> {
  if (WEB3FORMS_ACCESS_KEY) {
    try {
      const response = await fetch(WEB3FORMS_ENDPOINT, {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },

        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,

          from_name: values.name,
          name: values.name,

          email: values.email,
          replyto: values.email,

          subject: values.subject,
          message: values.message,
        }),
      });

      const payload = (await response
        .json()
        .catch(() => null)) as {
        success?: boolean;
        message?: string;
      } | null;

      if (!response.ok || payload?.success === false) {
        throw new Error(
          payload?.message ||
            "Message could not be delivered. Please try again."
        );
      }

      return {
        mode: "sent",
      };
    } catch (error) {
      throw new Error(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again."
      );
    }
  }

  // Fallback to user's email client
  const body = `${values.message}\n\n—\n${values.name} (${values.email})`;

  const href = `mailto:${profile.email}?subject=${encodeURIComponent(
    values.subject
  )}&body=${encodeURIComponent(body)}`;

  window.location.href = href;

  return {
    mode: "mail-client",
  };
}
