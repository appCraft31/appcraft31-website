import type { AppCopy, Lang } from '@/lib/types';

/**
 * Textes de la page `apps/pixelcraft.html`.
 *
 * Tout ce qui est chiffré ici se lit dans le code du jeu
 * (`~/StudioProjects/Multistore/pixel_art`, relu le 29 novembre 2026 sur la
 * 1.4.1) : 188 dessins dans `lib/data/artworks/` (grilles 16, 20, 24 et 32),
 * 9 thèmes et 4 difficultés dans `lib/data/artworks.dart`, 14 trophées dans
 * `lib/data/badges.dart` (un par thème et 5 autres), 5 séries transversales
 * dans `lib/data/collections.dart`, 5 ambiances dans `lib/data/palettes.dart`.
 * Les statistiques ne partent qu'avec l'accord du joueur, mais Firebase y
 * associe un identifiant d'installation : la page ne dit plus « anonymes ». Le
 * `pubspec.yaml` ne liste aucun achat intégré. Firebase Analytics et
 * Crashlytics y sont en revanche présents depuis le 27 août 2026 : la page ne
 * peut plus dire « pas de mesure d'audience », elle dit ce qui est mesuré et
 * comment le couper. Elle ne promet rien non plus sur la publicité : depuis le
 * 7 septembre 2026, `lib/data/ad_units.dart` déclare des unités AdMob de
 * production (interstitiel entre deux dessins, vidéo récompensée sur appui du
 * joueur) — voir la politique de confidentialité, qui les décrit.
 */
