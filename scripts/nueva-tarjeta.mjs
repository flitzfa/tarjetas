#!/usr/bin/env node
/**
 * Generador interactivo zero-code para nuevas tarjetas digitales de clientes.
 * Uso: npm run nueva
 */
import fs from 'node:fs';
import path from 'node:path';
import readline from 'node:readline/promises';
import { stdin as input, stdout as output } from 'node:process';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');
const CARDS_DIR = path.join(ROOT, 'src', 'cards');
const INDEX_PATH = path.join(CARDS_DIR, 'index.ts');

const THEME_MAP = {
  '1': {
    id: 'profesional',
    categoryLabel: 'Estudio profesional',
    ctaLabel: 'Consultar por WhatsApp',
    servicesHeading: 'Servicios y áreas de práctica',
  },
  '2': {
    id: 'inmobiliaria',
    categoryLabel: 'Inmobiliaria',
    ctaLabel: 'Consultar por WhatsApp',
    servicesHeading: 'Propiedades y servicios destacados',
  },
  '3': {
    id: 'estetica',
    categoryLabel: 'Comercio y estética',
    ctaLabel: 'Reservar turno por WhatsApp',
    servicesHeading: 'Menú de servicios',
  },
};

function slugify(text) {
  return text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 48);
}

function toCamelCase(slug) {
  return slug.replace(/-([a-z0-9])/g, (_, ch) => ch.toUpperCase());
}

function buildMonogram(name) {
  const words = name
    .trim()
    .split(/\s+/)
    .filter((w) => !/^(dr|dra|lic|ing|arq|cpn|esc)\.?$/i.test(w));
  if (words.length >= 2) {
    return `${words[0][0]}${words[words.length - 1][0]}`.toUpperCase();
  }
  return name.replace(/[^a-zA-Z0-9]/g, '').slice(0, 2).toUpperCase() || 'TF';
}

function formatPhoneDisplay(raw) {
  const digits = raw.replace(/\D/g, '');
  if (digits.startsWith('549') && digits.length >= 13) {
    return `+54 9 ${digits.slice(3, 5)} ${digits.slice(5, 9)}-${digits.slice(9)}`;
  }
  return `+${digits}`;
}

