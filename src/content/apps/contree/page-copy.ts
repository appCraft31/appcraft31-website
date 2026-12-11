import type { AppCopy, Lang } from '@/lib/types';

/**
 * Textes repris de l'ancienne page `apps/contree.html`. Relu le 29 novembre
 * 2026 sur la 1.4.0 (14) (~/StudioProjects/AppStore/Contree) : la question
 * VoiceOver décrit `Views/GameAnnouncer.swift` et les notes de version 1.4.0.
 */
const fr: AppCopy = {
  tagline: 'Belote contrée · Coinche · iPhone',

  headline: {
    lead: 'La belote contrée.',
    highlight: 'Toutes les règles.',
  },

  intro:
    'La belote contrée, aussi appelée coinche : enchères jusqu’au capot, contre, surcontre, belote et rebelote, dix de der. Rien n’a été simplifié : c’est la belote que l’on joue vraiment autour d’une table. Vous débutez ? Un tutoriel interactif vous apprend à jouer pas à pas.',

  stats: [
    { value: '162', label: 'points par donne' },
    { value: '80 → 250', label: 'des annonces au capot' },
    { value: '3', label: 'niveaux d’IA' },
    { value: '10', label: 'leçons pour apprendre' },
  ],

  sections: [
    {
      id: 'how-it-plays',
      kicker: 'Les enchères',
      title: 'Annoncez, contrez, surcontrez',
      body: 'Le vrai sel de la contrée. Montez de 80 à 160, tentez le capot, et si les adversaires y croient trop fort — contrez.',
      items: [
        {
          title: 'Un tutoriel pour apprendre',
          body: 'Dix leçons courtes, sur de vraies cartes : l’atout, les enchères, fournir, couper, monter, charger son partenaire. Chaque réponse est expliquée, puis une première partie en Facile vous attend.',
        },
        {
          title: 'Les annonces',
          body: 'De 80 à 160, puis Capot à 250, avec choix de l’atout. Chaque annonce doit dépasser la précédente ; fin après trois passes.',
        },
        {
          title: 'Contre et surcontre',
          body: 'Contre (×2) par la défense, surcontre (×4) par le preneur. Le contrat tient, ou il chute.',
        },
        {
          title: 'Fournir, couper, monter',
          body: 'Les obligations sont appliquées à la lettre. Les cartes que vous n’avez pas le droit de jouer sont estompées : impossible de se tromper, impossible de tricher.',
        },
        {
          title: 'Belote et rebelote',
          body: 'Roi et Dame d’atout : +20, annoncés à l’écran au moment où ils tombent.',
        },
        {
          title: 'Dix de der',
          body: 'Les dix points du dernier pli, comme à la table.',
        },
        {
          title: 'Une IA qui compte les cartes',
          body: 'Trois niveaux, et un partenaire qui joue le jeu. En Difficile, l’IA retient les cartes déjà tombées.',
        },
      ],
    },
    {
      id: 'gallery-tilt',
      title: 'À la table',
    },
    {
      id: 'privacy',
      kicker: 'Vie privée',
      title: 'Sans compte',
      body: 'Le jeu se joue hors ligne, sans compte à créer ; le multijoueur passe par Game Center. Le détail des SDK intégrés figure dans la politique de confidentialité.',
    },
    {
      id: 'faq',
      kicker: 'Questions fréquentes',
      title: 'La coinche sur iPhone, en pratique',
    },
  ],

  faq: [
    {
      question: 'Qu’est-ce que Contrée ?',
      answer:
        'Contrée : Belote & Coinche est un jeu de cartes gratuit pour iPhone qui reproduit la belote contrée, aussi appelée coinche, avec toutes ses règles : annonces de 80 à 160 puis capot à 250, contre et surcontre, obligation de fournir, de couper et de monter à l’atout, belote-rebelote et dix de der. En solo, on joue à quatre, en deux équipes, avec un partenaire et deux adversaires tenus par une IA en trois niveaux ; en Difficile, elle retient les cartes tombées. Un tutoriel interactif de dix leçons apprend le jeu aux débutants. Le multijoueur en ligne passe par Game Center, en partie rapide ou entre amis. Le solo se joue hors ligne, sans compte, et l’app est compatible VoiceOver. Le jeu est financé par une publicité plein écran entre certaines manches et par des vidéos facultatives ; un achat intégré retire la publicité, et des packs de pièces sont proposés. Il est édité par AppCraft31, studio indépendant de Toulouse.',
    },
    {
      question: 'Peut-on apprendre la belote contrée avec Contrée ?',
      answer:
        'Oui. Le bouton « Apprendre à jouer » ouvre un tutoriel interactif de dix leçons : le but du jeu, l’atout, les enchères, fournir, couper, monter à l’atout, belote-rebelote et dix de der, contre et surcontre. Chaque exercice se fait sur de vraies cartes et chaque réponse est expliquée ; il se termine par une première partie en mode Facile.',
    },
    {
      question: 'Peut-on jouer à la coinche contre l’ordinateur ?',
      answer:
        'Oui. En solo, vous faites équipe avec un partenaire contre deux adversaires, tous trois tenus par l’IA : c’est une vraie partie de belote contrée (coinche) à quatre joueurs, en deux équipes.',
    },
    {
      question: 'Quels sont les niveaux de difficulté ?',
      answer:
        'Il y en a trois : Facile, Normal et Difficile. En Difficile, l’IA mémorise les cartes déjà tombées.',
    },
    {
      question: 'Peut-on jouer hors ligne ?',
      answer:
        'Oui. La partie en solo contre l’IA se joue sans connexion, et elle est sauvegardée automatiquement. Seul le multijoueur en ligne demande Internet.',
    },
    {
      question: 'Faut-il créer un compte ?',
      answer:
        'Non, il n’y a aucun compte à créer. Le multijoueur en ligne passe par Game Center, le service de jeu d’Apple déjà présent sur l’iPhone.',
    },
    {
      question: 'Contrée est-elle gratuite ?',
      answer:
        'Oui. Contrée : Belote & Coinche est gratuite sur l’App Store, pour iPhone (il n’existe pas de version Android). Elle est financée par une publicité plein écran entre certaines manches, jamais pendant le jeu, et sans aucune bannière. Un achat intégré facultatif, « Sans publicité », la retire définitivement ; des packs de pièces sont aussi proposés pour la boutique de dos de cartes.',
    },
    {
      question: 'Peut-on jouer avec des amis en ligne ?',
      answer:
        'Oui, via Game Center : lancez une partie rapide avec des joueurs du monde entier, ou créez une partie privée et partagez son code à vos amis. Les sièges vides sont tenus par l’ordinateur, qui remplace aussi un joueur qui quitte la partie. Il n’y a pas de chat entre joueurs : on joue, simplement.',
    },
    {
      question: 'Quelles règles de la belote contrée sont appliquées ?',
      answer:
        'Les règles classiques de la contrée : annonces de 80 à 160 puis capot à 250, contre (×2) et surcontre (×4), obligation de fournir, de couper et de monter à l’atout, belote-rebelote (+20) et dix de der. La partie se joue en 500, 1000 ou 1500 points, et un écran de règles les rappelle dans l’app.',
    },
    {
      question: 'Peut-on jouer à Contrée avec VoiceOver ?',
      answer:
        'Oui, depuis la version 1.4. Chaque carte posée est annoncée avec le nom du joueur (« Ouest joue le roi de cœur »), ainsi que chaque enchère et votre tour de jeu ; la partie ralentit pour que chaque annonce soit entendue en entier. Touchez deux fois avec deux doigts pour réentendre le pli en cours, et le rotor Actions rappelle le dernier pli, le contrat et le score.',
    },
  ],

  schema: {
    alternateName: ['Contrée : Belote & Coinche', 'Coinche', 'Belote contrée'],
    featureList: [
      'Belote contrée (coinche) à quatre joueurs, en deux équipes',
      'Tutoriel interactif en dix leçons pour débutants',
      'Annonces de 80 à 160, puis capot à 250',
      'Contre (×2) et surcontre (×4)',
      'Obligations de fournir, couper et monter à l’atout',
      'Belote-rebelote (+20) et dix de der',
      'IA en trois niveaux : Facile, Normal, Difficile',
      'Score cible de 500, 1000 ou 1500 points',
      'Sauvegarde automatique et statistiques',
      'Écran de règles et compatibilité VoiceOver',
      'Multijoueur en ligne via Game Center',
      'Solo jouable hors ligne',
    ],
  },

  cta: {
    title: 'À vous d’annoncer',
    body: 'Contrée : Belote & Coinche est disponible gratuitement sur l’App Store, pour iPhone.',
  },

  meta: {
    title: 'Contrée : Belote & Coinche — la belote contrée sur iPhone',
    description:
      'La belote contrée, aussi appelée coinche, sur iPhone : annonces de 80 au capot, contre et surcontre, belote-rebelote, dix de der, IA en trois niveaux et parties en ligne via Game Center. Gratuit, sans compte.',
  },

  chips: [],
};

