import type { BusinessCardData } from '../types/card';

export function sanitizePhoneDigits(phone: string): string {
  return phone.replace(/\D/g, '');
}

export function buildWhatsAppUrl(phone: string, message: string): string {
  const digits = sanitizePhoneDigits(phone);
  const encoded = encodeURIComponent(message.trim());
  return `https://wa.me/${digits}?text=${encoded}`;
}

export function buildServiceWhatsAppUrl(card: BusinessCardData, serviceTitle: string): string {
  const message = `Hola ${card.fullName}, vi tu tarjeta digital y quiero consultar por: ${serviceTitle}.`;
  return buildWhatsAppUrl(card.whatsapp, message);
}
