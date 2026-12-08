export const WHATSAPP_NUMBER = '919667148928';
export const WHATSAPP_DISPLAY = '+91 9667148928';

export interface EnquiryContext {
  productName: string;
  packWeight?: string;
  price?: number;
  badge?: string;
  image?: string;
  defaultQuantity?: string;
}

export interface WhatsAppTemplateFields {
  productName: string;
  packWeight?: string;
  price?: number;
  quantityOption: string;
  customerName?: string;
  customerPhone?: string;
  customerCity?: string;
  notes?: string;
}

/**
 * Generates a structured WhatsApp enquiry message template for AZ-OG Makhana.
 */
export function buildWhatsAppEnquiryMessage(fields: WhatsAppTemplateFields): string {
  const lines: string[] = [
    '*New Enquiry — AZ-OG Makhana*',
    '',
    'Hello AZ-OG Makhana Team,',
    'I would like to enquire about the following product:',
    '',
    `• *Product:* ${fields.productName}`,
  ];

  if (fields.packWeight) {
    lines.push(`• *Pack / Size:* ${fields.packWeight}`);
  }
  if (fields.price) {
    lines.push(`• *Listed Price:* ₹${fields.price}.00`);
  }
  lines.push(`• *Order Quantity / Requirement:* ${fields.quantityOption}`);

  const hasCustomerInfo =
    Boolean(fields.customerName?.trim()) ||
    Boolean(fields.customerPhone?.trim()) ||
    Boolean(fields.customerCity?.trim());

  if (hasCustomerInfo) {
    lines.push('');
    lines.push('*Customer Details:*');
    if (fields.customerName?.trim()) {
      lines.push(`• *Name:* ${fields.customerName.trim()}`);
    }
    if (fields.customerPhone?.trim()) {
      lines.push(`• *Phone:* ${fields.customerPhone.trim()}`);
    }
    if (fields.customerCity?.trim()) {
      lines.push(`• *City / Delivery Location:* ${fields.customerCity.trim()}`);
    }
  }

  if (fields.notes?.trim()) {
    lines.push('');
    lines.push(`• *Message / Note:* ${fields.notes.trim()}`);
  }

  lines.push('');
  lines.push('Please share bulk/retail pricing, delivery timeline, and availability. Thank you!');

  return lines.join('\n');
}

/**
 * Generates a direct wa.me URL pre-filled with the formatted enquiry template.
 */
export function getWhatsAppEnquiryUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
