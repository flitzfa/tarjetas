export type ThemeId = 'profesional' | 'inmobiliaria' | 'estetica';

export interface CardService {
  title: string;
  description: string;
  price?: string;
  detail?: string;
  inquiryLabel?: string;
}

export interface CardSocialLink {
  platform: 'instagram' | 'linkedin' | 'web';
  label: string;
  handle: string;
  url: string;
}

export interface CardAddress {
  street: string;
  city: string;
  mapsUrl: string;
}

export interface CardHourRow {
  days: string;
  time: string;
}

export interface CardPaymentInfo {
  heading?: string;
  note?: string;
  holder: string;
  bank: string;
  alias: string;
  cbu?: string;
}

export interface BusinessCardData {
  slug: string;
  theme: ThemeId;
  categoryLabel: string;
  fullName: string;
  monogram: string;
  role: string;
  credential?: string;
  organization: string;
  bio: string;
  city: string;
  whatsapp: string;
  whatsappDisplay: string;
  whatsappCtaLabel: string;
  whatsappDefaultMessage: string;
  email: string;
  website?: string;
  social?: CardSocialLink;
  address: CardAddress;
  hours: CardHourRow[];
  servicesHeading: string;
  services: CardService[];
  payment?: CardPaymentInfo;
}
