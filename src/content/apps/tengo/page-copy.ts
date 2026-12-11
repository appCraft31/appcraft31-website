import type { AppCopy, Lang } from '@/lib/types';

/**
 * Textes de la page tenGO, revus pour la version 4.0 (Unity) le 12 novembre 2026.
 * Barème : `Core/Grid/Scoring.cs` ; bonus de grille vide : `GameRules.WinBonus` ;
 * modes, fleurs et duels : `strings.json` du jeu.
 * Achats intégrés (« sans pub » + 500 pièces, 4 packs de pièces) :
 * `Core/Economy/StoreCatalog.cs` ; cadence des pubs : `Core/Ads/InterstitialPolicy.cs`
 * (relu le 3 décembre 2026, `~/StudioProjects/Multistore/tenGO/unity`).
 */
const fr: AppCopy = {
  tagline: 'Puzzle de bulles · iPhone et Android',

  headline: {
    lead: 'Relie les bulles,',
    highlight: 'fais 10, libère la grille.',
  },

  intro:
    'Un puzzle minimaliste et apaisant. Glisse ton doigt pour tracer un chemin dont la somme fait exactement 10 — les bulles éclatent, la grille s’effondre, les combos s’enchaînent.',

  stats: [
    { value: '10', label: 'la somme à faire' },
    { value: '+1000', label: 'bonus grille vide' },
    { value: '10', label: 'langues' },
    { value: '4', label: 'modes de jeu' },
  ],

  sections: [
    {
      id: 'how-it-plays',
      kicker: 'Le principe en 30 secondes',
      title: 'Une règle unique, des centaines de combinaisons',
      items: [
        {
          title: '1 · Connecte',
          body: 'Glisse ton doigt d’une bulle à l’autre, en passant par les cases adjacentes — diagonales comprises.',
        },
        {
          title: '2 · Additionne',
          body: 'Les chiffres du chemin s’additionnent. Ton objectif : atteindre exactement 10. Ni plus, ni moins.',
        },
        {
          title: '3 · Libère',
          body: 'Les bulles éclatent, la grille s’effondre par gravité, de nouvelles combinaisons apparaissent. Enchaîne.',
        },
        {
          title: 'Les longues chaînes paient',
          body: '2 bulles = 10 points, 3 = 30, 4 = 100, 5 = 200… et 10 bulles = 1 450. Plus la chaîne est longue, plus chaque bulle vaut cher.',
        },
        {
          title: 'Perfect Clear',
          body: 'Vider entièrement la grille rapporte un bonus de +1000 points — en Rush, à chaque grille vidée. Le Graal des joueurs aguerris.',
        },
        {
          title: 'Reprise instantanée',
          body: 'Ta partie est sauvegardée automatiquement. Ferme l’app, reprends plus tard exactement où tu en étais.',
        },
        {
          title: 'Quatre façons de jouer',
          body: 'La partie classique, le Rush en 60 secondes, le Duel en 1 contre 1 sur la même grille, et 20 puzzles à résoudre.',
        },
        {
          title: 'Un défi par jour',
          body: 'Chaque jour, la même grille pour tout le monde, un classement du jour et une série à entretenir.',
        },
        {
          title: 'Fleurs de dix',
          body: 'Ta plus longue chaîne plante une graine. Quatre heures plus tard, elle éclot en fleur : fais passer une chaîne par elle pour multiplier les points.',
        },
      ],
    },
    {
      id: 'gallery-device',
      title: 'En jeu',
    },
    {
      id: 'privacy',
      kicker: 'Vie privée',
      title: 'Pas de compte à créer',
      body: 'Ta progression reste sur l’appareil. Les classements passent par Game Center ou Google Play Jeux, et les duels par une session anonyme Firebase, sans e-mail : seuls ton pseudo et tes scores y figurent. Le jeu est gratuit et financé par la publicité (Google AdMob, avec Unity Ads et Liftoff en médiation), avec des achats intégrés facultatifs — le retrait de la publicité et des packs de pièces ; Firebase Analytics mesure l’usage du jeu. Le détail figure dans la politique de confidentialité.',
    },
    {
      id: 'faq',
      kicker: 'Questions fréquentes',
      title: 'tenGO, en pratique',
    },
  ],

  faq: [
    {
      question: 'Qu’est-ce que tenGO ?',
      answer:
        'tenGO est un jeu de puzzle de chiffres pour iPhone, iPad et Android, édité par AppCraft31, studio indépendant de Toulouse. Sur une grille de bulles numérotées, on trace du doigt un chemin entre cases voisines, diagonales comprises, dont la somme fait exactement 10 : les bulles éclatent, la grille retombe par gravité et de nouvelles combinaisons apparaissent. Plus la chaîne est longue, plus elle rapporte, et vider entièrement la grille vaut un bonus de 1 000 points. Le jeu propose quatre façons de jouer — la partie classique, le Rush en 60 secondes, le Duel en un contre un sur la même grille et 20 puzzles — ainsi qu’un défi du jour identique pour tous, avec son classement. Calme et rapide à prendre en main, il s’adresse à tous ceux qui aiment le calcul mental et les casse-tête courts. tenGO est gratuit, financé par la publicité, avec des achats intégrés facultatifs ; il se joue sans compte, en dix langues.',
    },
    {
      question: 'tenGO est-il gratuit ?',
      answer:
        'Oui. tenGO est gratuit sur l’App Store et Google Play, et financé par la publicité : des annonces entre deux parties, espacées d’au moins deux minutes et demie, et des vidéos facultatives contre un indice, une seconde chance ou des pièces. Des achats intégrés facultatifs retirent la publicité ou ajoutent des pièces.',
    },
    {
      question: 'Quelles sont les règles de tenGO ?',
      answer:
        'Dans tenGO, on relie des bulles voisines, diagonales comprises, pour que leurs chiffres fassent exactement 10. Deux bulles rapportent 10 points, cinq en rapportent 200, dix en rapportent 1 450 ; vider toute la grille ajoute 1 000 points.',
    },
    {
      question: 'Peut-on jouer à tenGO hors ligne ?',
      answer:
        'Oui. tenGO se joue sans connexion : les grilles, y compris celle du défi du jour, sont calculées sur l’appareil. Internet sert aux duels, aux classements et aux publicités.',
    },
    {
      question: 'Faut-il créer un compte pour jouer à tenGO ?',
      answer:
        'Non. tenGO se joue sans inscription : les classements passent par Game Center ou Google Play Jeux, et les duels par une session anonyme, sans e-mail.',
    },
    {
      question: 'Comment fonctionne le Duel de tenGO ?',
      answer:
        'Le Duel de tenGO oppose deux joueurs sur la même grille, chacun quand il veut : on lance un défi, on partage son code, et l’autre joueur le saisit pour tenter de battre votre score.',
    },
  ],

  cta: {
    title: 'Fais 10.',
    body: 'tenGO est disponible gratuitement sur l’App Store et Google Play, en dix langues.',
  },

  meta: {
    title: 'tenGO — puzzle de bulles, relie pour faire 10',
    description:
      'Trace un chemin dont la somme fait exactement 10 : les bulles éclatent, la grille s’effondre, les combos s’enchaînent. Rush, Duel, puzzles et défi du jour. Gratuit sur iPhone et Android, en dix langues.',
  },

  chips: [],
};

