import type { BusinessCardData } from '../types/card';
import { getCardShareUrl } from './url';

function escapeVCardValue(value: string): string {
  return value
    .replace(/\\/g, '\\\\')
    .replace(/\r\n|\r|\n/g, '\\n')
    .replace(/;/g, '\\;')
    .replace(/,/g, '\\,');
}

function splitFullName(fullName: string): { last: string; first: string } {
  const cleaned = fullName.trim().replace(/\s+/g, ' ');
  const parts = cleaned.split(' ');
  if (parts.length <= 1) {
    return { last: cleaned, first: '' };
  }
  const last = parts[parts.length - 1];
  const first = parts.slice(0, -1).join(' ');
  return { last, first };
}

function normalizePhoneForVCard(phone: string): string {
  const digits = phone.replace(/\D/g, '');
  if (!digits) return '';
  return `+${digits}`;
}

export function generateVCard(card: BusinessCardData, canonicalUrl?: string): string {
  const { last, first } = splitFullName(card.fullName);
  const tel = normalizePhoneForVCard(card.whatsapp);
  const cardUrl = canonicalUrl || card.website || getCardShareUrl(card.slug);

  const lines: string[] = [
    'BEGIN:VCARD',
    'VERSION:3.0',
    `N;CHARSET=UTF-8:${escapeVCardValue(last)};${escapeVCardValue(first)};;;`,
    `FN;CHARSET=UTF-8:${escapeVCardValue(card.fullName)}`,
    `ORG;CHARSET=UTF-8:${escapeVCardValue(card.organization)}`,
    `TITLE;CHARSET=UTF-8:${escapeVCardValue(card.role)}`,
  ];

  if (tel) {
    lines.push(`TEL;TYPE=CELL,VOICE:${tel}`);
  }

  if (card.email) {
    lines.push(`EMAIL;TYPE=INTERNET,WORK:${escapeVCardValue(card.email)}`);
  }

  if (cardUrl) {
    lines.push(`URL:${escapeVCardValue(cardUrl)}`);
  }

  if (card.address.street || card.address.city) {
    lines.push(
      `ADR;TYPE=WORK;CHARSET=UTF-8:;;${escapeVCardValue(card.address.street)};${escapeVCardValue(card.address.city)};;;Argentina`,
    );
  }

  const noteParts = [card.credential, card.bio].filter(Boolean);
  if (noteParts.length > 0) {
    lines.push(`NOTE;CHARSET=UTF-8:${escapeVCardValue(noteParts.join(' | '))}`);
  }

  lines.push('END:VCARD');
  return `${lines.join('\r\n')}\r\n`;
}

export function downloadVCard(card: BusinessCardData): void {
  const vcfContent = generateVCard(card);
  const blob = new Blob([vcfContent], { type: 'text/vcard;charset=utf-8' });
  const objectUrl = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = objectUrl;
  link.download = `${card.slug}.vcf`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => {
    URL.revokeObjectURL(objectUrl);
  }, 1500);
}