const en: AppCopy = {
  tagline: 'Belote contrée · Coinche · iPhone',

  headline: {
    lead: 'Belote contrée.',
    highlight: 'Every rule.',
  },

  intro:
    'Belote contrée, also known as coinche: bidding up to capot, contre, surcontre, belote and rebelote, ten of last. The rules are not simplified: they are the ones people play around a real table. If you are new to the game, an interactive tutorial teaches it step by step.',

  stats: [
    { value: '162', label: 'points per deal' },
    { value: '80 → 250', label: 'from bids to capot' },
    { value: '3', label: 'AI levels' },
    { value: '10', label: 'lessons to learn' },
  ],

  sections: [
    {
      id: 'how-it-plays',
      kicker: 'The bidding',
      title: 'Bid, double, redouble',
      body: 'Most of a contrée game is decided in the bidding. Climb from 80 to 160 or go for capot, and if you think your opponents have bid too high, double them.',
      items: [
        {
          title: 'A tutorial to learn',
          body: 'Ten short lessons with real cards: trumps, bidding, following suit, trumping, overtrumping, helping your partner. Every answer is explained, and the tutorial ends with a first game on Easy.',
        },
        {
          title: 'The bids',
          body: 'From 80 to 160, then Capot at 250, with choice of trump. Each bid must beat the previous one; bidding ends after three passes.',
        },
        {
          title: 'Contre and surcontre',
          body: 'Contre (×2) by the defence, surcontre (×4) by the taker. Then the takers either make their contract or go down.',
        },
        {
          title: 'Follow, trump, overtrump',
          body: 'The obligations are enforced to the letter. Cards you are not allowed to play are dimmed, so you can neither make a mistake nor cheat.',
        },
        {
          title: 'Belote and rebelote',
          body: 'King and Queen of trumps: +20, announced on screen the moment they fall.',
        },
        { title: 'Ten of last', body: 'The ten points of the final trick, just like at the table.' },
        {
          title: 'An AI that counts cards',
          body: 'Three levels, and a partner who plays properly. On Hard, the AI remembers what has already fallen.',
        },
      ],
    },
    {
      id: 'gallery-tilt',
      title: 'At the table',
    },
    {
      id: 'privacy',
      kicker: 'Privacy',
      title: 'No account',
      body: 'The game runs offline, with no account to create; multiplayer goes through Game Center. The full list of included SDKs is in the privacy policy.',
    },
    {
      id: 'faq',
      kicker: 'FAQ',
      title: 'Coinche on iPhone, in practice',
    },
  ],

  faq: [
    {
      question: 'What is Contrée?',
      answer:
        'Contrée: Belote & Coinche is a free card game for iPhone that recreates belote contrée, also known as coinche, the French trick-taking game, with all its rules: bids from 80 to 160 then capot at 250, double and redouble, the obligation to follow suit, trump and overtrump, belote-rebelote and the last-trick bonus. In solo play, four players compete in two teams, with a partner and two opponents controlled by an AI at three levels; on Hard, it remembers the cards already played. An interactive ten-lesson tutorial teaches beginners the game. Online multiplayer runs through Game Center, as a quick match or a private game with friends. Solo play works offline, without an account, and the app supports VoiceOver. The game is funded by a full-screen ad between some rounds and by optional videos; an in-app purchase removes the ads, and coin packs are offered. It is published by AppCraft31, an independent studio based in Toulouse, France.',
    },
    {
      question: 'Can I learn belote contrée with Contrée?',
      answer:
        'Yes. The “Learn to play” button opens an interactive ten-lesson tutorial: the aim of the game, trumps, bidding, following suit, trumping, overtrumping, belote-rebelote and ten of last, contre and surcontre. Every exercise uses real cards and every answer is explained; it ends with a first game on Easy.',
    },
    {
      question: 'Can I play coinche against the computer?',
      answer:
        'Yes. Playing Contrée solo, you team up with a partner against two opponents, all three played by the AI: a real four-player game of belote contrée (coinche), in two teams.',
    },
    {
      question: 'What difficulty levels does Contrée have?',
      answer:
        'Contrée has three difficulty levels: Easy, Normal and Hard. On Hard, the AI remembers the cards that have already been played.',
    },
    {
      question: 'Can I play Contrée offline?',
      answer:
        'Yes. In Contrée, solo games against the AI need no connection, and they are saved automatically. Only online multiplayer requires the internet.',
    },
    {
      question: 'Do I need to create an account to play Contrée?',
      answer:
        'No, Contrée has no account to create. Online multiplayer goes through Game Center, Apple’s gaming service already built into the iPhone.',
    },
    {
      question: 'Is Contrée free?',
      answer:
        'Yes. Contrée: Belote & Coinche is free on the App Store, for iPhone (there is no Android version). It is funded by a full-screen ad between some rounds, never during play, and has no banner ads. An optional “Ad-free” in-app purchase removes it for good; coin packs are also offered for the card back shop.',
    },
    {
      question: 'Can I play Contrée with friends online?',
      answer:
        'Yes, Contrée has online multiplayer through Game Center: start a quick match with players from around the world, or create a private game and share its code with your friends. Empty seats are played by the computer, which also takes over from a player who leaves. There is no chat between players.',
    },
    {
      question: 'Which belote contrée rules are used?',
      answer:
        'Contrée uses the classic rules: bids from 80 to 160, then capot at 250, contre (×2) and surcontre (×4), the obligation to follow suit, to trump and to overtrump, belote-rebelote (+20) and ten of last. Games are played to 500, 1000 or 1500 points, and a rules screen in the app sums them up.',
    },
    {
      question: 'Can I play Contrée with VoiceOver?',
      answer:
        'Yes, since version 1.4. Every card played is announced with the player’s name (“West plays the king of hearts”), as is every bid and your turn; the game slows down so each announcement is heard in full. Double-tap with two fingers to hear the current trick again, and the Actions rotor recalls the last trick, the contract and the score.',
    },
  ],

  schema: {
    alternateName: ['Contrée: Belote & Coinche', 'Coinche', 'Belote contrée'],
    featureList: [
      'Four-player belote contrée (coinche), in two teams',
      'Interactive ten-lesson tutorial for beginners',
      'Bids from 80 to 160, then capot at 250',
      'Contre (×2) and surcontre (×4)',
      'Follow, trump and overtrump obligations enforced',
      'Belote-rebelote (+20) and ten of last',
      'Three AI levels: Easy, Normal, Hard',
      'Target score of 500, 1000 or 1500 points',
      'Automatic save and statistics',
      'Rules screen and VoiceOver support',
      'Online multiplayer through Game Center',
      'Solo play offline',
    ],
  },

  cta: {
    title: 'Your bid',
    body: 'Contrée: Belote & Coinche is available free on the App Store, for iPhone.',
  },

  meta: {
    title: 'Contrée: Belote & Coinche — belote contrée on iPhone',
    description:
      'Belote contrée, also known as coinche, on iPhone: bids from 80 up to capot, contre and surcontre, belote-rebelote, ten of last, three AI levels and online games through Game Center. Free, no account.',
  },

  chips: [],
};

export const pageCopy: Partial<Record<Lang, AppCopy>> = { fr, en };
