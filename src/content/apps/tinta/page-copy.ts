import type { AppCopy, Lang } from '@/lib/types';

/**
 * Textes repris de l'ancienne page `apps/tinta.html`, mis à jour le 3 décembre
 * 2026 pour la 3.0 Unity en ligne (3.0.1 sur l'App Store, `AppStore/Tinta/unity`,
 * bundleVersion 3.0.2) : trois jeux — Tinta 480 niveaux (4×4 à 9×9), Duo 160
 * (4×4 à 12×12), Couronnes 160 (5×5 à 11×11), soit 800 (`unity/MIGRATION.md`,
 * « Grandes grilles ») ; iPhone et iPad, iOS 17 (`targetDevice: 2`,
 * `iOSTargetOSVersionString: 17.0`) ; 10 langues (`Resources/Localization/strings.json`) ;
 * Défi du jour et classement par compte anonyme Unity, envois hors ligne
 * gardés (`Services/Platform/UgsChallengeBoard.cs`) ; AdMob interstitiel à la
 * fermeture de la victoire, toutes les 2 parties, et vidéo récompensée
 * (`UI/Screens/GameScreen.cs`, `Services/IAds.cs`) ; un achat « Sans publicité »
 * (`Services/Platform/UnityPurchases.cs`) ; Firebase et Unity Analytics
 * (`Tinta.asmdef`, `Packages/manifest.json`). L'ancienne page annonçait
 * 300 niveaux, 3 mondes et l'iPhone seul : c'était la 2.x.
 */
