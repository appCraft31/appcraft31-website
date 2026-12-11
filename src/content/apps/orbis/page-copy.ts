import type { AppCopy, Lang } from '@/lib/types';

/**
 * Textes repris de l'ancienne page `apps/orbis.html`, relus le 3 décembre 2026
 * dans la 3.0 Unity (`~/StudioProjects/En_developpement/Orbis_Unity`,
 * `origin/main`) : modes Histoire, Survie, L'Étau, Rythme, Bombe et défi du
 * jour (`Core/Rules/GameMode.cs`), classements Game Center séparés iPhone et
 * iPad par mode (`Core/Meta/LeaderboardIds.cs`), un tutoriel
 * (`Core/Meta/TutorialProgress.cs`), son synthétisé sans fichier audio
 * (`Scripts/Audio/`), 33 langues (`Resources/Localization/strings.json`),
 * AdMob, Firebase Analytics et Crashlytics, Unity Analytics, achats
 * « Supprimer les pubs », coffres, Éclats et pack de démarrage
 * (`src/content/privacy-facts.ts`). La version Android est en test interne :
 * aucun lien Google Play dans `src/lib/apps.ts`, la page n'en parle pas.
 */
const fr: AppCopy = {
  tagline: 'Arcade · réflexes · iOS',

  headline: {
    lead: 'Un toucher.',
    highlight: 'Un univers.',
  },

  intro:
    'Appuie et maintiens pour déployer un cercle de lumière. Relâche pour l’ancrer. Couvre 75 % de l’arène — sans frôler le vide.',

  stats: [
    { value: '75 %', label: 'de l’arène à couvrir' },
    { value: '1', label: 'geste' },
    { value: '∞', label: 'niveaux' },
    { value: '0', label: 'fichier audio' },
  ],

  sections: [
    {
      id: 'how-it-plays',
      kicker: 'Conçu pour l’essentiel',
      title: 'Tout tient dans un doigt posé',
      items: [
        {
          title: 'Un geste unique',
          body: 'Appuie et maintiens pour grandir. Relâche pour t’ancrer. Un court tutoriel, et le jeu s’explique en quelques secondes.',
        },
        {
          title: 'Niveaux infinis',
          body: 'Chaque niveau ajoute une couche de défi : plus de vides, formations rocheuses, courants d’eau. La difficulté grandit avec toi.',
        },
        {
          title: 'Son entièrement synthétisé',
          body: 'Aucun fichier audio. Chaque son — le grondement d’une bulle, le plop de l’ancrage, le murmure d’un courant — est généré à la main, en temps réel.',
        },
        {
          title: 'Game Center',
          body: 'Classements séparés iPhone et iPad — score, niveaux et chaque mode de jeu — et un classement du défi du jour.',
        },
        {
          title: 'Design zen',
          body: 'Fond sombre, cercles flottants, palette épurée. Orbis a été pensé comme un objet de calme — pas comme un jeu qui te crie dessus.',
        },
        {
          title: 'Une main suffit',
          body: 'Conçu pour le pouce. Un seul point de contact, une expérience complète.',
        },
      ],
    },
    {
      id: 'gallery-tilt',
      title: 'Le jeu en images',
    },
    {
      id: 'privacy',
      kicker: 'Vie privée',
      title: 'Sans compte',
      body: 'Aucun compte à créer : ta progression reste sur l’appareil, et les classements passent par Game Center. Orbis est gratuit et financé par la publicité ; il envoie des statistiques d’usage et des rapports de plantage (Firebase, Unity Analytics). Le détail des SDK intégrés figure dans la politique de confidentialité.',
    },
    {
      id: 'faq',
      kicker: 'Questions fréquentes',
      title: 'Orbis, en pratique',
    },
  ],

  faq: [
    {
      question: 'Qu’est-ce qu’Orbis ?',
      answer:
        'Orbis est un jeu d’arcade et de réflexes pour iPhone et iPad, édité par AppCraft31, studio indépendant de Toulouse. Tout se joue d’un seul geste : maintenir le doigt sur l’écran fait grandir un cercle de lumière, le relâcher l’ancre dans l’arène. Il faut couvrir une part de l’arène — 75 % à partir du quatrième niveau — sans qu’un ennemi touche le cercle pendant qu’il grandit, sinon il éclate. Les niveaux s’enchaînent sans fin sur une carte du ciel organisée en constellations, avec rochers, courants et astres qui changent la donne. S’y ajoutent les modes Survie, L’Étau, Rythme et Bombe, ainsi qu’un défi du jour de 90 secondes. Tous les sons sont synthétisés en temps réel, sans fichier audio. Le jeu, traduit en 33 langues, se joue d’une main et hors connexion. Orbis est gratuit et financé par la publicité ; des achats intégrés retirent les publicités entre les parties ou ajoutent des Éclats et des coffres.',
    },
    {
      question: 'Orbis est-il gratuit ?',
      answer:
        'Oui. Orbis est gratuit à télécharger sur l’App Store. Les achats intégrés sont facultatifs : la suppression des publicités entre les parties, un pack de démarrage, des coffres et des Éclats, la monnaie du jeu.',
    },
    {
      question: 'Y a-t-il de la publicité dans Orbis ?',
      answer:
        'Oui. Orbis affiche des annonces entre les parties, que l’achat « Supprimer les pubs » retire. Les vidéos qui donnent une récompense, comme doubler ses Éclats, restent facultatives.',
    },
    {
      question: 'Peut-on jouer à Orbis hors ligne ?',
      answer:
        'Oui. Orbis se joue sans connexion ; le réseau sert aux publicités, aux achats, aux statistiques et aux classements Game Center.',
    },
    {
      question: 'Faut-il créer un compte pour jouer à Orbis ?',
      answer:
        'Non. Orbis ne demande jamais de créer un compte : votre progression reste sur l’appareil. Les classements et les succès passent par Game Center, si vous y êtes connecté.',
    },
    {
      question: 'Sur quels appareils peut-on jouer à Orbis ?',
      answer:
        'Orbis est disponible sur iPhone et iPad, sur l’App Store. Les classements sont séparés entre iPhone et iPad, car l’arène est plus grande sur tablette.',
    },
  ],

  cta: {
    title: 'Un doigt, une arène',
    body: 'Orbis est disponible sur l’App Store.',
  },

  meta: {
    title: 'Orbis — un toucher, un univers',
    description:
      'Appuie et maintiens pour déployer un cercle de lumière, relâche pour l’ancrer, couvre 75 % de l’arène sans frôler le vide. Niveaux infinis, son entièrement synthétisé.',
  },

  chips: [],
};

