import type { BusinessCardData } from '../types/card';
import { draValeriaMendez } from './dra-valeria-mendez';
import { martinezPropiedades } from './martinez-propiedades';
import { estudioBrava } from './estudio-brava';

// AUTO-IMPORTS-ANCHOR

export const CARDS_REGISTRY: Record<string, BusinessCardData> = {
  [draValeriaMendez.slug]: draValeriaMendez,
  [martinezPropiedades.slug]: martinezPropiedades,
  [estudioBrava.slug]: estudioBrava,
  // AUTO-REGISTRY-ANCHOR
};

export const DEMO_CARDS: BusinessCardData[] = [
  draValeriaMendez,
  martinezPropiedades,
  estudioBrava,
];

export function getCardBySlug(slug: string | null): BusinessCardData | null {
  if (!slug) return null;
  return CARDS_REGISTRY[slug.toLowerCase()] ?? null;
}
