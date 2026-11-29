import type { AppCopy, Lang } from '@/lib/types';

/**
 * Textes repris de l'ancienne page `apps/motfleche.html`.
 *
 * Relus le 29 novembre 2026 pour la 2.5.3 publiée
 * (`~/StudioProjects/AppStore/mot_fleche/mot_fleche_ios`) : app iPhone et iPad
 * (`TARGETED_DEVICE_FAMILY = "1,2"`), 17 thèmes à débloquer avec les étoiles
 * en plus du Classique (`Models/WordTheme.swift`, `StatsManager.purchaseTheme`),
 * 7 256 mots (`Resources/words.json`), quatre modes (`Models/GameMode.swift` :
 * classique en 3 difficultés, grille du jour, contre-la-montre, marathon),
 * Firebase Analytics et Crashlytics (`Services/Telemetry.swift`).
 */
const fr: AppCopy = {
  tagline: 'Édition censurée · iPhone et iPad',

  headline: {
    lead: 'Des mots fléchés comme avant,',
    highlight: 'mais en mieux.',
  },

  intro:
    'Déchiffrez les mots interdits. Des grilles classiques au style vintage, des thèmes insolites à débloquer et des indices pour ne jamais rester bloqué. Une case, une lettre. Un mot, une définition. Partie libre en trois difficultés, grille du jour, contre-la-montre ou marathon. Pas de compte à créer, pas de connexion requise.',

  stats: [
    { value: '100 %', label: 'de grille à remplir' },
    { value: '17', label: 'thèmes à débloquer' },
    { value: '0', label: 'compte à créer' },
    { value: '1952', label: 'l’édition' },
  ],

  sections: [
    {
      id: 'rules',
      kicker: 'Le principe',
      title: 'Trois gestes, et la grille se remplit',
      items: [
        {
          title: '1 · Lisez la définition',
          body: 'Chaque case de départ contient une définition et une flèche indiquant la direction du mot à trouver.',
        },
        {
          title: '2 · Tapez les lettres',
          body: 'Sélectionnez une case vide et composez le mot lettre par lettre. Les mots croisés confirment ou infirment vos réponses.',
        },
        {
          title: '3 · Remplissez la grille',
          body: 'Complétez 100 % de la grille pour finir la partie. Votre score augmente à chaque mot trouvé.',
        },
      ],
    },
    {
      id: 'features',
      kicker: 'Thèmes',
      title: 'Des univers, plus de 7 000 mots',
      body: 'Commencez avec le Classique, puis débloquez avec vos étoiles dix-sept thèmes : Nature, Animaux, Cuisine, Espace, mais aussi Sport, Cinéma & Séries, Années 50, Métiers…',
      items: [
        {
          title: 'Classique',
          body: 'Dictionnaire général, vocabulaire varié et définitions intemporelles.',
        },
        { title: 'Nature', body: 'Forêts, montagnes, océans — le monde naturel en définitions.' },
        { title: 'Animaux', body: 'Du domestique au sauvage, toute la faune à portée de doigt.' },
        { title: 'Cuisine', body: 'Saveurs et recettes du monde entier à déchiffrer.' },
        { title: 'Espace', body: 'Étoiles et galaxies — l’infini condensé en grilles.' },
      ],
    },
    {
      id: 'gallery-stack',
      title: 'Les grilles',
    },
    {
      id: 'privacy',
      kicker: 'Vie privée',
      title: 'Gratuit, financé par la publicité',
      body: 'Aucun compte à créer et aucune connexion nécessaire pour jouer. Le jeu est gratuit et financé par la publicité, et il envoie des statistiques d’usage et des rapports de plantage (Firebase) ; le détail des SDK et du consentement figure dans la politique de confidentialité.',
    },
  ],

  cta: {
    title: 'Une grille vous attend',
    body: 'Mots Fléchés Rétro est disponible gratuitement sur l’App Store, pour iPhone et iPad.',
  },

  meta: {
    title: 'Mots Fléchés — édition censurée, au style vintage',
    description:
      'Des mots fléchés au style vintage : définitions et flèches, thèmes à débloquer avec vos étoiles, indices quand vous bloquez. Sans compte et jouable hors connexion.',
  },

  chips: [],
};

const en: AppCopy = {
  tagline: 'Censored edition · iPhone and iPad',

  headline: {
    lead: 'Arrow words like they used to be,',
    highlight: 'only better.',
  },

  intro:
    'Decipher the forbidden words. Classic grids in a vintage style, unusual themes to unlock and hints so you are never truly stuck. One cell, one letter. One word, one clue. Free play in three difficulty levels, the daily grid, time attack or marathon. No account to create, no connection required.',

  stats: [
    { value: '100%', label: 'of the grid to fill' },
    { value: '17', label: 'themes to unlock' },
    { value: '0', label: 'accounts to create' },
    { value: '1952', label: 'the edition' },
  ],

  sections: [
    {
      id: 'rules',
      kicker: 'How it works',
      title: 'Three moves, and the grid fills up',
      items: [
        {
          title: '1 · Read the clue',
          body: 'Every starting cell holds a clue and an arrow showing the direction of the word to find.',
        },
        {
          title: '2 · Type the letters',
          body: 'Select an empty cell and build the word letter by letter. Crossing words confirm or refute your answers.',
        },
        {
          title: '3 · Fill the grid',
          body: 'Complete 100% of the grid to finish the game. Your score rises with every word found.',
        },
      ],
    },
    {
      id: 'features',
      kicker: 'Themes',
      title: 'Many worlds, over 7,000 words',
      body: 'Start with Classic, then use your stars to unlock seventeen themes: Nature, Animals, Cooking, Space, but also Sport, Film & TV, the 1950s, Trades…',
      items: [
        { title: 'Classic', body: 'General dictionary, varied vocabulary and timeless clues.' },
        { title: 'Nature', body: 'Forests, mountains, oceans — the natural world in clues.' },
        { title: 'Animals', body: 'From pets to the wild, the whole fauna at your fingertips.' },
        { title: 'Cooking', body: 'Flavours and recipes from all over the world to decipher.' },
        { title: 'Space', body: 'Stars and galaxies — the infinite, condensed into grids.' },
      ],
    },
    {
      id: 'gallery-stack',
      title: 'The grids',
    },
    {
      id: 'privacy',
      kicker: 'Privacy',
      title: 'Free, funded by advertising',
      body: 'No account to create and no connection needed to play. The game is free and ad-funded, and it sends usage statistics and crash reports (Firebase); the details of the SDKs and of consent are in the privacy policy.',
    },
  ],

  cta: {
    title: 'A grid is waiting',
    body: 'Mots Fléchés Rétro is available free on the App Store, for iPhone and iPad.',
  },

  meta: {
    title: 'Mots Fléchés — censored edition, vintage style',
    description:
      'Vintage-style arrow words: clues and arrows, themes to unlock with your stars, hints when you get stuck. No account, playable offline.',
  },

  chips: [],
};

export const pageCopy: Partial<Record<Lang, AppCopy>> = { fr, en };
