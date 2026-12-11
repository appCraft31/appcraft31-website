import type { AppCopy, Lang } from '@/lib/types';

/** Textes repris de l'ancienne page `apps/meliz.html`, déjà bilingue. */
const fr: AppCopy = {
  tagline: 'Mots mêlés pastel · iPhone, Android et navigateur',

  headline: {
    lead: 'Trouve les mots,',
    highlight: 'retrouve le calme.',
  },

  intro:
    'Mêliz est un jeu de mots mêlés au design tout en douceur. Trente thèmes colorés, trois niveaux de difficulté, et une expérience pensée pour que chaque partie soit un petit moment pour soi.',

  stats: [
    { value: '30', label: 'thèmes' },
    { value: '3', label: 'difficultés' },
    { value: '6', label: 'langues' },
    { value: '0 €', label: 'pour jouer' },
  ],

  sections: [
    {
      id: 'how-it-plays',
      kicker: 'Fonctionnalités',
      title: 'Pensé pour la détente, peaufiné pour le plaisir',
      body: 'Une mécanique simple, raffinée par des détails qui changent tout : haptiques, transitions douces, et un suivi de tes progrès.',
      items: [
        {
          title: 'Design pastel',
          body: 'Une palette douce et apaisante, des typos arrondies, et un mode sombre soigné pour les sessions du soir.',
        },
        {
          title: 'Chrono & score',
          body: 'Chaque partie est mesurée. Plus tu vas vite, plus tu marques. Tes meilleurs scores sont conservés par thème et par difficulté.',
        },
        {
          title: 'Indice à la demande',
          body: 'Bloqué·e ? Demande un indice et révèle une lettre d’un mot non trouvé pour relancer la dynamique.',
        },
        {
          title: 'Haptiques fines',
          body: 'Chaque sélection, chaque mot trouvé, chaque victoire est ponctué d’une vibration discrète.',
        },
        {
          title: 'En six langues',
          body: 'Joue en français, anglais, allemand, espagnol, italien ou portugais. Les banques de mots sont adaptées à chaque langue, pas seulement traduites.',
        },
        {
          title: 'Trente thèmes',
          body: 'Animaux, fruits, couleurs, sports, métiers, espace, pays, transports, musique — chaque thème puise dans sa propre banque de mots.',
        },
      ],
    },
    {
      id: 'gallery-device',
      title: 'La galerie',
    },
    {
      id: 'privacy',
      kicker: 'Vie privée',
      title: 'Ni compte ni e-mail',
      body: 'Ta progression reste sur ton téléphone, et le jeu ne te demande ni compte ni adresse e-mail : les classements passent par un pseudo anonyme. Le jeu est gratuit et financé par la publicité, avec un écran de consentement clair et révisable à tout moment.',
    },
    {
      id: 'faq',
      kicker: 'Questions fréquentes',
      title: 'Les mots mêlés avec Mêliz, en pratique',
    },
  ],

  faq: [
    {
      question: 'Qu’est-ce que Mêliz ?',
      answer:
        'Mêliz est un jeu de mots mêlés gratuit pour iPhone, iPad et Android, également jouable dans le navigateur sur appcraft31.app. Il faut retrouver des mots cachés dans une grille de lettres, sur 30 thèmes et en trois difficultés, de la grille de 8 × 8 lue de gauche à droite à celle de 15 × 15 où les mots courent dans les huit directions. Mêliz y ajoute un second jeu, le Labymel, où tous les mots forment une seule chaîne et où les lettres restantes répondent à une énigme, un mode histoire en chapitres et un défi du jour avec classement. Le jeu se joue hors ligne et sans compte, en six langues : français, anglais, allemand, espagnol, italien et portugais. Il s’adresse à qui cherche une pause calme, dans un design pastel avec mode sombre. Mêliz est financé par une publicité plein écran en fin de partie et par des vidéos facultatives ; un achat intégré retire ces publicités. Il est édité par AppCraft31, studio indépendant de Toulouse.',
    },
    {
      question: 'Mêliz est-il gratuit ?',
      answer:
        'Oui, Mêliz est gratuit à télécharger sur iPhone et sur Android. Le jeu est financé par une publicité plein écran en fin de partie, jamais pendant une grille et sans bannière, et par des vidéos facultatives qui rapportent des pièces. L’achat intégré « Retirer les publicités » supprime définitivement ces publicités plein écran ; des packs de 100, 300 ou 800 pièces sont aussi proposés pour les indices, passer un niveau ou débloquer un chapitre.',
    },
    {
      question: 'Peut-on jouer aux mots mêlés en ligne, sans rien installer ?',
      answer:
        'Oui : Mêliz existe en version web gratuite, jouable directement dans le navigateur sur appcraft31.app/play/meliz, sur ordinateur, tablette ou téléphone. Elle propose le défi du jour, neuf thèmes et trois difficultés, en français ou en anglais. Le Labymel et le mode histoire sont réservés aux applications iPhone et Android.',
    },
    {
      question: 'Quels thèmes et quelles difficultés propose Mêliz ?',
      answer:
        'Mêliz propose 30 thèmes, des animaux aux contes en passant par la cuisine, le cinéma ou l’espace, plus un thème de saison selon la période : Halloween, Noël, Saint-Valentin, Pâques ou été. Il y a trois difficultés : Facile (grille de 8 × 8, 6 mots, à lire de gauche à droite et de haut en bas), Moyen (12 × 12, 10 mots) et Difficile (15 × 15, 14 mots, dans les huit directions). Sur tablette, une grille XXL de 18 × 18 s’y ajoute.',
    },
    {
      question: 'Qu’est-ce que le Labymel ?',
      answer:
        'Le Labymel est le second jeu de Mêliz : tous les mots s’enchaînent en une seule chaîne, du départ marqué jusqu’à la case d’arrivée, en glissant de case en case, jamais en diagonale. Les lettres qui restent forment la réponse d’une énigme. Il se joue en niveaux, chapitre par chapitre, et en contre-la-montre.',
    },
    {
      question: 'Peut-on jouer à Mêliz hors ligne ?',
      answer:
        'Oui, Mêliz se joue sans connexion : les grilles sont créées sur le téléphone, en mode histoire, en mode libre, au Labymel comme au défi du jour. Seuls les classements demandent Internet ; hors ligne, un défi du jour réussi compte pour ta série mais n’est pas classé.',
    },
    {
      question: 'Faut-il créer un compte pour jouer à Mêliz ?',
      answer:
        'Non, Mêliz ne demande ni compte ni adresse e-mail. Les classements (défi du jour, étoiles, Labymel contre-la-montre) affichent un nom anonyme, sans lien avec ton identité, et réunissent les joueurs iPhone, iPad et Android.',
    },
  ],

  cta: {
    title: 'Une grille, tout de suite',
    body: 'Mêliz se joue sur iPhone, sur Android, et directement dans le navigateur — sans rien installer.',
  },

  meta: {
    title: 'Mêliz — jeu de mots mêlés gratuit (iPhone, Android et en ligne)',
    description:
      'Un jeu de mots mêlés au design pastel : trente thèmes, trois difficultés, chrono et scores conservés par thème. Jouable sur iPhone, Android et directement en ligne.',
  },

  chips: [],
};