function buildSocial(raw) {
  const value = raw.trim();
  if (!value) return undefined;
  if (value.includes('linkedin.com')) {
    const cleanUrl = value.startsWith('http') ? value : `https://${value}`;
    const handle = cleanUrl.replace(/^https?:\/\/(www\.)?linkedin\.com/, '');
    return { platform: 'linkedin', label: 'LinkedIn', handle, url: cleanUrl };
  }
  if (value.startsWith('@') || !value.includes('.')) {
    const handle = value.startsWith('@') ? value : `@${value}`;
    const user = handle.replace(/^@/, '');
    return {
      platform: 'instagram',
      label: 'Instagram',
      handle,
      url: `https://www.instagram.com/${user}`,
    };
  }
  const cleanUrl = value.startsWith('http') ? value : `https://${value}`;
  return {
    platform: 'web',
    label: 'Sitio web',
    handle: value.replace(/^https?:\/\//, ''),
    url: cleanUrl,
  };
}

async function main() {
  const rl = readline.createInterface({ input, output });

  console.log('\n=======================================================');
  console.log('  FLITZFA TARJETAS DIGITALES · GENERADOR DE CLIENTES');
  console.log('=======================================================\n');
  console.log('Elegí el tema visual:');
  console.log('  1) Profesional / Estudio Jurídico (Azul marino, marfil y oro)');
  console.log('  2) Inmobiliaria / Arquitectura (Verde bosque, piedra y salvia)');
  console.log('  3) Comercio / Estética y Peluquería (Espresso, porcelana y terracota)\n');

  try {
    const themeChoice = (await rl.question('Tema (1, 2 o 3) [1]: ')).trim() || '1';
    const themePreset = THEME_MAP[themeChoice] || THEME_MAP['1'];

    const fullName = (await rl.question('Nombre completo o marca del cliente: ')).trim();
    if (!fullName) throw new Error('El nombre es obligatorio.');

    const role = (await rl.question('Profesión, rubro o especialidad: ')).trim() || 'Profesional';
    const credential = (await rl.question('Matrícula o credencial (opcional, Enter para omitir): ')).trim();
    const organization =
      (await rl.question(`Estudio, inmobiliaria o local [${fullName}]: `)).trim() || fullName;
    const bio =
      (await rl.question('Descripción breve (1 o 2 oraciones): ')).trim() ||
      `Atención personalizada de ${fullName}.`;

    const whatsappRaw = (
      await rl.question('WhatsApp con código país sin + (ej: 5491155551234): ')
    ).trim();
    const whatsapp = whatsappRaw.replace(/\D/g, '');
    if (!whatsapp) throw new Error('El número de WhatsApp es obligatorio.');

    const email = (await rl.question('Email de contacto: ')).trim() || 'contacto@ejemplo.com.ar';
    const socialRaw = (
      await rl.question('Instagram (@usuario) o URL de LinkedIn (opcional): ')
    ).trim();

    const street = (await rl.question('Dirección calle y altura: ')).trim() || 'A coordinar';
    const city = (await rl.question('Barrio y ciudad (ej: Palermo, CABA): ')).trim() || 'Argentina';
    const mapsInput = (await rl.question('Link de Google Maps (Enter para generar automático): ')).trim();
    const mapsUrl =
      mapsInput ||
      `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${street} ${city}`)}`;

    const hoursDays =
      (await rl.question('Días de atención [Lunes a viernes]: ')).trim() || 'Lunes a viernes';
    const hoursTime =
      (await rl.question('Horario de atención [09:00 a 18:00]: ')).trim() || '09:00 a 18:00';

    const alias = (await rl.question('Alias bancario para señas/pagos (opcional, Enter para omitir): ')).trim();
    let payment;
    if (alias) {
      const cbu = (await rl.question('CBU / CVU (opcional): ')).trim();
      const holder = (await rl.question(`Titular de la cuenta [${fullName}]: `)).trim() || fullName;
      const bank = (await rl.question('Banco o billetera [Mercado Pago]: ')).trim() || 'Mercado Pago';
      payment = {
        heading: 'Datos para señas y transferencias',
        holder,
        bank,
        alias,
        ...(cbu ? { cbu } : {}),
      };
    }

    console.log('\nCarguemos entre 2 y 3 servicios o destacados (dejá título vacío para terminar):');
    const services = [];
    for (let i = 1; i <= 3; i += 1) {
      const title = (await rl.question(`  Servicio ${i} - Título: `)).trim();
      if (!title) {
        if (services.length === 0) {
          services.push({
            title: 'Consulta inicial',
            description: `Asesoramiento personalizado con ${fullName}.`,
            price: 'A convenir',
            inquiryLabel: 'Consultar',
          });
        }
        break;
      }
      const description =
        (await rl.question(`  Servicio ${i} - Descripción breve: `)).trim() ||
        'Atención personalizada con turno previo.';
      const price = (await rl.question(`  Servicio ${i} - Precio o referencia (ej: $25.000 ARS): `)).trim();
      const detail = (await rl.question(`  Servicio ${i} - Duración o detalle (ej: 45 min, opcional): `)).trim();
      services.push({
        title,
        description,
        ...(price ? { price } : {}),
        ...(detail ? { detail } : {}),
        inquiryLabel: 'Consultar',
      });
    }

    const suggestedSlug = slugify(fullName);
    const slugInput = (await rl.question(`\nSlug para la URL [${suggestedSlug}]: `)).trim();
    const slug = slugify(slugInput || suggestedSlug);
    if (!slug) throw new Error('No se pudo generar un slug válido.');

    const targetFile = path.join(CARDS_DIR, `${slug}.ts`);
    if (fs.existsSync(targetFile)) {
      throw new Error(`Ya existe una tarjeta con el slug "${slug}" en ${targetFile}.`);
    }

    const varName = toCamelCase(slug);
    const social = buildSocial(socialRaw);

    const cardObject = {
      slug,
      theme: themePreset.id,
      categoryLabel: themePreset.categoryLabel,
      fullName,
      monogram: buildMonogram(fullName),
      role,
      ...(credential ? { credential } : {}),
      organization,
      bio,
      city,
      whatsapp,
      whatsappDisplay: formatPhoneDisplay(whatsapp),
      whatsappCtaLabel: themePreset.ctaLabel,
      whatsappDefaultMessage: `Hola ${fullName}, vi tu tarjeta digital y quiero hacer una consulta.`,
      email,
      ...(social ? { social } : {}),
      address: {
        street,
        city,
        mapsUrl,
      },
      hours: [{ days: hoursDays, time: hoursTime }],
      servicesHeading: themePreset.servicesHeading,
      services,
      ...(payment ? { payment } : {}),
    };

    const fileContent = `import type { BusinessCardData } from '../types/card';\n\nexport const ${varName}: BusinessCardData = ${JSON.stringify(
      cardObject,
      null,
      2,
    )};\n`;

    fs.writeFileSync(targetFile, fileContent, 'utf-8');

    const indexContent = fs.readFileSync(INDEX_PATH, 'utf-8');
    const importLine = `import { ${varName} } from './${slug}';\n// AUTO-IMPORTS-ANCHOR`;
    const registryLine = `  [${varName}.slug]: ${varName},\n  // AUTO-REGISTRY-ANCHOR`;

    if (!indexContent.includes('// AUTO-IMPORTS-ANCHOR') || !indexContent.includes('// AUTO-REGISTRY-ANCHOR')) {
      throw new Error('No se encontraron los marcadores de registro automático en src/cards/index.ts');
    }

    const updatedIndex = indexContent
      .replace('// AUTO-IMPORTS-ANCHOR', importLine)
      .replace('// AUTO-REGISTRY-ANCHOR', registryLine);

    fs.writeFileSync(INDEX_PATH, updatedIndex, 'utf-8');

    console.log('\n=======================================================');
    console.log(`✓ Tarjeta creada en: src/cards/${slug}.ts`);
    console.log('✓ Registrada automáticamente en: src/cards/index.ts');
    console.log(`\nURL final en producción:\n  https://flitzfa.github.io/tarjetas/?c=${slug}`);
    console.log('\nPróximos pasos:');
    console.log('  1) Vista previa local: npm run dev');
    console.log('  2) Publicar online:    npm run publicar');
    console.log('=======================================================\n');
  } finally {
    rl.close();
  }
}

main().catch((err) => {
  console.error('\n✗ Error al generar la tarjeta:', err.message);
  process.exit(1);
});
