import type { AppCopy, Lang } from '@/lib/types';

/**
 * Textes de la page `apps/talon.html`.
 *
 * Réécrits le 17 août 2026 : Talon était vendue 1,99 € et la page promettait
 * « zéro publicité ». Le jeu est désormais gratuit et financé par AdMob, avec un
 * achat qui retire les annonces. L'audit des SDK
 * (`~/StudioProjects/solitaire/pubspec.yaml`) fait foi, et il liste maintenant
 * `google_mobile_ads` et `in_app_purchase` : la page devait suivre, sous peine
 * de mentir à l'endroit exact où les stores exigent la vérité.
 */
const fr: AppCopy = {
  tagline: 'Solitaire Klondike & Spider · gratuit',

  headline: {
    lead: 'Le solitaire qui ne vous prend',
    highlight: 'jamais en otage.',
  },

  intro:
    'La plupart des solitaires du marché coupent chaque partie par trente secondes de publicité. Celui-ci ne coupe jamais une partie : une annonce entre deux, jamais pendant, jamais sur la donne du jour, et aucune bannière sur le plateau. Le jeu est gratuit et entier, et chaque donne du Solitaire comme du Spider 1 ou 2 familles a été résolue avant vous.',

  stats: [
    { value: '0', label: 'bannière' },
    { value: '2', label: 'jeux : Klondike & Spider' },
    { value: '5', label: 'niveaux, du Solitaire 1 carte au Spider 4 familles' },
    { value: '1', label: 'donne du jour' },
  ],

  sections: [
    {
      id: 'how-it-plays',
      kicker: 'Ce qui change',
      title: 'Un jeu de cartes qui respecte votre temps',
      items: [
        {
          title: 'Gratuit, et entier',
          body: 'Les deux jeux, les cinq niveaux, la donne du jour et les quatre thèmes dès le premier lancement. Aucune vie à attendre, aucun niveau à débloquer : les jetons, gagnés en jouant ou achetés, ne servent qu’à débloquer des paquets de cartes illustrés.',
        },
        {
          title: 'Une publicité qui se tient',
          body: 'Une annonce entre deux parties, jamais pendant, jamais sur la donne du jour, et aucune bannière sur le plateau. Un achat unique les retire définitivement.',
        },
        {
          title: 'Le jeu reste hors ligne',
          body: 'Dans le métro, en avion, à la campagne. Les donnes, la donne du jour et les codes de défi sont calculés sur l’appareil : seule la publicité a besoin du réseau, et son absence n’empêche jamais de jouer.',
        },
        {
          title: 'Des donnes gagnables',
          body: 'Chaque donne du Solitaire et du Spider 1 ou 2 familles a été résolue à l’avance : vous ne perdez plus une demi-heure sur une distribution sans solution. Le Spider 4 familles, lui, distribue au hasard, comme le veut la tradition.',
        },
        {
          title: 'Nouveau : Spider 2 familles',
          body: 'Le palier qui manquait entre le Spider d’une seule couleur et le redoutable 4 familles, avec ses donnes résolues et son par.',
        },
        {
          title: 'La donne du jour',
          body: 'Une distribution quotidienne, strictement identique pour tous les joueurs, où qu’ils soient. Sans compte et sans serveur.',
        },
        {
          title: 'Défis par code',
          body: 'Chaque partie porte un code court. Envoyez-le et votre adversaire joue exactement la même donne que vous.',
        },
        {
          title: 'Vos progrès en détail',
          body: 'Statistiques par jeu et par difficulté : victoires, séries, records de temps et de score, et vos parties face au par.',
        },
        {
          title: 'Partagez votre victoire',
          body: 'Une image soignée de votre partie gagnée — coups, écart au par, temps et code de défi — à envoyer à qui vous voulez.',
        },
        {
          title: 'Une table vivante',
          body: 'Sons de cartes et vibrations réglables, double tap pour monter une carte, cascade de cartes à la victoire, et un guide pour votre première partie.',
        },
        {
          title: 'Confortable pour tous',
          body: 'Jeu à quatre couleurs pour les daltoniens, mode une main, cartes décrites à VoiceOver, quatre thèmes.',
        },
      ],
    },
    {
      id: 'rules',
      kicker: 'L’idée centrale',
      title: 'Jouez contre la meilleure solution, pas contre le hasard',
      body: 'Un solveur a résolu chaque donne du catalogue avant vous. Le nombre de coups de sa solution s’affiche pendant la partie : c’est le par, comme au golf. Finir en dessous est possible — le solveur trouve une très bonne solution, pas nécessairement la meilleure.',
      items: [
        { title: 'Le par', body: 'Le nombre de coups de la solution trouvée par le solveur.' },
        { title: 'Vos coups', body: 'Comptés en direct, affichés à côté du par.' },
        { title: 'Sous le par', body: 'Le moment où le solitaire cesse d’être un passe-temps.' },
      ],
    },
    {
      id: 'gallery-stack',
      title: 'À la table',
    },
    {
      id: 'privacy',
      kicker: 'Vie privée',
      title: 'Le jeu ne demande rien, la régie se déclare',
      body: 'Pas de compte à créer, pas de serveur de jeu. Vos jetons, vos paquets et vos statistiques sont sauvegardés dans votre propre espace iCloud ou Google, auquel nous n’avons pas accès. La publicité et une mesure d’audience communiquent aussi : l’achat « Sans publicité » met fin à la première pour de bon, et la seconde se coupe dans les réglages. Les rappels, si vous les acceptez, sont programmés par l’appareil, sans serveur.',
    },
    {
      id: 'faq',
      kicker: 'Questions fréquentes',
      title: 'Talon, en pratique',
    },
  ],

  faq: [
    {
      question: 'Qu’est-ce que Talon ?',
      answer:
        'Talon est un jeu de solitaire pour iPhone, iPad et Android, édité par AppCraft31, studio indépendant de Toulouse. Il réunit les deux variantes les plus connues de la réussite : le Klondike, en pioche d’une ou de trois cartes, et le Spider, à une, deux ou quatre familles. Sa particularité : chaque donne du Klondike et du Spider à une ou deux familles a été résolue à l’avance par un solveur, elle est donc gagnable, et le nombre de coups de sa solution s’affiche pendant la partie, comme le par au golf. S’y ajoutent une donne du jour identique pour tous les joueurs, des défis par code court, des statistiques détaillées, quatre thèmes, un jeu à quatre couleurs et un mode une main. Talon s’adresse aux amateurs de patience comme à ceux qui veulent battre le solveur. Il est gratuit, financé par la publicité, sans bannière ni coupure en pleine partie, et un achat unique retire les annonces. Il se joue hors ligne, sans compte, en 13 langues.',
    },
    {
      question: 'Talon est-il gratuit ?',
      answer:
        'Oui. Talon est gratuit et complet dès le premier lancement, sur l’App Store et Google Play. Il est financé par la publicité : au plus une annonce toutes les trois parties libres, jamais pendant une partie ni sur la donne du jour, et des indices ou des jetons contre une courte vidéo. Un achat unique retire toutes les annonces et donne les indices directement. Des lots de jetons, facultatifs, sont aussi en vente : ils débloquent des paquets de cartes illustrés, qui se gagnent également en jouant.',
    },
    {
      question: 'Toutes les donnes de Talon sont-elles gagnables ?',
      answer:
        'Dans Talon, toutes les donnes du Solitaire (Klondike) et du Spider à une ou deux familles ont été résolues à l’avance : elles sont gagnables et affichent leur par. Le Spider à quatre familles distribue au hasard, sans par.',
    },
    {
      question: 'Peut-on jouer à Talon hors ligne ?',
      answer:
        'Oui. Talon se joue entièrement sans réseau : les donnes, la donne du jour et les codes de défi sont calculés sur l’appareil. Sans connexion, un indice par partie reste disponible.',
    },
    {
      question: 'Faut-il créer un compte pour jouer à Talon ?',
      answer:
        'Non. Talon ne demande ni compte, ni nom, ni adresse e-mail. Votre progression est enregistrée sur l’appareil et sauvegardée dans votre espace iCloud ou Google, sans écran de connexion. Pour défier quelqu’un, il suffit de lui envoyer le code de la donne.',
    },
    {
      question: 'Quelles données Talon envoie-t-il ?',
      answer:
        'Talon envoie des statistiques d’usage à Firebase, qu’un interrupteur dans les réglages coupe entièrement, et ce dont Google AdMob et ses régies partenaires, Unity Ads et Liftoff, ont besoin pour afficher une annonce. Là où la loi demande votre consentement publicitaire, il se modifie dans les réglages. Vos jetons, vos paquets et vos statistiques sont aussi sauvegardés dans votre espace iCloud ou Google, auquel AppCraft31 n’a pas accès.',
    },
  ],

  cta: {
    title: 'Disponible sur l’App Store et Google Play',
    body: 'Talon se télécharge gratuitement. Découvrez aussi nos autres jeux de cartes et de logique.',
  },

  meta: {
    title: 'Talon — solitaire Klondike & Spider, gratuit',
    description:
      'Un solitaire gratuit qui se joue hors ligne, sans bannière et sans coupure en pleine partie. Donnes résolues à l’avance avec leur « par », Spider 1, 2 ou 4 familles, statistiques détaillées et victoires à partager.',
  },

  chips: [],
};

