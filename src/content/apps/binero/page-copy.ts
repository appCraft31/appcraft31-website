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
    {
      id: 'faq',
      kicker: 'Questions fréquentes',
      title: 'Le Takuzu sur mobile, en pratique',
    },
  ],

  faq: [
    {
      question: 'Qu’est-ce que Binero ?',
      answer:
        'Binero est un jeu de logique pour iPhone, iPad et Android, édité par AppCraft31, studio indépendant de Toulouse. C’est un Takuzu, aussi appelé Binairo ou sudoku binaire : on remplit une grille de 0 et de 1 par pure déduction, sans rien deviner. Trois contraintes suffisent : jamais plus de deux chiffres identiques côte à côte, autant de 0 que de 1 sur chaque ligne et chaque colonne, et toutes les lignes comme toutes les colonnes différentes. Le mode histoire enchaîne des niveaux sans fin, du 6×6 au 14×14, avec une difficulté qui s’ajuste au joueur. Chaque jour, trois défis communs à tous — Facile 6×6, Normal 10×10, Expert 14×14 — ont leur propre classement. Le jeu s’adresse aux amateurs de sudoku et de casse-tête au calme ; il se joue hors ligne et sans inscription, et aussi dans le navigateur. Binero est gratuit et financé par la publicité ; l’achat intégré « mode libre » permet de choisir la difficulté et supprime les publicités entre les grilles.',
    },
    {
      question: 'Binero est-il gratuit ?',
      answer:
        'Oui. Binero est gratuit à télécharger sur iOS et Android, et financé par la publicité. Un seul achat intégré, le « mode libre », permet de choisir la difficulté des grilles et supprime les publicités entre les grilles ; des vidéos facultatives rapportent 50 pièces, qui servent à acheter des indices.',
    },
    {
      question: 'Quelle différence entre Takuzu, Binairo et Binero ?',
      answer:
        'Aucune : Takuzu, Binairo et Binero sont trois noms du même casse-tête logique, qu’on appelle aussi sudoku binaire. On remplit une grille de 0 et de 1 en suivant les mêmes règles ; l’app Binero en propose du 6×6 au 14×14.',
    },
    {
      question: 'Quelles sont les règles du Binero ?',
      answer:
        'Au Binero, on remplit chaque case d’un 0 ou d’un 1 en respectant trois contraintes : jamais plus de deux 0 ou deux 1 côte à côte, autant de 0 que de 1 sur chaque ligne et chaque colonne, et toutes les lignes — comme toutes les colonnes — différentes. Chaque grille se résout par pure déduction, jamais au hasard.',
    },
    {
      question: 'Peut-on jouer à Binero hors ligne ?',
      answer:
        'Oui. Binero se joue sans connexion, car les grilles sont générées sur l’appareil. Seul le classement du jour demande Internet.',
    },
    {
      question: 'Faut-il créer un compte pour jouer à Binero ?',
      answer:
        'Non, Binero se joue sans inscription. Le classement du jour passe par un compte anonyme de Unity, créé automatiquement avec un pseudo tiré au hasard ; sur iPhone et iPad, votre niveau va à Game Center.',
    },
    {
      question: 'Sur quels appareils peut-on jouer à Binero ?',
      answer:
        'Binero est disponible sur iPhone et iPad (App Store) et sur Android (Google Play). Une version se joue aussi directement dans le navigateur, sur appcraft31.app, sans téléchargement ni inscription.',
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
    'Binero, also known as Takuzu or Binairo, is a relaxing puzzle in the spirit of sudoku, played with binary digits. The rules take a minute to learn, and a grid can keep you thinking for a long while. You fill it with 0s and 1s by deduction alone, without ever having to guess.',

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
      title: 'Four rules to learn',
      items: [
        { title: '1 · Tap a cell', body: 'Cycle through empty → 0 → 1.' },
        { title: '2 · Never three alike', body: 'No more than two identical digits side by side.' },
        { title: '3 · As many 0s as 1s', body: 'On every row and on every column.' },
        { title: '4 · Unique lines', body: 'No two rows are the same, and no two columns either.' },
      ],
    },
    {
      id: 'features',
      kicker: 'What is inside',
      title: 'What the game includes',
      items: [
        { title: 'Story mode', body: 'Endless levels of gently rising difficulty, from 6×6 to 14×14.' },
        {
          title: 'Daily challenges',
          body: 'Three grids every day, the same for everyone: Easy 6×6, Normal 10×10, Expert 14×14. Your first time goes into the daily leaderboard, and every participant earns coins according to their rank.',
        },
        {
          title: 'Adaptive difficulty',
          body: 'The game adjusts the grids to your level so they stay just within your reach.',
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
    {
      id: 'faq',
      kicker: 'FAQ',
      title: 'Takuzu on mobile, in practice',
    },
  ],

  faq: [
    {
      question: 'What is Binero?',
      answer:
        'Binero is a logic game for iPhone, iPad and Android, published by AppCraft31, an independent studio based in Toulouse, France. It is a Takuzu, also known as Binairo or binary sudoku: you fill a grid with 0s and 1s by pure deduction, never needing to guess. Three constraints are enough: never more than two identical digits side by side, as many 0s as 1s on every row and every column, and no two rows or two columns alike. Story mode has endless levels, from 6×6 to 14×14, with a difficulty that adjusts to the player. Every day, three challenges shared by all players (Easy 6×6, Normal 10×10, Expert 14×14) have their own leaderboard. The game is aimed at sudoku players and anyone who likes quiet puzzles; it plays offline with no sign-up, and in the browser too. Binero is free and funded by advertising; the “free mode” in-app purchase lets you choose the difficulty and removes the ads between grids.',
    },
    {
      question: 'Is Binero free?',
      answer:
        'Yes. Binero is free to download on iOS and Android, and funded by advertising. A single in-app purchase, “free mode”, lets you choose the difficulty of your grids and removes the ads between grids; optional videos earn 50 coins, which you spend on hints.',
    },
    {
      question: 'What is the difference between Takuzu, Binairo and Binero?',
      answer:
        'None: Takuzu, Binairo and Binero are three names for the same logic puzzle, also called binary sudoku. You fill a grid with 0s and 1s following the same rules; the Binero app offers grids from 6×6 to 14×14.',
    },
    {
      question: 'What are the rules of Binero?',
      answer:
        'In Binero, you fill every cell with a 0 or a 1 under three constraints: never more than two 0s or two 1s side by side, as many 0s as 1s on every row and every column, and no two rows or two columns alike. Every grid can be solved by deduction alone, without guessing.',
    },
    {
      question: 'Can I play Binero offline?',
      answer:
        'Yes. Binero plays with no connection, because grids are generated on the device. Only the daily leaderboard needs the internet.',
    },
    {
      question: 'Do I need an account to play Binero?',
      answer:
        'No, Binero needs no sign-up. The daily leaderboard uses an anonymous Unity account, created automatically with a randomly picked nickname; on iPhone and iPad, your level goes to Game Center.',
    },
    {
      question: 'Which devices can I play Binero on?',
      answer:
        'Binero is available on iPhone and iPad (App Store) and on Android (Google Play). A version can also be played right in your browser, on appcraft31.app, with no download or sign-up.',
    },
  ],

  cta: {
    title: 'Ready for today’s grid?',
    body: 'Download Binero and start with a 6×6 grid.',
  },

  meta: {
    title: 'Binero — Takuzu and Binairo, logic in black and white',
    description:
      'Fill the grid with 0s and 1s by pure deduction: endless levels from 6×6 to 14×14, three daily challenges and their leaderboard, on iOS and Android.',
  },

  chips: [],
};

export const pageCopy: Partial<Record<Lang, AppCopy>> = { fr, en };