const fr: AppCopy = {
  tagline: 'Coloriage pixel art par numéros',

  headline: {
    lead: 'Une case, une couleur,',
    highlight: 'et le dessin apparaît.',
  },

  intro:
    "Posez le pouce, une case se colore. Puis une autre. Au bout de quelques minutes, un dessin apparaît et la journée pèse un peu moins lourd. Pas de chrono, pas de pénalité, pas de bonne façon de faire : PixelCraft est un jeu de coloriage qui ne vous met jamais sous pression, et qui n'a jamais besoin de réseau.",

  stats: [
    { value: '188', label: 'dessins' },
    { value: '9', label: 'thèmes' },
    { value: '14', label: 'trophées' },
    { value: '100 %', label: 'hors ligne' },
  ],

  sections: [
    {
      id: 'how-it-plays',
      kicker: 'Le geste',
      title: 'Colorier, sans jamais se tromper',
      items: [
        {
          title: 'Touchez, ou glissez',
          body: "Un appui colore une case. Un glissé en colore une série. Pincez pour zoomer sur les détails des grandes grilles.",
        },
        {
          title: "L'erreur ne compte pas",
          body: "La couleur ne se pose que là où elle doit aller. Une case touchée avec la mauvaise teinte se signale d'un reflet, et rien n'est perdu : ni point, ni vie, ni temps.",
        },
        {
          title: 'Aucun chrono',
          body: "Vous coloriez cinq minutes ou une heure, vous reprenez trois jours plus tard exactement là où vous en étiez. Le jeu ne vous rappelle à l'ordre que si vous le lui demandez.",
        },
        {
          title: 'Quatre tailles de grille',
          body: 'Du 16x16 tout doux, fait en une pause, au 32x32 qui occupe une vraie soirée. Chaque dessin annonce sa difficulté avant que vous ne l\'ouvriez.',
        },
      ],
    },
    {
      id: 'gallery-stack',
      title: 'Dans le jeu',
    },
    {
      id: 'features',
      kicker: 'Ce qui reste',
      title: 'Le dessin fini n\'est pas la fin',
      items: [
        {
          title: 'Le timelapse',
          body: "Chaque dessin terminé garde l'ordre exact dans lequel vous l'avez colorié. Il se rejoue comme un film, case par case, et l'image finale se partage.",
        },
        {
          title: 'Le mode libre',
          body: "Un dessin achevé se rouvre sans numéros : à vous les couleurs, où vous voulez. Cinq ambiances de palette — d'origine, pastel, néon, sépia, nuit — changent complètement le même sujet.",
        },
        {
          title: 'Un dessin du jour',
          body: "Différent à chaque réveil, tiré parmi ceux qu'il vous reste à faire. Le terminer rapporte une prime, et la série de jours consécutifs s'allonge.",
        },
        {
          title: 'Des collections',
          body: 'Neuf thèmes à boucler, cinq séries transversales — hiver, nuit, Halloween, automne, Noël —, quatorze trophées, et vos statistiques de coloriage. Tout se gagne en jouant, rien ne s\'achète.',
        },
      ],
    },
    {
      id: 'privacy',
      kicker: 'Vie privée',
      title: 'Le jeu ne demande rien, et vous laissez le dernier mot',
      body: "Pas de compte, pas de serveur de jeu : vos dessins, vos pièces et vos réglages restent sur l'appareil, et PixelCraft se joue hors ligne de bout en bout. Si vous l'acceptez, des statistiques d'usage et les rapports de plantage sont envoyés à Firebase pour corriger ce qui casse ; un réglage les coupe en un geste.",
    },
    {
      id: 'faq',
      kicker: 'Questions fréquentes',
      title: 'PixelCraft, en pratique',
    },
  ],

  faq: [
    {
      question: 'Qu’est-ce que PixelCraft ?',
      answer:
        'PixelCraft est un jeu de coloriage pixel art par numéros pour iPhone, iPad et Android, édité par AppCraft31, studio indépendant de Toulouse. Chaque dessin est une grille de cases numérotées : on choisit une couleur, on touche ou on glisse sur les cases correspondantes, et l’image apparaît peu à peu. La couleur ne se pose que là où elle doit aller, sans chrono ni pénalité, ce qui en fait un jeu calme, pour se détendre quelques minutes ou une soirée. Le catalogue compte 188 dessins répartis en 9 thèmes, sur des grilles de 16×16 à 32×32, avec un dessin du jour, des collections et 14 trophées. Chaque dessin terminé se rejoue en timelapse et se rouvre en mode libre, avec cinq ambiances de couleurs ; une photo peut aussi être transformée en grille à colorier. PixelCraft est gratuit, sans achat intégré, financé par la publicité, et se joue hors ligne, sans compte.',
    },
    {
      question: 'PixelCraft est-il gratuit ?',
      answer:
        'Oui. PixelCraft est gratuit sur l’App Store et Google Play, et ne propose aucun achat intégré. Il est financé par la publicité : un interstitiel au plus toutes les deux complétions de dessin et jamais moins de quatre minutes après le précédent, et des vidéos facultatives qui rapportent des indices, des pièces ou un dessin.',
    },
    {
      question: 'Peut-on jouer à PixelCraft hors ligne ?',
      answer:
        'Oui. PixelCraft se joue entièrement sans connexion : les dessins sont dans l’app et votre progression reste sur l’appareil. Internet ne sert qu’aux publicités et, si vous l’acceptez, aux statistiques d’usage.',
    },
    {
      question: 'Faut-il créer un compte pour jouer à PixelCraft ?',
      answer:
        'Non. PixelCraft ne demande ni compte ni inscription ; vos dessins, vos pièces et vos réglages sont enregistrés sur l’appareil.',
    },
    {
      question: 'Peut-on se tromper de couleur dans PixelCraft ?',
      answer:
        'Non. Dans PixelCraft, une couleur ne se pose que sur les cases qui lui correspondent ; une case touchée avec la mauvaise teinte se signale d’un reflet, sans rien vous faire perdre.',
    },
    {
      question: 'Quelles données PixelCraft collecte-t-il ?',
      answer:
        'PixelCraft n’envoie des statistiques d’usage et des rapports de plantage à Firebase que si vous l’acceptez, et un réglage les coupe. Les publicités passent par Google AdMob.',
    },
  ],

  cta: {
    title: "Disponible sur l'App Store et Google Play",
    body: "PixelCraft se télécharge dès maintenant. Découvrez aussi nos autres jeux calmes, à jouer hors ligne.",
  },

  meta: {
    title: 'PixelCraft — coloriage pixel art par numéros, hors ligne',
    description:
      "188 dessins pixel art à colorier case par case, sans chrono ni pénalité. Timelapse de chaque création, mode libre et cinq ambiances de couleurs. Jouable hors ligne, sans compte à créer.",
  },

  chips: [],
};

