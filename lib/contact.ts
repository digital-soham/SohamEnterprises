/**
 * Single source of truth for Soham Enterprises phone and WhatsApp contact details.
 * Call number: +91 99309 96570
 * WhatsApp number: +91 99302 82855
 */

export const PHONE_DISPLAY = "+91 99309 96570";
export const PHONE_E164 = "+919930996570";
export const TEL_HREF = `tel:${PHONE_E164}`;

export const WHATSAPP_DISPLAY = "+91 99302 82855";
export const WHATSAPP_DIGITS = "919930282855";
export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_DIGITS}`;

export function getWhatsAppUrl(message?: string): string {
  if (!message) return WHATSAPP_URL;
  return `${WHATSAPP_URL}?text=${encodeURIComponent(message)}`;
}