const fr: AppCopy = {
  tagline: 'Couronnes · Duo · Tinta · iPhone, iPad et Android',

  headline: {
    lead: 'Déduction pure,',
    highlight: 'sans jamais deviner.',
  },

  intro:
    'Trois jeux de logique dans une seule app : Couronnes, Duo et Tinta. Chaque grille a une seule solution, et elle se déduit toujours sans hasard — un café, une grille, et que la logique parle. 800 niveaux vérifiés par un moteur logique, et chaque jour un défi commun à tous, avec son classement mondial.',

  stats: [
    { value: '3', label: 'jeux de logique' },
    { value: '800', label: 'niveaux' },
    { value: '3', label: 'étoiles par grille' },
    { value: '0', label: 'part de hasard' },
  ],

  sections: [
    {
      id: 'rules',
      kicker: 'Les règles',
      title: 'Trois jeux, une seule solution',
      body: 'Des règles qui tiennent en une phrase, et des grilles qui se resserrent à chaque déduction.',
      items: [
        {
          title: 'Couronnes',
          body: 'Une couronne par ligne, une par colonne, une par région colorée — et deux couronnes ne se touchent jamais, même en diagonale. Le Star Battle en couleurs, du 5×5 au 11×11.',
        },
        {
          title: 'Duo',
          body: 'Deux couleurs, autant de chaque sur chaque ligne et chaque colonne, jamais trois identiques à la suite. La famille du takuzu, du 4×4 au 12×12.',
        },
        {
          title: 'Tinta',
          body: 'Les pastilles comptent les couleurs d’une ligne ou d’une colonne, les signes = et ≠ relient deux voisines. Du 4×4 au 9×9, à 3 ou 4 couleurs.',
        },
      ],
    },
    {
      id: 'gallery-tilt',
      title: 'Les grilles',
    },
    {
      id: 'privacy',
      kicker: 'Vie privée',
      title: 'Ce que Tinta enregistre',
      body: 'Votre progression, vos étoiles et vos réglages restent sur l’appareil, et les niveaux se jouent hors ligne. Le classement du Défi du jour passe par un compte anonyme de Unity, créé automatiquement. Le jeu est gratuit grâce à la publicité (Google AdMob) et envoie des statistiques d’usage à Firebase et à Unity. Le détail des SDK intégrés figure dans la politique de confidentialité.',
    },
    {
      id: 'faq',
      kicker: 'Questions fréquentes',
      title: 'Tinta, en pratique',
    },
  ],

  faq: [
    {
      question: 'Qu’est-ce que Tinta ?',
      answer:
        'Tinta est une app de jeux de logique pour iPhone, iPad et Android, éditée par AppCraft31, studio indépendant de Toulouse. Elle réunit trois casse-tête à solution unique : Couronnes, une variante du Star Battle où l’on place une couronne par ligne, par colonne et par région colorée ; Duo, de la famille du takuzu, en deux couleurs ; et Tinta, une grille à colorier guidée par des pastilles de comptage et des signes = et ≠. En tout, 800 niveaux, du 4×4 au 12×12 selon le jeu, tous vérifiés par un moteur logique : tout se déduit, rien ne se devine. Chaque jour, un défi commun à tous les joueurs alimente un classement mondial. Il n’y a ni vies ni chrono en dehors de ce défi, et les niveaux se jouent hors ligne. Tinta est gratuite au téléchargement et financée par la publicité, affichée entre deux grilles et jamais pendant ; l’achat unique « Sans publicité » la retire. L’app est traduite en dix langues.',
    },
    {
      question: 'Tinta est-elle gratuite ?',
      answer:
        'Oui. Tinta est gratuite au téléchargement et financée par la publicité : une annonce s’affiche de temps en temps à la fin d’une grille, jamais pendant. L’achat unique « Sans publicité » les supprime, et une courte vidéo facultative offre un indice quand votre stock est vide.',
    },
    {
      question: 'Quelles sont les règles des jeux de Tinta ?',
      answer:
        'Dans le jeu Tinta, les pastilles indiquent combien de cases d’une couleur compte une ligne ou une colonne, et les signes = et ≠ relient deux voisines de même couleur ou de couleurs différentes. Duo demande autant de cases de chaque couleur par ligne et par colonne, jamais trois identiques à la suite ; Couronnes, une couronne par ligne, par colonne et par région, sans que deux couronnes se touchent, même en diagonale.',
    },
    {
      question: 'Peut-on jouer à Tinta hors ligne ?',
      answer:
        'Oui. Les niveaux de Tinta se jouent sans connexion. Seul le classement du Défi du jour a besoin d’Internet ; un résultat obtenu hors ligne est envoyé au lancement suivant, tant que la journée n’est pas finie.',
    },
    {
      question: 'Faut-il créer un compte pour jouer à Tinta ?',
      answer:
        'Non, Tinta se joue sans inscription. Le classement du Défi du jour passe par un compte anonyme de Unity, créé automatiquement, sans e-mail ni mot de passe.',
    },
    {
      question: 'Sur quels appareils peut-on jouer à Tinta ?',
      answer:
        'Tinta est disponible sur l’App Store pour iPhone et iPad, sous iOS 17 ou plus récent, et sur Google Play pour Android 8.0 ou plus récent. Une grille du jour se joue aussi dans le navigateur, sur appcraft31.app, sans téléchargement ni inscription.',
    },
  ],

  cta: {
    title: 'Une grille, un café',
    body: 'Tinta est disponible gratuitement sur l’App Store, pour iPhone et iPad sous iOS 17 ou plus récent, et sur Google Play pour Android.',
  },

  meta: {
    title: 'Tinta — Couronnes, Duo et Tinta, trois jeux de logique sans hasard',
    description:
      'Trois jeux de logique à solution unique — Couronnes (Star Battle), Duo (takuzu en couleurs) et Tinta — 800 niveaux vérifiés par un moteur logique et un Défi du jour avec classement mondial, sur iPhone, iPad et Android.',
  },

  chips: [],
};