const en: AppCopy = {
  tagline: 'Bubble puzzle · iPhone and Android',

  headline: {
    lead: 'Link the bubbles,',
    highlight: 'make 10, clear the grid.',
  },

  intro:
    'A calm, minimal puzzle. Drag your finger along a path of bubbles that adds up to exactly 10: they pop, the grid collapses, and one combo leads into the next.',

  stats: [
    { value: '10', label: 'the sum to reach' },
    { value: '+1000', label: 'perfect clear bonus' },
    { value: '10', label: 'languages' },
    { value: '4', label: 'game modes' },
  ],

  sections: [
    {
      id: 'how-it-plays',
      kicker: 'The idea in 30 seconds',
      title: 'One rule, hundreds of combinations',
      items: [
        {
          title: '1 · Connect',
          body: 'Drag your finger from bubble to bubble through adjacent cells, diagonals included.',
        },
        {
          title: '2 · Add up',
          body: 'The digits along the path add up, and the total has to be exactly 10.',
        },
        {
          title: '3 · Clear',
          body: 'The bubbles pop and the grid falls under gravity, which opens up new combinations.',
        },
        {
          title: 'Long chains pay',
          body: '2 bubbles = 10 points, 3 = 30, 4 = 100, 5 = 200… and 10 bubbles = 1,450. The longer the chain, the more each bubble is worth.',
        },
        {
          title: 'Perfect Clear',
          body: 'Emptying the grid completely earns a 1,000-point bonus, and in Rush you get it for every grid you clear. Seasoned players chase it.',
        },
        {
          title: 'Instant resume',
          body: 'Your game is saved automatically. Close the app and you pick up later exactly where you left off.',
        },
        {
          title: 'Four ways to play',
          body: 'The classic game, 60-second Rush, one-on-one Duel on the same grid, and 20 puzzles to solve.',
        },
        {
          title: 'One challenge a day',
          body: 'Every day, the same grid for everyone, a daily leaderboard and a streak to keep alive.',
        },
        {
          title: 'Flowers of ten',
          body: 'Your longest chain plants a seed. Four hours later it blooms into a flower: run a chain through it to multiply the points.',
        },
      ],
    },
    {
      id: 'gallery-device',
      title: 'In play',
    },
    {
      id: 'privacy',
      kicker: 'Privacy',
      title: 'No account to create',
      body: 'Your progress stays on the device. Leaderboards go through Game Center or Google Play Games, and duels through an anonymous Firebase session with no email: only your nickname and your scores appear there. The game is free and ad-funded (Google AdMob, with Unity Ads and Liftoff through mediation), with optional in-app purchases (ad removal and coin packs). Firebase Analytics measures how the game is used. The details are in the privacy policy.',
    },
    {
      id: 'faq',
      kicker: 'FAQ',
      title: 'tenGO, in practice',
    },
  ],

  faq: [
    {
      question: 'What is tenGO?',
      answer:
        'tenGO is a number puzzle game for iPhone, iPad and Android, published by AppCraft31, an independent studio based in Toulouse, France. On a grid of numbered bubbles, you trace a path with your finger between neighbouring cells, diagonals included, whose sum is exactly 10: the bubbles pop, the grid falls with gravity and new combinations appear. The longer the chain, the more it scores, and clearing the whole grid is worth a 1,000-point bonus. The game offers four ways to play (the classic game, 60-second Rush, one-on-one Duel on the same grid, and 20 puzzles), plus a daily challenge that is the same for everyone, with its own leaderboard. Calm and quick to pick up, it suits anyone who enjoys mental arithmetic and short brain teasers. tenGO is free, funded by ads, with optional in-app purchases; it plays without an account, in ten languages.',
    },
    {
      question: 'Is tenGO free?',
      answer:
        'Yes. tenGO is free on the App Store and Google Play, and funded by ads: ads between games, at least two and a half minutes apart, and optional videos for a hint, a second chance or coins. Optional in-app purchases remove the ads or add coins.',
    },
    {
      question: 'What are the rules of tenGO?',
      answer:
        'In tenGO, you link neighbouring bubbles, diagonals included, so that their digits add up to exactly 10. Two bubbles score 10 points, five score 200, ten score 1,450; clearing the whole grid adds 1,000 points.',
    },
    {
      question: 'Can I play tenGO offline?',
      answer:
        'Yes. tenGO plays without a connection: the grids, including the daily challenge, are computed on the device. The internet is used for duels, leaderboards and ads.',
    },
    {
      question: 'Do I need an account to play tenGO?',
      answer:
        'No. tenGO needs no sign-up: leaderboards go through Game Center or Google Play Games, and duels through an anonymous session, with no email.',
    },
    {
      question: 'How does Duel work in tenGO?',
      answer:
        'tenGO’s Duel pits two players against each other on the same grid, each playing whenever they like: you start a challenge, share its code, and the other player enters it to try to beat your score.',
    },
  ],

  cta: {
    title: 'Make 10.',
    body: 'tenGO is available free on the App Store and Google Play, in ten languages.',
  },

  meta: {
    title: 'tenGO — bubble puzzle, link to make 10',
    description:
      'Trace a path that adds up to exactly 10 and the bubbles pop, the grid collapses and combos chain together. Rush, Duel, puzzles and a daily challenge. Free on iPhone and Android, in ten languages.',
  },

  chips: [],
};

export const pageCopy: Partial<Record<Lang, AppCopy>> = { fr, en };
