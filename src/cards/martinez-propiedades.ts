import type { BusinessCardData } from '../types/card';

export const martinezPropiedades: BusinessCardData = {
  slug: 'martinez-propiedades',
  theme: 'inmobiliaria',
  categoryLabel: 'Inmobiliaria',
  fullName: 'Lucas Martínez',
  monogram: 'LM',
  role: 'Corredor inmobiliario matriculado',
  credential: 'CUCICBA Mat. 7842',
  organization: 'Martínez Propiedades',
  bio: 'Compra, venta y tasación de departamentos, PH y casas en corredor norte de CABA. Acompañamiento técnico y legal desde la visita hasta la escritura.',
  city: 'Palermo y Belgrano, CABA',
  whatsapp: '5491156903214',
  whatsappDisplay: '+54 9 11 5690-3214',
  whatsappCtaLabel: 'Tasación por WhatsApp',
  whatsappDefaultMessage:
    'Hola Lucas, vi tu tarjeta digital de Martínez Propiedades y quiero consultar por una propiedad o tasación.',
  email: 'lucas@martinezpropiedades.com.ar',
  social: {
    platform: 'instagram',
    label: 'Instagram',
    handle: '@martinez.propiedades',
    url: 'https://www.instagram.com/martinez.propiedades',
  },
  address: {
    street: 'Av. Santa Fe 3840, Piso 2',
    city: 'Palermo, CABA',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Av+Santa+Fe+3840+Palermo+CABA',
  },
  hours: [
    { days: 'Lunes a viernes', time: '09:30 a 19:00' },
    { days: 'Sábados', time: '10:00 a 14:00' },
  ],
  servicesHeading: 'Propiedades destacadas y tasaciones',
  services: [
    {
      title: 'Departamento 3 ambientes con balcón en Palermo',
      description: 'Piso alto al frente, cochera fija cubierta, 2 baños completos y amenities.',
      price: 'USD 189.000',
      detail: '78 m² totales',
      inquiryLabel: 'Consultar',
    },
    {
      title: 'PH reciclado con patio y parrilla en Villa Crespo',
      description: 'Sin expensas, cocina integrada con isla, doble altura y terraza propia.',
      price: 'USD 148.500',
      detail: '94 m² totales',
      inquiryLabel: 'Consultar',
    },
    {
      title: 'Alquiler 2 ambientes luminoso en Belgrano',
      description: 'A metros de Cabildo y subte D, balcón corrido y aire acondicionado instalado.',
      price: '$690.000 ARS / mes',
      detail: '48 m² cubiertos',
      inquiryLabel: 'Consultar',
    },
    {
      title: 'Tasación profesional de propiedades',
      description: 'Informe comparativo real de mercado y estrategia de publicación en 24 horas.',
      price: 'Sin cargo para propietarios',
      detail: 'CABA y GBA Norte',
      inquiryLabel: 'Solicitar',
    },
  ],
};