const en: AppCopy = {
  tagline: 'Pastel word search · iPhone, Android and browser',

  headline: {
    lead: 'Find the words,',
    highlight: 'find your calm.',
  },

  intro:
    'Mêliz is a word search game with a soft pastel design, thirty colourful themes and three difficulty levels. Each round is meant as a short break you take for yourself.',

  stats: [
    { value: '30', label: 'themes' },
    { value: '3', label: 'difficulties' },
    { value: '6', label: 'languages' },
    { value: '£0', label: 'to play' },
  ],

  sections: [
    {
      id: 'how-it-plays',
      kicker: 'Features',
      title: 'A relaxing game, finished with care',
      body: 'The rules are simple. Haptics, soft transitions and a record of your progress make each round more pleasant to play.',
      items: [
        {
          title: 'Pastel design',
          body: 'A soft, soothing palette, rounded type, and a careful dark mode for evening sessions.',
        },
        {
          title: 'Timer & score',
          body: 'Every round is timed. The faster you go, the more you score. Your best scores are kept per theme and per difficulty.',
        },
        {
          title: 'Hints on demand',
          body: 'Stuck? Ask for a hint and reveal a letter of a word you have not found yet.',
        },
        {
          title: 'Fine haptics',
          body: 'A discreet vibration marks each selection, each word you find and each win.',
        },
        {
          title: 'In six languages',
          body: 'Play in French, English, German, Spanish, Italian or Portuguese. Each language has its own word bank, adapted to it rather than translated word for word.',
        },
        {
          title: 'Thirty themes',
          body: 'Each theme draws on its own word bank: animals, fruit, colours, sports, jobs, space, countries, transport, music and more.',
        },
      ],
    },
    {
      id: 'gallery-device',
      title: 'The gallery',
    },
    {
      id: 'privacy',
      kicker: 'Privacy',
      title: 'No account, no email',
      body: 'Your progress stays on your phone, and the game never asks for an account or an email address: leaderboards use an anonymous nickname. The game is free and ad-funded, with a clear consent screen you can revisit at any time.',
    },
    {
      id: 'faq',
      kicker: 'FAQ',
      title: 'Word search with Mêliz, in practice',
    },
  ],

  faq: [
    {
      question: 'What is Mêliz?',
      answer:
        'Mêliz is a free word search game for iPhone, iPad and Android, which can also be played in the browser at appcraft31.app. You find words hidden in a grid of letters, across 30 themes and three difficulty levels, from an 8 × 8 grid read left to right to a 15 × 15 grid where words run in all eight directions. Mêliz adds a second game, Labymel, where all the words form a single chain and the leftover letters answer a riddle, as well as a story mode in chapters and a daily challenge with a leaderboard. The game works offline and without an account, in six languages: French, English, German, Spanish, Italian and Portuguese. It is made for anyone looking for a calm break, with a pastel design and a dark mode. Mêliz is funded by a full-screen ad at the end of a round and by optional videos; an in-app purchase removes those ads. It is published by AppCraft31, an independent studio based in Toulouse, France.',
    },
    {
      question: 'Is Mêliz free?',
      answer:
        'Yes, Mêliz is free to download on iPhone and Android. The game is funded by a full-screen ad at the end of a round, never during a grid and with no banner ads, and by optional videos that earn coins. The “Remove ads” in-app purchase removes those full-screen ads for good; packs of 100, 300 or 800 coins are also offered for hints, skipping a level or unlocking a chapter.',
    },
    {
      question: 'Can I play word search online without installing anything?',
      answer:
        'Yes: Mêliz has a free web version you can play straight in the browser at appcraft31.app/play/meliz, on a computer, tablet or phone. It offers the daily challenge, nine themes and three difficulty levels, in French or English. Labymel and story mode are only in the iPhone and Android apps.',
    },
    {
      question: 'What themes and difficulty levels does Mêliz have?',
      answer:
        'Mêliz has 30 themes, from animals to fairy tales by way of the kitchen, movies and space, plus a seasonal theme depending on the time of year: Halloween, Christmas, Valentine’s Day, Easter or summer. There are three difficulty levels: Easy (8 × 8 grid, 6 words, read left to right and top to bottom), Medium (12 × 12, 10 words) and Hard (15 × 15, 14 words, in all eight directions). On tablets, an 18 × 18 XXL grid is added.',
    },
    {
      question: 'What is Labymel?',
      answer:
        'Labymel is Mêliz’s second game: all the words link up into a single chain, from the marked start to the finish square, sliding from square to square, never diagonally. The letters left over spell the answer to a riddle. It is played level by level, chapter by chapter, and against the clock.',
    },
    {
      question: 'Can I play Mêliz offline?',
      answer:
        'Yes, Mêliz works without a connection: grids are created on the phone, in story mode, free play, Labymel and the daily challenge alike. Only the leaderboards need the internet; offline, a completed daily challenge still counts towards your streak but is not ranked.',
    },
    {
      question: 'Do I need an account to play Mêliz?',
      answer:
        'No, Mêliz never asks for an account or an email address. Leaderboards (daily challenge, stars, Labymel against the clock) show an anonymous name with no link to your identity, and bring together players on iPhone, iPad and Android.',
    },
  ],

  cta: {
    title: 'One grid, right now',
    body: 'Mêliz runs on iPhone and Android, and straight in the browser with nothing to install.',
  },

  meta: {
    title: 'Mêliz — free word search game (iPhone, Android and online)',
    description:
      'A pastel word search game: thirty themes, three difficulties, timer and scores kept per theme. Playable on iPhone, Android and directly online.',
  },

  chips: [],
};

export const pageCopy: Partial<Record<Lang, AppCopy>> = { fr, en };
