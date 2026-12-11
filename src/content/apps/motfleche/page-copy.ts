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
    {
      id: 'faq',
      kicker: 'Questions fréquentes',
      title: 'Mots Fléchés, en pratique',
    },
  ],

  faq: [
    {
      question: 'Qu’est-ce que Mots Fléchés ?',
      answer:
        'Mots Fléchés, publié sur l’App Store sous le nom Mots Fléchés Rétro, est un jeu de mots fléchés en français pour iPhone et iPad, édité par AppCraft31, studio indépendant de Toulouse. Chaque case de départ porte une définition et une flèche ; on remplit la grille lettre par lettre, et les mots croisés confirment ou contredisent les réponses. Les grilles, au style d’une « édition censurée » de 1952, puisent dans plus de 7 000 mots. Quatre façons de jouer : partie libre en trois difficultés, grille du jour, contre-la-montre et marathon. Les étoiles gagnées en finissant les grilles débloquent dix-sept thèmes en plus du Classique — Nature, Animaux, Cuisine, Espace, Cinéma & Séries… Le jeu s’adresse aux amateurs de mots fléchés qui veulent jouer à leur rythme, sans compte et sans connexion. Mots Fléchés est gratuit et financé par la publicité ; des achats intégrés retirent les annonces entre les grilles ou ajoutent des étoiles.',
    },
    {
      question: 'Mots Fléchés est-il gratuit ?',
      answer:
        'Oui. Mots Fléchés est gratuit à télécharger sur l’App Store. Les achats intégrés sont facultatifs : des packs d’étoiles et le retrait des publicités entre les grilles.',
    },
    {
      question: 'Comment obtenir des indices dans Mots Fléchés ?',
      answer:
        'Dans Mots Fléchés, chaque grille offre une lettre gratuite. Au-delà, une vidéo publicitaire facultative révèle une lettre ou un mot entier.',
    },
    {
      question: 'Peut-on jouer à Mots Fléchés hors ligne ?',
      answer:
        'Oui. Mots Fléchés se joue sans connexion ; seuls les indices par vidéo, la boutique et Game Center ont besoin d’Internet.',
    },
    {
      question: 'Faut-il créer un compte pour jouer à Mots Fléchés ?',
      answer:
        'Non. Mots Fléchés ne demande aucune inscription et sauvegarde votre partie automatiquement sur l’appareil. Les classements passent par Game Center, si vous y êtes connecté.',
    },
    {
      question: 'Sur quels appareils peut-on jouer à Mots Fléchés ?',
      answer:
        'Mots Fléchés est disponible sur iPhone et iPad, sur l’App Store (iOS 17 ou plus récent). Les grilles et les définitions sont en français.',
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
    lead: 'Arrow words the old way,',
    highlight: 'with hints and themes.',
  },

  intro:
    'Decipher the forbidden words in classic grids with a vintage look. Unusual themes unlock as you go, and hints get you moving again when you are stuck. Each cell takes one letter and each word has one clue. You can play freely at three difficulty levels, take on the daily grid, or try time attack and marathon. You do not need an account or a connection.',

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
      title: 'Themes to unlock, over 7,000 words',
      body: 'Start with Classic, then use your stars to unlock seventeen themes: Nature, Animals, Cooking, Space, but also Sport, Film & TV, the 1950s, Trades…',
      items: [
        { title: 'Classic', body: 'General dictionary, varied vocabulary and timeless clues.' },
        { title: 'Nature', body: 'Clues about forests, mountains, oceans and the rest of the natural world.' },
        { title: 'Animals', body: 'Clues about animals, from pets to wildlife.' },
        { title: 'Cooking', body: 'Flavours and recipes from around the world, to work out from the clues.' },
        { title: 'Space', body: 'Grids about stars and galaxies.' },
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
    {
      id: 'faq',
      kicker: 'FAQ',
      title: 'Mots Fléchés, in practice',
    },
  ],

  faq: [
    {
      question: 'What is Mots Fléchés?',
      answer:
        'Mots Fléchés, listed on the App Store as Mots Fléchés Rétro, is a French arrow-word puzzle game for iPhone and iPad, published by AppCraft31, an independent studio based in Toulouse, France. Each starting cell holds a clue and an arrow; you fill the grid letter by letter, and the crossing words confirm or contradict your answers. The grids, styled as a 1952 “censored edition”, draw on more than 7,000 words. There are four ways to play: free play in three difficulty levels, the daily grid, time attack and marathon. The stars you earn by finishing grids unlock seventeen themes on top of Classic, among them Nature, Animals, Cooking, Space and Film & TV. The game is aimed at arrow-word fans who want to play at their own pace, with no account and no connection. Mots Fléchés is free and funded by advertising; in-app purchases remove the ads between grids or add stars.',
    },
    {
      question: 'Is Mots Fléchés free?',
      answer:
        'Yes. Mots Fléchés is free to download on the App Store. In-app purchases are optional: star packs and removal of the ads between grids.',
    },
    {
      question: 'How do I get hints in Mots Fléchés?',
      answer:
        'In Mots Fléchés, each grid offers one free letter. Beyond that, an optional video ad reveals a letter or a whole word.',
    },
    {
      question: 'Can I play Mots Fléchés offline?',
      answer:
        'Yes. Mots Fléchés plays with no connection; only video hints, the shop and Game Center need the internet.',
    },
    {
      question: 'Do I need an account to play Mots Fléchés?',
      answer:
        'No. Mots Fléchés requires no sign-up and saves your game automatically on the device. Leaderboards go through Game Center, if you are signed in.',
    },
    {
      question: 'Which devices can I play Mots Fléchés on?',
      answer:
        'Mots Fléchés is available on iPhone and iPad, on the App Store (iOS 17 or later). The grids and clues are in French.',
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
