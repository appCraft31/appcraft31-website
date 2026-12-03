import { LANGS, type Lang } from './types';

/**
 * Page « humeur » : une question, six humeurs, et les jeux du studio rangés
 * en trois collections. Pensée pour les bios des réseaux sociaux.
 *
 * Comme la grille de Tinta, le chemin se traduit (`/humeur.html` en français,
 * `/<lang>/mood.html` ailleurs) ; `vercel.json` réécrit la forme courte.
 */
export function moodPath(lang: Lang): string {
  return lang === 'fr' ? '/humeur.html' : `/${lang}/mood.html`;
}

export function moodUrls(): Record<Lang, string> {
  return Object.fromEntries(LANGS.map((l) => [l, moodPath(l)])) as Record<Lang, string>;
}

export type CollectionId = 'logic' | 'cozy' | 'arcade';
export type MoodId = 'focus' | 'curious' | 'tired' | 'dreamy' | 'angry' | 'energy';

/** Les trois collections AppCraft, et leurs jeux (slugs de `lib/apps.ts`). */
export const COLLECTIONS: Record<CollectionId, { name: string; games: string[] }> = {
  logic: {
    name: 'AppCraft Logic',
    games: ['binero', 'tinta', 'zellige', 'zenkuro', 'sudoku', 'glyphe', 'ghosthunt'],
  },
  cozy: {
    name: 'AppCraft Cozy',
    games: ['glowmi', 'meliz', 'pixelcraft', 'capsulecollector', 'tengo'],
  },
  arcade: {
    name: 'AppCraft Arcade',
    games: ['perfectdemolition', 'elastichero', 'holdfire', 'orbis', 'vroomics'],
  },
};

/** Chaque humeur mène à une collection ; le premier jeu est mis en avant. */
export const MOODS: { id: MoodId; collection: CollectionId; order: string[] }[] = [
  { id: 'focus', collection: 'logic', order: ['binero', 'zenkuro', 'zellige', 'tinta', 'sudoku', 'glyphe', 'ghosthunt'] },
  { id: 'curious', collection: 'logic', order: ['glyphe', 'sudoku', 'ghosthunt', 'binero', 'tinta', 'zellige', 'zenkuro'] },
  { id: 'tired', collection: 'cozy', order: ['glowmi', 'meliz', 'pixelcraft', 'capsulecollector', 'tengo'] },
  { id: 'dreamy', collection: 'cozy', order: ['pixelcraft', 'capsulecollector', 'glowmi', 'meliz', 'tengo'] },
  { id: 'angry', collection: 'arcade', order: ['perfectdemolition', 'holdfire', 'elastichero', 'orbis', 'vroomics'] },
  { id: 'energy', collection: 'arcade', order: ['orbis', 'vroomics', 'elastichero', 'holdfire', 'perfectdemolition'] },
];
