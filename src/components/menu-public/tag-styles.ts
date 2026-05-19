import type { DishTag } from '@/data/sample-dishes';

/**
 * Visual tag → token mapping (no hex literals at the call site).
 * Foundation rule: use var(--color-*) tokens only.
 */
export const TAG_PILL_CLASSES: Readonly<Record<DishTag, string>> = {
  'high-protein':
    'bg-[color:var(--color-sport-orange)]/10 text-[color:var(--color-sport-orange-hot)] border-[color:var(--color-sport-orange)]/25',
  veggie:
    'bg-[color:var(--color-sage)]/25 text-[color:var(--color-forest-deep)] border-[color:var(--color-sage)]/45',
  vegan:
    'bg-[color:var(--color-forest)]/[0.08] text-[color:var(--color-forest)] border-[color:var(--color-forest)]/20',
  'low-carb':
    'bg-[color:var(--color-apricot)]/40 text-[color:var(--color-terracotta)] border-[color:var(--color-apricot)]',
  'gluten-free':
    'bg-[color:var(--color-terracotta)]/[0.12] text-[color:var(--color-terracotta)] border-[color:var(--color-terracotta)]/30',
  omega3:
    'bg-[color:var(--color-sage)]/15 text-[color:var(--color-forest)] border-[color:var(--color-sage)]/30',
  comfort:
    'bg-[color:var(--color-mist)]/60 text-[color:var(--color-ash)] border-[color:var(--color-fog)]/60',
};
