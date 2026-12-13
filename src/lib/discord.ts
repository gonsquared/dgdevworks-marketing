import { getDiscordWebhookUrl, isDiscordWebhookPlaceholder } from "./env";
import type { DiscordWebhookPayload } from "@/data/types";

export interface ContactFormValues {
  name: string;
  email: string;
  message: string;
  /** Tour title or "Custom trip"; optional. */
  trip?: string;
  /** Free-text travel window, e.g. "late March, 7 nights"; optional. */
  when?: string;
  /** Number of travellers as entered; optional. */
  travellers?: string;
}

const ACCENT_DECIMAL = 749420; // #0B6F6C Lagoon accent as decimal RGB

function buildPayload(values: ContactFormValues): DiscordWebhookPayload {
  return {
    username: "Lakbay Kaagapay Trip Enquiry",
    embeds: [
      {
        title: "New trip enquiry",
        color: ACCENT_DECIMAL,
        fields: [
          { name: "Name", value: values.name, inline: true },
          { name: "Email", value: values.email, inline: true },
          { name: "Trip", value: values.trip || "Not specified", inline: true },
          { name: "When", value: values.when || "Not specified", inline: true },
          { name: "Travellers", value: values.travellers || "Not specified", inline: true },
          { name: "Message", value: values.message, inline: false },
        ],
        timestamp: new Date().toISOString(),
      },
    ],
  };
}

export type ContactFormFailureReason = "placeholder" | "rate-limited" | "invalid" | "network";

export type SubmitContactFormResult =
  | { ok: true }
  | { ok: false; reason: ContactFormFailureReason };

/**
 * Posts the contact form directly to the Discord webhook (client-side, no
 * backend). Per docs/api-contract.md's failure-handling contract: if the
 * webhook URL is unset/placeholder, short-circuit before fetching, log a
 * dev-time console warning, and return a friendly failure reason instead of
 * throwing.
 */
export async function submitContactForm(
  values: ContactFormValues
): Promise<SubmitContactFormResult> {
  const webhookUrl = getDiscordWebhookUrl();

  if (isDiscordWebhookPlaceholder(webhookUrl)) {
    if (process.env.NODE_ENV !== "production") {
      console.warn(
        "[Lakbay Kaagapay] NEXT_PUBLIC_DISCORD_WEBHOOK_URL is unset or still a placeholder — " +
          "contact form submissions will not be delivered until a real webhook URL is configured."
      );
    }
    return { ok: false, reason: "placeholder" };
  }

  try {
    const response = await fetch(`${webhookUrl}?wait=true`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(buildPayload(values)),
    });

    if (response.ok) {
      return { ok: true };
    }

    if (response.status === 429) {
      return { ok: false, reason: "rate-limited" };
    }

    if (response.status === 400 || response.status === 401 || response.status === 404) {
      return { ok: false, reason: "invalid" };
    }

    return { ok: false, reason: "network" };
  } catch {
    // Network failure or CORS/offline — never surface raw error details to the user.
    return { ok: false, reason: "network" };
  }
}
