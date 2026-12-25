import type { BusinessCardData } from '../types/card';

export const estudioBrava: BusinessCardData = {
  slug: 'estudio-brava',
  theme: 'estetica',
  categoryLabel: 'Estética y peluquería',
  fullName: 'Estudio Brava',
  monogram: 'EB',
  role: 'Peluquería, colorimetría y estética',
  credential: 'Directora: Camila Rossi',
  organization: 'Estudio Brava Caballito',
  bio: 'Coloración personalizada, diseño de corte, pestañas y manos con productos profesionales. Trabajamos con turno previo y seña por transferencia.',
  city: 'Caballito, CABA',
  whatsapp: '5491163407782',
  whatsappDisplay: '+54 9 11 6340-7782',
  whatsappCtaLabel: 'Reservar turno por WhatsApp',
  whatsappDefaultMessage:
    'Hola Estudio Brava, vi su tarjeta digital y quiero reservar un turno.',
  email: 'turnos@estudiobrava.com.ar',
  social: {
    platform: 'instagram',
    label: 'Instagram',
    handle: '@estudiobrava.ba',
    url: 'https://www.instagram.com/estudiobrava.ba',
  },
  address: {
    street: 'Av. Pedro Goyena 645, Local 2',
    city: 'Caballito, CABA',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Av+Pedro+Goyena+645+Caballito+CABA',
  },
  hours: [
    { days: 'Martes a viernes', time: '10:00 a 20:00' },
    { days: 'Sábados', time: '09:30 a 18:30' },
  ],
  servicesHeading: 'Menú de servicios',
  services: [
    {
      title: 'Balayage y nutrición capilar',
      description: 'Diagnóstico previo, iluminación a mano alzada, matiz y máscara reparadora.',
      price: '$48.000 ARS',
      detail: '150 min',
      inquiryLabel: 'Consultar',
    },
    {
      title: 'Corte de diseño y brushing',
      description: 'Lavado relajante, corte adaptado a tu textura y modelado final.',
      price: '$18.500 ARS',
      detail: '45 min',
      inquiryLabel: 'Consultar',
    },
    {
      title: 'Lifting de pestañas y perfilado de cejas',
      description: 'Curvatura natural con keratina, tinte y diseño de cejas con pinza.',
      price: '$22.000 ARS',
      detail: '60 min',
      inquiryLabel: 'Consultar',
    },
    {
      title: 'Manicuría semipermanente con nivelación',
      description: 'Limpieza de cutículas, base fortalecedora kapping y esmaltado gel.',
      price: '$16.500 ARS',
      detail: '50 min',
      inquiryLabel: 'Consultar',
    },
  ],
  payment: {
    heading: 'Señas y transferencias',
    note: 'Para confirmar tu turno se solicita una seña de $5.000 ARS descontable del total.',
    holder: 'Camila Rossi',
    bank: 'Mercado Pago',
    alias: 'estudio.brava.mp',
    cbu: '0000003100084512903412',
  },
};