const en: AppCopy = {
  tagline: 'Klondike & Spider solitaire · free',

  headline: {
    lead: 'The solitaire that never',
    highlight: 'holds you hostage.',
  },

  intro:
    'Most solitaire apps interrupt every game with thirty seconds of advertising. Talon shows one ad between two games, never during one and never on the daily deal, and there is no banner on the table. The game is free and complete, and every Klondike and 1- or 2-suit Spider deal was solved before it reaches you.',

  stats: [
    { value: '0', label: 'banners' },
    { value: '2', label: 'games: Klondike & Spider' },
    { value: '5', label: 'levels, from Klondike draw 1 to 4-suit Spider' },
    { value: '1', label: 'daily deal' },
  ],

  sections: [
    {
      id: 'how-it-plays',
      kicker: 'What changes',
      title: 'A card game that respects your time',
      items: [
        {
          title: 'Free, and complete',
          body: 'Both games, all five levels, the daily deal and the four themes from the first launch. There are no lives to wait for and no levels to unlock: tokens, earned by playing or bought, only unlock illustrated card decks.',
        },
        {
          title: 'Advertising that behaves',
          body: 'One ad between two games, never during play, never on the daily deal, and no banner on the table. A single purchase removes them for good.',
        },
        {
          title: 'The game stays offline',
          body: 'Play on the underground, on a plane or in the countryside. Deals, the daily deal and challenge codes are computed on the device. Only the ads need a network, and you can always play without one.',
        },
        {
          title: 'Winnable deals',
          body: 'Every Klondike and 1- or 2-suit Spider deal has been solved in advance, so you never lose half an hour on a deal with no solution. 4-suit Spider is dealt at random, as tradition has it.',
        },
        {
          title: 'New: 2-suit Spider',
          body: 'The missing step between one-colour Spider and the fearsome 4 suits, with solved deals and its own par.',
        },
        {
          title: 'The daily deal',
          body: 'One deal a day, exactly the same for every player, wherever they are. It works without an account or a server.',
        },
        {
          title: 'Challenges by code',
          body: 'Every game carries a short code. Send it, and your opponent plays exactly the deal you played.',
        },
        {
          title: 'Your progress in detail',
          body: 'Statistics by game and difficulty: wins, streaks, best times and scores, and how you fare against the par.',
        },
        {
          title: 'Share your win',
          body: 'An image of your winning game with its moves, distance to par, time and challenge code, ready to send to anyone.',
        },
        {
          title: 'A living table',
          body: 'Card sounds and adjustable vibrations, double-tap to send a card up, a card cascade when you win, and a guide for your first game.',
        },
        {
          title: 'Comfortable for everyone',
          body: 'Four-colour deck for colour-blind players, one-handed mode, cards described to VoiceOver, four themes.',
        },
      ],
    },
    {
      id: 'rules',
      kicker: 'The core idea',
      title: 'Play against the best solution, not against chance',
      body: 'A solver cracked every deal in the catalogue before you did. The move count of its solution is shown during play: that is the par, as in golf. You can finish under it, because the solver finds a very good solution that is not always the best one.',
      items: [
        { title: 'The par', body: 'The move count of the solution found by the solver.' },
        { title: 'Your moves', body: 'Counted live, shown next to the par.' },
        { title: 'Under par', body: 'The moment solitaire stops being a pastime.' },
      ],
    },
    {
      id: 'gallery-stack',
      title: 'At the table',
    },
    {
      id: 'privacy',
      kicker: 'Privacy',
      title: 'The game asks for nothing, the ad network declares itself',
      body: 'No account to create, no game server. Your tokens, decks and statistics are backed up to your own iCloud or Google space, which we cannot access. Advertising and analytics also use the network: the “Ad-free” purchase ends the ads for good, and you can turn analytics off in the settings. Reminders, if you accept them, are scheduled by the device, with no server.',
    },
    {
      id: 'faq',
      kicker: 'FAQ',
      title: 'Talon, in practice',
    },
  ],

  faq: [
    {
      question: 'What is Talon?',
      answer:
        'Talon is a solitaire game for iPhone, iPad and Android, published by AppCraft31, an independent studio based in Toulouse, France. It brings together the two best-known patience variants: Klondike, with one-card or three-card draw, and Spider, with one, two or four suits. Every Klondike deal and every one- or two-suit Spider deal has been solved in advance by a solver, so it can be won, and the number of moves in its solution is shown during play, like par in golf. It also has a daily deal that is the same for every player, challenges by short code, detailed statistics, four themes, a four-colour deck and a one-handed mode. Talon suits patience regulars as well as players who want to beat the solver. It is free, funded by ads, with no banners and no interruptions mid-game, and a one-time purchase removes the ads. It plays offline, without an account, in 13 languages.',
    },
    {
      question: 'Is Talon free?',
      answer:
        'Yes. Talon is free and complete from the first launch, on the App Store and Google Play. It is funded by ads: at most one ad every three free games, never during a game or on the daily deal, plus hints or tokens for watching a short video. A one-time purchase removes all ads and gives hints directly. Optional token packs are also sold: they unlock illustrated card decks, which can be earned by playing too.',
    },
    {
      question: 'Can every deal in Talon be won?',
      answer:
        'In Talon, every Solitaire (Klondike) deal and every one- or two-suit Spider deal has been solved in advance: they can be won and show their par. Four-suit Spider deals at random, without a par.',
    },
    {
      question: 'Can I play Talon offline?',
      answer:
        'Yes. Talon plays entirely without a network: deals, the daily deal and challenge codes are computed on the device. Without a connection, one hint per game remains available.',
    },
    {
      question: 'Do I need an account to play Talon?',
      answer:
        'No. Talon asks for no account, name or email address. Your progress is stored on the device and backed up to your own iCloud or Google space, with no sign-in screen. To challenge someone, just send them the deal’s code.',
    },
    {
      question: 'What data does Talon send?',
      answer:
        'Talon sends usage statistics to Firebase, which a switch in the settings turns off completely, and what Google AdMob and its partner networks, Unity Ads and Liftoff, need to show an ad. Where the law requires your consent to advertising, you can change it in the settings. Your tokens, decks and statistics are also backed up to your own iCloud or Google space, which AppCraft31 cannot access.',
    },
  ],

  cta: {
    title: 'Available on the App Store and Google Play',
    body: 'Talon is a free download. Have a look at our other card and logic games too.',
  },

  meta: {
    title: 'Talon — Klondike & Spider solitaire, free',
    description:
      'A free solitaire that plays offline, with no banners and no interruption mid-game. Deals solved in advance with their “par”, 1-, 2- or 4-suit Spider, detailed statistics and wins to share.',
  },

  chips: [],
};

export const pageCopy: Partial<Record<Lang, AppCopy>> = { fr, en };
