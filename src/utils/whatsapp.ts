export const WHATSAPP_NUMBER = '919667148928';
export const WHATSAPP_DISPLAY = '+91 9667148928';

export interface EnquiryContext {
  productName?: string;
  packWeight?: string;
  price?: number;
  badge?: string;
  image?: string;
  defaultQuantity?: string;
}

/**
 * Generates a direct, ready-to-send WhatsApp enquiry template starting with
 * "Hi, I want to buy Makhana."
 */
export function buildWhatsAppEnquiryMessage(context?: EnquiryContext): string {
  const lines: string[] = ['Hi, I want to buy Makhana.'];

  if (context?.productName) {
    lines.push('');
    lines.push('*Enquiry Details — AZ-OG Makhana*');
    lines.push(`• *Product:* ${context.productName}`);

    if (context.packWeight) {
      lines.push(`• *Pack / Size:* ${context.packWeight}`);
    }
    if (context.price) {
      lines.push(`• *Listed Price:* ₹${context.price}.00`);
    }
    if (context.defaultQuantity) {
      lines.push(`• *Requirement:* ${context.defaultQuantity}`);
    }
  }

  lines.push('');
  lines.push('Please share pricing, availability, and order details. Thank you!');

  return lines.join('\n');
}

/**
 * Generates the direct wa.me link pre-filled with the formatted enquiry template.
 */
export function getDirectWhatsAppUrl(context?: EnquiryContext): string {
  const message = buildWhatsAppEnquiryMessage(context);
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
