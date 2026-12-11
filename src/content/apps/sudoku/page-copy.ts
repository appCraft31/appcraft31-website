import type { AppCopy, Lang } from '@/lib/types';

/**
 * Textes repris de l'ancienne page `apps/sudoku.html`.
 * Les cinq variantes et leur rotation sont celles du code du jeu.
 *
 * Relus le 3 décembre 2026 sur la 2.0 (Unity, `~/StudioProjects/Multistore/sudoku/unity`) :
 * plus d'archive ni de carnet de tampons à l'accueil, plus de partie libre
 * (`HomePage.cs`) ; niveaux sans fin, les 500 premiers pré-générés
 * (`Core/Domain/Levels.cs`) ; classements Unity sous session anonyme ;
 * AdMob (interstitiel, vidéo contre un indice) et un achat « Sans publicité »
 * (`Core/Services/Ads.cs`, `Purchases.cs`) ; Firebase Analytics sans
 * interrupteur (`unity/Docs/confidentialite-stores.md`) ; 14 langues
 * (`Resources/strings.json`).
 */
const fr: AppCopy = {
  tagline: 'Un journal de grilles · iOS et Android',

  headline: {
    lead: 'Chaque matin, une grille.',
    highlight: 'Et chaque matin, une règle différente.',
  },

  intro:
    'Un défi quotidien numéroté comme une édition de journal — la même grille pour tous les joueurs, partout, le même jour. Cinq variantes se relaient au fil des éditions, et la difficulté suit le rythme de la semaine : accessible en début de semaine, corsée le week-end. Une carte de règle claire s’affiche avant chaque variante, pour que les règles exotiques restent accessibles à tous.',

  stats: [
    { value: '5', label: 'variantes' },
    { value: '∞', label: 'niveaux à enchaîner' },
    { value: '1', label: 'grille par jour' },
    { value: '0', label: 'compte requis' },
  ],

  sections: [
    {
      id: 'rules',
      kicker: 'La rotation',
      title: 'Cinq façons de remplir une grille',
      body: 'Une carte de règle s’affiche avant chaque variante : rien n’est supposé connu.',
      items: [
        { title: 'Édition 1 · Classique', body: 'Le sudoku que vous connaissez.' },
        { title: 'Édition 2 · Sudoku X', body: 'Les diagonales comptent aussi.' },
        { title: 'Édition 3 · Killer', body: 'Des cages qui s’additionnent.' },
        { title: 'Édition 4 · Irrégulier', body: 'Des régions aux formes libres.' },
        { title: 'Édition 5 · Thermomètre', body: 'Des chiffres qui croissent le long du tube.' },
      ],
    },
    {
      id: 'features',
      kicker: 'Ce qui fait revenir',
      title: 'Un rendez-vous, pas une réserve de grilles',
      items: [
        {
          title: 'Les niveaux',
          body: 'Une suite de niveaux sans fin, la même pour tous : la règle change d’un niveau à l’autre et la difficulté monte par paliers. Le total de vos points vous place au classement mondial.',
        },
        {
          title: 'Les rangs',
          body: 'D’Apprenti à Rédacteur en chef — ils ne redescendent jamais, même le jour où la série se brise.',
        },
        {
          title: 'Les classements',
          body: 'Chaque défi du jour a son classement, remis à zéro à minuit UTC, et une bonne place rapporte des indices. Un nom de joueur vous est attribué d’office ; il se change dans les paramètres.',
        },
        {
          title: 'Le partage en emojis',
          body: 'Un résumé de partie copié en un geste, à partager où bon vous semble — sans rien divulgâcher.',
        },
        {
          title: 'Trois cœurs, des indices',
          body: 'Chaque erreur coûte un cœur sur les trois de la grille. Notes au crayon, gomme et annulation ; trois indices offerts au départ, d’autres contre une vidéo ou une place au classement du défi.',
        },
        {
          title: 'Le confort',
          body: 'Sauvegarde automatique, mode sombre, clavier physique pris en charge, VoiceOver soigné case par case.',
        },
      ],
    },
    {
      id: 'gallery-stack',
      title: 'À la une',
    },
    {
      id: 'privacy',
      kicker: 'Vie privée',
      title: 'Aucun compte à créer, rien à configurer',
      body: 'Les grilles sont sur votre appareil et la partie se joue même sans connexion. Les classements passent par une session anonyme de Unity, avec un nom de joueur généré au hasard et modifiable. La connexion sert aussi aux publicités (Google AdMob) et à des statistiques d’usage (Firebase Analytics).',
    },
    {
      id: 'faq',
      kicker: 'Questions fréquentes',
      title: 'Le Sudoku du jour, en pratique',
    },
  ],

  faq: [
    {
      question: 'Qu’est-ce que Le Sudoku du jour ?',
      answer:
        'Le Sudoku du jour est un jeu de sudoku pour iPhone, iPad et Android, édité par AppCraft31, studio indépendant de Toulouse. Il est mis en page comme un journal : chaque jour paraît une édition numérotée, avec la même grille pour tous les joueurs, et sa règle change d’un jour à l’autre parmi cinq variantes — classique, sudoku X, killer, irrégulier et thermomètre. La difficulté suit la semaine, facile le lundi et le mardi, difficile le week-end, et une carte de règle s’affiche avant chaque variante. À côté du défi du jour, une suite de niveaux sans fin mêle les cinq règles, avec des classements, des rangs et des indices. Le jeu s’adresse aux amateurs de sudoku comme à ceux qui veulent découvrir ses variantes. Il est gratuit, financé par la publicité, avec un achat unique « Sans publicité » ; il se joue sans compte, même hors connexion, en 14 langues.',
    },
    {
      question: 'Le Sudoku du jour est-il gratuit ?',
      answer:
        'Oui. Le Sudoku du jour est gratuit sur l’App Store et Google Play, et financé par la publicité : une annonce entre deux grilles, jamais pendant une partie ni avant le défi du jour. Un achat unique, « Sans publicité », retire les annonces ; les indices proposés contre une vidéo sont alors offerts directement.',
    },
    {
      question: 'Quelles sont les variantes du Sudoku du jour ?',
      answer:
        'Le Sudoku du jour fait tourner cinq règles : le classique, le sudoku X où les deux diagonales comptent aussi, le killer et ses cages dont la somme est donnée, l’irrégulier aux régions de forme libre, et le thermomètre, où les chiffres croissent le long de chaque tube.',
    },
    {
      question: 'Peut-on jouer au Sudoku du jour hors ligne ?',
      answer:
        'Oui. Le Sudoku du jour se joue sans connexion, défi du jour compris, car les grilles sont produites sur l’appareil. Seuls les classements demandent Internet ; un résultat obtenu hors ligne y est envoyé à la connexion suivante.',
    },
    {
      question: 'Faut-il créer un compte pour jouer au Sudoku du jour ?',
      answer:
        'Non. Le Sudoku du jour se joue sans inscription : les classements passent par une session anonyme de Unity, avec un nom de joueur généré au hasard, modifiable dans les paramètres.',
    },
    {
      question: 'Peut-on rejouer un défi passé du Sudoku du jour ?',
      answer:
        'Non. Depuis la version 2.0, Le Sudoku du jour ne garde plus d’archive : chaque défi ne se joue que le jour de sa parution, jusqu’à minuit UTC. Les niveaux, eux, restent disponibles à tout moment.',
    },
  ],

  cta: {
    title: 'La première édition est parue',
    body: 'Le Sudoku du jour paraît sur l’App Store et Google Play. Nos autres jeux de logique vous attendent aussi.',
  },

  meta: {
    title: 'Le Sudoku du jour — une règle différente chaque jour',
    description:
      'Un défi de sudoku quotidien dont la variante change chaque jour : classique, X, killer, irrégulier, thermomètre. Niveaux sans fin, classements, rangs — sans compte, jouable hors connexion.',
  },

  chips: [],
};

