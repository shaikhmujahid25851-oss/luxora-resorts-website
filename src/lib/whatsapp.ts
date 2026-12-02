import { siteConfig } from "@/config/site";

const VALID_NUMBER = /^\d{8,15}$/;

/** WhatsApp is only "enabled" when a real, valid international number is configured. */
export function isWhatsAppConfigured(): boolean {
  return VALID_NUMBER.test(siteConfig.whatsapp.number);
}

/** Builds a URL-safe wa.me link. Returns null when no valid number is configured. */
export function buildWhatsAppUrl(message: string = siteConfig.whatsapp.defaultMessage): string | null {
  if (!isWhatsAppConfigured()) return null;
  return `https://wa.me/${siteConfig.whatsapp.number}?text=${encodeURIComponent(message)}`;
}

/** Creates a prefilled enquiry message for a given context (room, offer, experience…). */
export function enquiryMessage(subject?: string, details?: Record<string, string | undefined>): string {
  const lines = [`Hello ${siteConfig.name}, I would like to make an enquiry${subject ? ` about: ${subject}` : ""}.`];
  if (details) {
    for (const [key, value] of Object.entries(details)) {
      if (value) lines.push(`${key}: ${value}`);
    }
  }
  lines.push("(Sent from the demo website)");
  return lines.join("\n");
}

export const whatsappDemoNotice = `WhatsApp is not connected yet. This demo uses the placeholder number ${siteConfig.whatsapp.demoDisplayNumber}. Set NEXT_PUBLIC_WHATSAPP_NUMBER to enable live chat.`;
