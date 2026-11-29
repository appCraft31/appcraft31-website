import type { AppCopy, Lang } from '@/lib/types';

/**
 * Textes repris de l'ancienne page `apps/binero.html`, relus le 29 novembre
 * 2026 contre la 2.3.1 Unity (`Multistore/binero/binero_Unity`, commit
 * c43c5f6), en ligne sur iOS et Android : histoire de 6×6 à 14×14
 * (`Core/Difficulty.cs`), trois défis par jour — Facile 6×6, Normal 10×10,
 * Expert 14×14 — et leur classement du jour par système (`Core/DailyChallenge.cs`,
 * `App/Services/DailyBoard.cs`), Game Center pour le niveau atteint seulement
 * (`Leaderboards.LevelBoard`, iOS), mode libre payant (`StoreService`).
 */
const fr: AppCopy = {
  tagline: 'Takuzu · Binairo · iOS et Android',

  headline: {
    lead: 'La logique',
    highlight: 'en noir et blanc.',
  },

  intro:
    'Le Binero — aussi appelé Takuzu ou Binairo — c’est la détente du sudoku, mais en binaire : des règles limpides et des grilles qui occupent l’esprit pendant des heures. Remplissez la grille de 0 et de 1 par pure déduction, jamais au hasard.',

  stats: [
    { value: '∞', label: 'niveaux' },
    { value: '6×6 → 14×14', label: 'tailles de grille' },
    { value: '3', label: 'défis par jour' },
    { value: '4', label: 'règles' },
  ],

  sections: [
    {
      id: 'rules',
      kicker: 'En 30 secondes',
      title: 'Quatre règles, mille combinaisons',
      items: [
        { title: '1 · Touchez une case', body: 'Alternez vide → 0 → 1.' },
        {
          title: '2 · Jamais trois pareils',
          body: 'Pas plus de deux mêmes chiffres côte à côte.',
        },
        {
          title: '3 · Autant de 0 que de 1',
          body: 'Sur chaque ligne et sur chaque colonne.',
        },
        {
          title: '4 · Lignes uniques',
          body: 'Toutes les lignes — et toutes les colonnes — diffèrent.',
        },
      ],
    },
    {
      id: 'features',
      kicker: 'Au programme',
      title: 'Tout pour muscler votre logique',
      items: [
        {
          title: 'Mode histoire',
          body: 'Des niveaux sans fin à la difficulté qui monte en douceur, du 6×6 au 14×14.',
        },
        {
          title: 'Défis du jour',
          body: 'Trois grilles chaque jour, les mêmes pour tous : Facile 6×6, Normal 10×10, Expert 14×14. Votre premier temps entre au classement du jour, et chaque participant gagne des pièces selon son rang.',
        },
        {
          title: 'Difficulté adaptative',
          body: 'Le jeu s’ajuste à votre niveau pour rester juste à votre limite.',
        },
        { title: 'Classement mondial', body: 'Le classement du jour sur iOS comme sur Android, et votre niveau atteint via Game Center sur iPhone et iPad.' },
        { title: 'Hors-ligne', body: 'Jouez partout, sans inscription : seul le classement du jour demande une connexion.' },
        {
          title: 'Indices & aide',
          body: 'Un coup de pouce quand vous bloquez, et le repérage des erreurs.',
        },
      ],
    },
    {
      id: 'privacy',
      kicker: 'Vie privée',
      title: 'Sans inscription',
      body: 'Les grilles se génèrent sur l’appareil et le jeu se joue sans connexion. Le classement du jour passe par un compte anonyme de Unity, avec un pseudo tiré au hasard ; sur iPhone et iPad, votre niveau va à Game Center. Le jeu est gratuit grâce à la publicité et envoie des statistiques d’usage à Firebase et à Unity. Le détail des SDK figure dans la politique de confidentialité.',
    },
  ],

  cta: {
    title: 'Prêt à relever la grille du jour ?',
    body: 'Téléchargez Binero et entraînez votre cerveau, une grille à la fois.',
  },

  meta: {
    title: 'Binero — Takuzu et Binairo, la logique en noir et blanc',
    description:
      'Remplissez la grille de 0 et de 1 par pure déduction : des niveaux sans fin du 6×6 au 14×14, trois défis par jour et leur classement, sur iOS et Android.',
  },

  chips: [],
};

const en: AppCopy = {
  tagline: 'Takuzu · Binairo · iOS and Android',

  headline: {
    lead: 'Logic',
    highlight: 'in black and white.',
  },

  intro:
    'Binero — also known as Takuzu or Binairo — is the calm of sudoku, in binary: crystal-clear rules and grids that keep the mind busy for hours. Fill the grid with 0s and 1s by pure deduction, never by guessing.',

  stats: [
    { value: '∞', label: 'levels' },
    { value: '6×6 → 14×14', label: 'grid sizes' },
    { value: '3', label: 'daily challenges' },
    { value: '4', label: 'rules' },
  ],

  sections: [
    {
      id: 'rules',
      kicker: 'In 30 seconds',
      title: 'Four rules, a thousand combinations',
      items: [
        { title: '1 · Tap a cell', body: 'Cycle through empty → 0 → 1.' },
        { title: '2 · Never three alike', body: 'No more than two identical digits side by side.' },
        { title: '3 · As many 0s as 1s', body: 'On every row and on every column.' },
        { title: '4 · Unique lines', body: 'Every row — and every column — differs from the others.' },
      ],
    },
    {
      id: 'features',
      kicker: 'What is inside',
      title: 'Everything to sharpen your logic',
      items: [
        { title: 'Story mode', body: 'Endless levels of gently rising difficulty, from 6×6 to 14×14.' },
        {
          title: 'Daily challenges',
          body: 'Three grids every day, the same for everyone: Easy 6×6, Normal 10×10, Expert 14×14. Your first time goes into the daily leaderboard, and every participant earns coins according to their rank.',
        },
        {
          title: 'Adaptive difficulty',
          body: 'The game adjusts to your level to stay right at your limit.',
        },
        { title: 'Global leaderboard', body: 'The daily leaderboard on iOS and Android alike, and your level reached through Game Center on iPhone and iPad.' },
        { title: 'Offline', body: 'Play anywhere, with no sign-up: only the daily leaderboard needs a connection.' },
        { title: 'Hints & help', body: 'A nudge when you are stuck, and error spotting.' },
      ],
    },
    {
      id: 'privacy',
      kicker: 'Privacy',
      title: 'No sign-up',
      body: 'Grids are generated on the device and the game runs with no connection. The daily leaderboard uses an anonymous Unity account, with a randomly picked nickname; on iPhone and iPad, your level goes to Game Center. The game is free thanks to advertising and sends usage statistics to Firebase and Unity. The full SDK list is in the privacy policy.',
    },
  ],

  cta: {
    title: 'Ready for today’s grid?',
    body: 'Download Binero and train your brain, one grid at a time.',
  },

  meta: {
    title: 'Binero — Takuzu and Binairo, logic in black and white',
    description:
      'Fill the grid with 0s and 1s by pure deduction: endless levels from 6×6 to 14×14, three daily challenges and their leaderboard, on iOS and Android.',
  },

  chips: [],
};

export const pageCopy: Partial<Record<Lang, AppCopy>> = { fr, en };