const en: AppCopy = {
  tagline: 'Pixel art colour by number',

  headline: {
    lead: 'One cell, one colour,',
    highlight: 'and the picture appears.',
  },

  intro:
    "Put your thumb down and a cell fills in. Then another. A few minutes later a picture has appeared, and the day weighs a little less. There is no timer, no penalty and no right way to do it. PixelCraft is a colouring game that never puts you under pressure, and it never needs a network.",

  stats: [
    { value: '188', label: 'pictures' },
    { value: '9', label: 'themes' },
    { value: '14', label: 'trophies' },
    { value: '100%', label: 'offline' },
  ],

  sections: [
    {
      id: 'how-it-plays',
      kicker: 'The gesture',
      title: 'Colour in, without ever getting it wrong',
      items: [
        {
          title: 'Tap, or drag',
          body: 'A tap fills one cell. A drag fills a run of them. Pinch to zoom into the detail of the larger grids.',
        },
        {
          title: 'Mistakes do not count',
          body: 'A colour only lands where it belongs. Touch a cell with the wrong shade and it glints back at you, without costing you any points, lives or time.',
        },
        {
          title: 'No clock',
          body: 'Colour for five minutes or for an hour, come back three days later exactly where you left off. The game only nudges you if you ask it to.',
        },
        {
          title: 'Four grid sizes',
          body: 'From a gentle 16x16 that fits in a coffee break to a 32x32 that fills an evening. Every picture states its difficulty before you open it.',
        },
      ],
    },
    {
      id: 'gallery-stack',
      title: 'Inside the game',
    },
    {
      id: 'features',
      kicker: 'After the picture',
      title: 'What you can do with a finished picture',
      items: [
        {
          title: 'The timelapse',
          body: 'Every finished picture keeps the exact order in which you coloured it. It plays back like a film, cell by cell, and the final image can be shared.',
        },
        {
          title: 'Free mode',
          body: 'A finished picture reopens without numbers: the colours are yours, wherever you want them. Five palette moods (original, pastel, neon, sepia, night) turn the same subject into a different drawing.',
        },
        {
          title: 'A picture of the day',
          body: 'A different one every morning, drawn from those you have left. Finishing it pays a bonus, and your streak of consecutive days grows.',
        },
        {
          title: 'Collections',
          body: 'Nine themes to complete, five cross-theme sets (winter, night, Halloween, autumn, Christmas), fourteen trophies and your colouring statistics. Everything is earned by playing; nothing is for sale.',
        },
      ],
    },
    {
      id: 'privacy',
      kicker: 'Privacy',
      title: 'No account, and statistics only if you agree',
      body: 'No account, no game server: your pictures, coins and settings stay on the device, and PixelCraft plays offline from start to finish. If you agree, usage statistics and crash reports go to Firebase so that what breaks can be fixed; one setting turns them off.',
    },
    {
      id: 'faq',
      kicker: 'FAQ',
      title: 'PixelCraft, in practice',
    },
  ],

  faq: [
    {
      question: 'What is PixelCraft?',
      answer:
        'PixelCraft is a pixel art colour-by-number game for iPhone, iPad and Android, published by AppCraft31, an independent studio based in Toulouse, France. Each picture is a grid of numbered cells: pick a colour, tap or swipe across the matching cells, and the image gradually appears. A colour only lands where it belongs, with no timer and no penalty, which makes it a calm game for unwinding over a few minutes or a whole evening. The catalogue holds 188 pictures across 9 themes, on grids from 16×16 to 32×32, with a picture of the day, collections and 14 trophies. Every finished picture replays as a timelapse and reopens in free mode, with five colour moods; a photo can also be turned into a grid to colour. PixelCraft is free, has no in-app purchases, is funded by ads, and plays offline, without an account.',
    },
    {
      question: 'Is PixelCraft free?',
      answer:
        'Yes. PixelCraft is free on the App Store and Google Play, and has no in-app purchases. It is funded by ads: an interstitial at most once every two finished pictures and never within four minutes of the previous one, plus optional videos that give you hints, coins or a picture.',
    },
    {
      question: 'Can I play PixelCraft offline?',
      answer:
        'Yes. PixelCraft plays entirely without a connection: the pictures are built into the app and your progress stays on the device. The internet is only used for ads and, if you agree, usage statistics.',
    },
    {
      question: 'Do I need an account to play PixelCraft?',
      answer:
        'No. PixelCraft needs no account and no sign-up; your pictures, coins and settings are saved on the device.',
    },
    {
      question: 'Can I use the wrong colour in PixelCraft?',
      answer:
        'No. In PixelCraft, a colour only lands on the cells that match it; a cell tapped with the wrong shade shows a glint, and you lose nothing.',
    },
    {
      question: 'What data does PixelCraft collect?',
      answer:
        'PixelCraft only sends usage statistics and crash reports to Firebase if you agree, and one setting turns them off. Ads are served through Google AdMob.',
    },
  ],

  cta: {
    title: 'Available on the App Store and Google Play',
    body: 'PixelCraft is out now. Have a look at our other quiet games too, all playable offline.',
  },

  meta: {
    title: 'PixelCraft — offline pixel art colour by number',
    description:
      '188 pixel art pictures to colour cell by cell, with no timer and no penalty. A timelapse of every creation, a free mode and five colour moods. Playable offline, with no account to create.',
  },

  chips: [],
};

export const pageCopy: Partial<Record<Lang, AppCopy>> = { fr, en };