const en: AppCopy = {
  tagline: 'Arcade · reflexes · iOS',

  headline: {
    lead: 'Hold to grow,',
    highlight: 'release to anchor.',
  },

  intro:
    'Press and hold to grow a circle of light. Release to anchor it. Cover 75% of the arena without ever touching the void.',

  stats: [
    { value: '75%', label: 'of the arena to cover' },
    { value: '1', label: 'gesture' },
    { value: '∞', label: 'levels' },
    { value: '0', label: 'audio files' },
  ],

  sections: [
    {
      id: 'how-it-plays',
      kicker: 'Gameplay',
      title: 'The whole game is played with one finger',
      items: [
        {
          title: 'A single gesture',
          body: 'Press and hold to grow. Release to anchor. A short tutorial teaches the game in a few seconds.',
        },
        {
          title: 'Endless levels',
          body: 'Each level adds something new to deal with, such as more voids, rock formations or water currents, so the difficulty rises as you progress.',
        },
        {
          title: 'Fully synthesised sound',
          body: 'The game has no audio files. Every sound, from the rumble of a bubble to the plop of anchoring and the murmur of a current, is coded by hand and generated in real time.',
        },
        {
          title: 'Game Center',
          body: 'Separate iPhone and iPad leaderboards for score, levels and each game mode, plus a daily challenge leaderboard.',
        },
        {
          title: 'Zen design',
          body: 'A dark background, floating circles and a stripped-back palette. Orbis was designed to be calm, and nothing in it shouts at you.',
        },
        {
          title: 'One hand is enough',
          body: 'Designed for the thumb: the whole game is played with a single point of contact.',
        },
      ],
    },
    {
      id: 'gallery-tilt',
      title: 'The game in pictures',
    },
    {
      id: 'privacy',
      kicker: 'Privacy',
      title: 'No account',
      body: 'No account to create: your progress stays on the device, and leaderboards go through Game Center. Orbis is free and funded by advertising; it sends usage statistics and crash reports (Firebase, Unity Analytics). The full list of included SDKs is in the privacy policy.',
    },
    {
      id: 'faq',
      kicker: 'FAQ',
      title: 'Orbis, in practice',
    },
  ],

  faq: [
    {
      question: 'What is Orbis?',
      answer:
        'Orbis is an arcade reflex game for iPhone and iPad, published by AppCraft31, an independent studio based in Toulouse, France. Everything is played with a single gesture: holding your finger on the screen grows a circle of light, releasing it anchors the circle in the arena. You must cover part of the arena (75% from the fourth level on) without letting an enemy touch the circle while it grows, or it bursts. Levels follow one another endlessly on a sky map arranged in constellations, with rocks, currents and celestial bodies that change the rules. On top of that come the Survival, Vise, Rhythm and Bomb modes, plus a 90-second daily challenge. Every sound is synthesised in real time, with no audio files. The game, translated into 33 languages, plays one-handed and offline. Orbis is free and funded by advertising; in-app purchases remove the ads between games or add Shards and chests.',
    },
    {
      question: 'Is Orbis free?',
      answer:
        'Yes. Orbis is free to download on the App Store. In-app purchases are optional: removal of the ads between games, a starter pack, chests and Shards, the in-game currency.',
    },
    {
      question: 'Are there ads in Orbis?',
      answer:
        'Yes. Orbis shows ads between games, which the “Remove ads” purchase removes. Videos that give a reward, such as doubling your Shards, remain optional.',
    },
    {
      question: 'Can I play Orbis offline?',
      answer:
        'Yes. Orbis plays with no connection; the network is used for ads, purchases, statistics and Game Center leaderboards.',
    },
    {
      question: 'Do I need an account to play Orbis?',
      answer:
        'No. Orbis never asks you to create an account: your progress stays on the device. Leaderboards and achievements go through Game Center, if you are signed in.',
    },
    {
      question: 'Which devices can I play Orbis on?',
      answer:
        'Orbis is available on iPhone and iPad, on the App Store. Leaderboards are separate for iPhone and iPad, because the arena is larger on a tablet.',
    },
  ],

  cta: {
    title: 'One finger, one arena',
    body: 'Orbis is available on the App Store.',
  },

  meta: {
    title: 'Orbis — one-gesture arcade game for iPhone and iPad',
    description:
      'Press and hold to grow a circle of light, release to anchor it, cover 75% of the arena without touching the void. Endless levels, fully synthesised sound.',
  },

  chips: [],
};

export const pageCopy: Partial<Record<Lang, AppCopy>> = { fr, en };
