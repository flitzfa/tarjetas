import type { BusinessCardData } from '../types/card';

export const draValeriaMendez: BusinessCardData = {
  slug: 'dra-valeria-mendez',
  theme: 'profesional',
  categoryLabel: 'Estudio jurídico',
  fullName: 'Dra. Valeria Méndez',
  monogram: 'VM',
  role: 'Abogada laboral y civil',
  credential: 'Mat. CPACF T° 118 F° 412',
  organization: 'Estudio Méndez & Asoc.',
  bio: 'Representación legal en conflictos laborales, sucesiones y contratos comerciales. Atención presencial en Tribunales y por videollamada en todo el país.',
  city: 'Tribunales, CABA',
  whatsapp: '5491148209130',
  whatsappDisplay: '+54 9 11 4820-9130',
  whatsappCtaLabel: 'Consultar por WhatsApp',
  whatsappDefaultMessage:
    'Hola Dra. Valeria Méndez, vi su tarjeta digital y quisiera coordinar una consulta legal.',
  email: 'valeria@estudiomendez.com.ar',
  social: {
    platform: 'linkedin',
    label: 'LinkedIn',
    handle: '/in/dra-valeria-mendez',
    url: 'https://www.linkedin.com/in/dra-valeria-mendez',
  },
  address: {
    street: 'Lavalle 1425, Piso 6, Of. B',
    city: 'CABA, Buenos Aires',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Lavalle+1425+CABA+Buenos+Aires',
  },
  hours: [
    { days: 'Lunes a viernes', time: '09:00 a 18:00' },
    { days: 'Sábados', time: 'Con turno previo' },
  ],
  servicesHeading: 'Áreas de práctica',
  services: [
    {
      title: 'Despidos e indemnizaciones',
      description: 'Liquidación final, trabajo no registrado, accidentes laborales y audiencias SECLO.',
      price: 'Primera evaluación sin cargo',
      detail: '40 min',
      inquiryLabel: 'Consultar',
    },
    {
      title: 'Sucesiones y derecho civil',
      description: 'Trámite sucesorio integral en CABA y Provincia, declaratoria de herederos e inscripciones.',
      price: 'Honorarios pactados por etapa',
      detail: '45 min',
      inquiryLabel: 'Consultar',
    },
    {
      title: 'Contratos y asesoramiento a pymes',
      description: 'Redacción y revisión de contratos de alquiler, sociedades, convenios y cartas documento.',
      price: '$45.000 ARS consulta',
      detail: '60 min',
      inquiryLabel: 'Consultar',
    },
  ],
};
