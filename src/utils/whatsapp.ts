export const WHATSAPP_NUMBER = '919667148928';
export const WHATSAPP_DISPLAY = '+91 9667148928';

export interface EnquiryContext {
  productName?: string;
  packWeight?: string;
}

export interface QuoteFormPayload {
  name: string;
  phone: string;
  city: string;
  businessType: string;
  quantityRequired: string;
  deliveryTimeline: string;
  selectedProduct?: string;
}

/**
 * Generates a direct, ready-to-send WhatsApp message starting with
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
  }

  lines.push('');
  lines.push('Please share pricing, availability, and order details. Thank you!');

  return lines.join('\n');
}

/**
 * Generates a structured WhatsApp quote message from QuoteFormSection submission.
 */
export function buildQuoteWhatsAppMessage(payload: QuoteFormPayload): string {
  const lines: string[] = [
    'Hi, I want to buy Makhana. Please share a wholesale / bulk quote:',
    '',
    '*Quote Request — AZ-OG Makhana*',
    `• *Name:* ${payload.name.trim()}`,
    `• *Phone:* ${payload.phone.trim()}`,
    `• *City:* ${payload.city.trim()}`,
    `• *Business Type:* ${payload.businessType}`,
    `• *Quantity Required:* ${payload.quantityRequired}`,
    `• *Delivery Timeline:* ${payload.deliveryTimeline}`,
  ];

  if (payload.selectedProduct?.trim()) {
    lines.push(`• *Interested Product:* ${payload.selectedProduct.trim()}`);
  }

  lines.push('');
  lines.push('Looking forward to your best wholesale price & dispatch timeline. Thank you!');

  return lines.join('\n');
}

export function getDirectWhatsAppUrl(context?: EnquiryContext): string {
  const message = buildWhatsAppEnquiryMessage(context);
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function getQuoteWhatsAppUrl(payload: QuoteFormPayload): string {
  const message = buildQuoteWhatsAppMessage(payload);
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