const en: AppCopy = {
  tagline: 'A newspaper of grids · iOS and Android',

  headline: {
    lead: 'Every morning, a grid.',
    highlight: 'And every morning, a different rule.',
  },

  intro:
    'A daily challenge numbered like a newspaper edition, with the same grid for every player, everywhere, on a given day. Five variants take turns across editions, and difficulty follows the week: gentle on Monday, harder at the weekend. A rule card appears before each variant, so players who have never met the less common rules can still follow them.',

  stats: [
    { value: '5', label: 'variants' },
    { value: '∞', label: 'levels to play through' },
    { value: '1', label: 'grid a day' },
    { value: '0', label: 'account needed' },
  ],

  sections: [
    {
      id: 'rules',
      kicker: 'The rotation',
      title: 'Five ways to fill a grid',
      body: 'A rule card appears before each variant, so you don’t need to know the rules beforehand.',
      items: [
        { title: 'Edition 1 · Classic', body: 'The sudoku you already know.' },
        { title: 'Edition 2 · Sudoku X', body: 'The diagonals count too.' },
        { title: 'Edition 3 · Killer', body: 'Cages that add up.' },
        { title: 'Edition 4 · Irregular', body: 'Regions with free-form shapes.' },
        { title: 'Edition 5 · Thermometer', body: 'Digits that grow along the tube.' },
      ],
    },
    {
      id: 'features',
      kicker: 'What brings you back',
      title: 'A grid to come back to every day',
      items: [
        {
          title: 'Levels',
          body: 'An endless run of levels, the same for everyone: the rule changes from one level to the next and the difficulty climbs in steps. Your total score places you on the world leaderboard.',
        },
        {
          title: 'Ranks',
          body: 'Ranks run from Apprentice to Editor-in-chief and never go back down, even on the day your streak breaks.',
        },
        {
          title: 'Leaderboards',
          body: 'Every daily challenge has its own leaderboard, reset at midnight UTC, and a good place earns you hints. A player name is assigned to you from the start; you can change it in the settings.',
        },
        {
          title: 'Emoji sharing',
          body: 'Copy a summary of your game in one tap and share it wherever you like, without giving the grid away.',
        },
        {
          title: 'Three hearts, some hints',
          body: 'Each mistake costs one of the grid’s three hearts. You get pencil notes, an eraser and undo, three hints to start with, and more for watching a video or placing on the daily leaderboard.',
        },
        {
          title: 'Comfort',
          body: 'Autosave, dark mode, hardware keyboard support, and VoiceOver support refined cell by cell.',
        },
      ],
    },
    {
      id: 'gallery-stack',
      title: 'Front page',
    },
    {
      id: 'privacy',
      kicker: 'Privacy',
      title: 'No account to create, nothing to configure',
      body: 'The grids are on your device and you can play with no connection. Leaderboards go through an anonymous Unity session, with a randomly generated player name you can change. The connection is also used for ads (Google AdMob) and usage statistics (Firebase Analytics).',
    },
    {
      id: 'faq',
      kicker: 'FAQ',
      title: 'Le Sudoku du jour, in practice',
    },
  ],

  faq: [
    {
      question: 'What is Le Sudoku du jour?',
      answer:
        'Le Sudoku du jour (“the daily sudoku”) is a sudoku game for iPhone, iPad and Android, published by AppCraft31, an independent studio based in Toulouse, France. It is laid out like a newspaper: every day brings a numbered edition, with the same grid for every player, and its rule changes from one day to the next among five variants: classic, Sudoku X, killer, irregular and thermometer. Difficulty follows the week, easy on Monday and Tuesday, hard at the weekend, and a rule card appears before each variant. Alongside the daily challenge, an endless run of levels mixes all five rules, with leaderboards, ranks and hints. The game suits sudoku regulars as well as players who want to discover its variants. It is free, funded by ads, with a single “No ads” purchase; it plays without an account, even offline, in 14 languages.',
    },
    {
      question: 'Is Le Sudoku du jour free?',
      answer:
        'Yes. Le Sudoku du jour is free on the App Store and Google Play, and funded by ads: one ad between two grids, never during a game and never before the daily challenge. A single “No ads” purchase removes them; hints offered for a video are then given directly.',
    },
    {
      question: 'What variants does Le Sudoku du jour offer?',
      answer:
        'Le Sudoku du jour rotates five rules: classic, Sudoku X where both diagonals count too, killer with cages whose sum is given, irregular with free-form regions, and thermometer, where digits increase along each tube.',
    },
    {
      question: 'Can I play Le Sudoku du jour offline?',
      answer:
        'Yes. Le Sudoku du jour plays without a connection, daily challenge included, because the grids are produced on the device. Only the leaderboards need the internet; a result earned offline is sent at the next connection.',
    },
    {
      question: 'Do I need an account to play Le Sudoku du jour?',
      answer:
        'No. Le Sudoku du jour needs no sign-up: leaderboards go through an anonymous Unity session, with a randomly generated player name you can change in the settings.',
    },
    {
      question: 'Can I replay a past challenge in Le Sudoku du jour?',
      answer:
        'No. Since version 2.0, Le Sudoku du jour no longer keeps an archive: each challenge can only be played on its day, until midnight UTC. Levels, on the other hand, are available at any time.',
    },
  ],

  cta: {
    title: 'The first edition is out',
    body: 'Le Sudoku du jour is on the App Store and Google Play. Our other logic games are waiting too.',
  },

  meta: {
    title: 'Le Sudoku du jour — a different rule every day',
    description:
      'A daily sudoku challenge whose variant changes each day: classic, X, killer, irregular, thermometer. Endless levels, leaderboards and ranks. No account, playable offline.',
  },

  chips: [],
};

export const pageCopy: Partial<Record<Lang, AppCopy>> = { fr, en };