const en: AppCopy = {
  tagline: 'Crowns · Duo · Tinta · iPhone, iPad and Android',

  headline: {
    lead: 'Pure deduction,',
    highlight: 'never a guess.',
  },

  intro:
    'Three logic games in a single app: Crowns, Duo and Tinta. Every grid has exactly one solution, and you can always reach it by deduction, without guessing: a grid fits nicely into a coffee break. A logic engine checked all 800 levels, and every day brings a challenge shared by all players, with a global leaderboard.',

  stats: [
    { value: '3', label: 'logic games' },
    { value: '800', label: 'levels' },
    { value: '3', label: 'stars per grid' },
    { value: '0', label: 'guesswork' },
  ],

  sections: [
    {
      id: 'rules',
      kicker: 'The rules',
      title: 'Three games, one single solution',
      body: 'Each rule fits in one sentence, and every deduction narrows the grid down.',
      items: [
        {
          title: 'Crowns',
          body: 'One crown per row, one per column, one per colored region, and no two crowns ever touch, not even diagonally. Star Battle in color, from 5×5 to 11×11.',
        },
        {
          title: 'Duo',
          body: 'Two colors, the same number of each on every row and column, never three identical cells in a row. The takuzu family, from 4×4 to 12×12.',
        },
        {
          title: 'Tinta',
          body: 'Counters tally the colors of a row or column, = and ≠ signs link two neighbours. From 4×4 to 9×9, with 3 or 4 colors.',
        },
      ],
    },
    {
      id: 'gallery-tilt',
      title: 'The grids',
    },
    {
      id: 'privacy',
      kicker: 'Privacy',
      title: 'What Tinta stores',
      body: 'Your progress, your stars and your settings stay on the device, and levels play offline. The Daily challenge leaderboard uses an anonymous Unity account, created automatically. The game is free thanks to advertising (Google AdMob) and sends usage statistics to Firebase and Unity. The full list of included SDKs is in the privacy policy.',
    },
    {
      id: 'faq',
      kicker: 'FAQ',
      title: 'Tinta, in practice',
    },
  ],

  faq: [
    {
      question: 'What is Tinta?',
      answer:
        'Tinta is a logic puzzle app for iPhone, iPad and Android, published by AppCraft31, an independent studio based in Toulouse, France. It brings together three puzzles with a single solution: Crowns, a take on Star Battle where you place one crown per row, per column and per colored region; Duo, from the takuzu family, in two colors; and Tinta, a grid you color in, guided by count chips and = and ≠ signs. That makes 800 levels, from 4×4 to 12×12 depending on the game, all verified by a logic engine, so every cell can be deduced without guessing. Every day, a challenge shared by all players feeds a global leaderboard. There are no lives and no timer outside that challenge, and levels play offline. Tinta is free to download and funded by ads, shown between two grids and never during one; the one-time “Remove ads” purchase takes them away. The app is available in ten languages.',
    },
    {
      question: 'Is Tinta free?',
      answer:
        'Yes. Tinta is free to download and funded by advertising: an ad appears now and then at the end of a grid, never during one. The one-time “Remove ads” purchase gets rid of them, and a short optional video gives you a hint when you have run out.',
    },
    {
      question: 'What are the rules of the games in Tinta?',
      answer:
        'In the Tinta game, count chips tell you how many cells of a color a row or column holds, and = and ≠ signs link two neighbours of the same color or of different colors. Duo asks for the same number of cells of each color on every row and column, never three identical in a row; Crowns, one crown per row, per column and per region, with no two crowns touching, not even diagonally.',
    },
    {
      question: 'Can I play Tinta offline?',
      answer:
        'Yes. Tinta’s levels play with no connection. Only the Daily challenge leaderboard needs the internet; a result earned offline is sent the next time you open the app, as long as the day is not over.',
    },
    {
      question: 'Do I need an account to play Tinta?',
      answer:
        'No, Tinta needs no sign-up. The Daily challenge leaderboard uses an anonymous Unity account, created automatically, with no email or password.',
    },
    {
      question: 'Which devices can I play Tinta on?',
      answer:
        'Tinta is available on the App Store for iPhone and iPad running iOS 17 or later, and on Google Play for Android 8.0 or later. A daily grid can also be played right in your browser, on appcraft31.app, with no download or sign-up.',
    },
  ],

  cta: {
    title: 'One grid, one coffee',
    body: 'Tinta is available free on the App Store, for iPhone and iPad running iOS 17 or later, and on Google Play for Android.',
  },

  meta: {
    title: 'Tinta — Crowns, Duo and Tinta, three logic games with no guessing',
    description:
      'Three logic games with a single solution: Crowns (Star Battle), Duo (takuzu in color) and Tinta. 800 levels verified by a logic engine and a Daily challenge with a global leaderboard, on iPhone, iPad and Android.',
  },

  chips: [],
};

export const pageCopy: Partial<Record<Lang, AppCopy>> = { fr, en };
