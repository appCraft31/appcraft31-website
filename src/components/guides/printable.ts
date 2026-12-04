/** Partagé entre la page (serveur) et le générateur (client). */

export interface PrintablePuzzle {
  size: number;
  givens: number[];
  solution: number[];
}

/** Tailles proposées, et difficulté du moteur de Binero qui les produit. */
export const PRINTABLE_SIZES: { size: number; difficulty: string }[] = [
  { size: 6, difficulty: 'initiation' },
  { size: 8, difficulty: 'facile' },
  { size: 10, difficulty: 'moyen' },
  { size: 12, difficulty: 'difficile' },
  { size: 14, difficulty: 'expert' },
];

