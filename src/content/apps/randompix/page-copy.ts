import type { AppCopy, Lang } from '@/lib/types';

/** Textes repris de l'ancienne page `apps/randompix.html`. */
const fr: AppCopy = {
  tagline: 'Party game · 2 à 10 joueurs · iPhone et Android',

  headline: {
    lead: 'Devine',
    highlight: 'à qui est la photo.',
  },

  intro:
    'Le party game qui pioche dans VOS souvenirs. Chacun ajoute quelques photos au hasard de sa galerie, et tout le monde devine à qui elles appartiennent. Fous rires garantis.',

  stats: [
    { value: '2 → 10', label: 'joueurs' },
    { value: '15 s', label: 'pour deviner' },
    { value: '1000', label: 'points maximum' },
    { value: '6', label: 'chiffres pour le code' },
  ],

  sections: [
    {
      id: 'how-it-plays',
      kicker: 'Comment ça marche',
      title: 'Un jeu fait pour les soirées',
      body: 'Autour d’une table ou à distance, il suffit d’un iPhone chacun. Crée un salon, partage le code à six chiffres, et c’est parti.',
      items: [
        {
          title: '1 · Crée un salon',
          body: 'L’hôte crée une partie et partage le code à six chiffres avec ses amis.',
        },
        {
          title: '2 · Choisissez vos photos',
          body: 'Chacun valide quelques photos piochées au hasard dans sa galerie. Rien ne part sans votre accord.',
        },
        {
          title: '3 · Devinez et marquez',
          body: '5, 10 ou 15 manches. Une photo, quatre noms : plus tu réponds vite, plus tu marques.',
        },
        {
          title: 'Combos ×2',
          body: 'Enchaîne les bonnes réponses pour déclencher un combo qui double ton score.',
        },
        {
          title: 'Réactions emoji',
          body: 'Balance des emojis en pleine partie pour chambrer tes potes en temps réel.',
        },
        {
          title: 'Confettis & podium',
          body: 'Fin de manche dès que tout le monde a voté, confettis pour le gagnant, podium animé.',
        },
      ],
    },
    {
      id: 'privacy',
      kicker: 'Vie privée',
      title: 'Des photos éphémères',
      body: 'Aucun compte, aucune inscription. Vos photos sont chiffrées le temps d’une partie, puis supprimées automatiquement — elles ne servent qu’à la manche en cours.',
    },
    {
      id: 'faq',
      kicker: 'Questions fréquentes',
      title: 'randompix, en pratique',
    },
  ],

  faq: [
    {
      question: 'Qu’est-ce que randompix ?',
      answer:
        'randompix est un party game pour iPhone et Android, édité par AppCraft31, studio indépendant de Toulouse. Le principe : chaque joueur valide quelques photos tirées au hasard de sa propre galerie, puis, à chaque manche, le groupe doit deviner à qui appartient la photo affichée, parmi quatre noms et en quinze secondes. Plus la réponse est rapide, plus elle rapporte de points, et les bonnes réponses enchaînées déclenchent des combos. Une partie réunit de 2 à 10 joueurs, chacun sur son téléphone, autour d’une table ou à distance : l’hôte crée un salon et partage un code à six chiffres, iPhone et Android mélangés. D’autres modes renouvellent le jeu, comme Blitz, Dézoom ou Qui de nous. Il ne faut aucun compte, et les photos envoyées sont supprimées du serveur à la fin de la partie. randompix est gratuit, avec publicité et 3 parties par jour ; des achats uniques facultatifs, dont « Illimité », lèvent la limite et retirent la publicité.',
    },
    {
      question: 'Comment se joue randompix ?',
      answer:
        'randompix est un party game où l’on devine à qui appartient une photo tirée de la galerie d’un des joueurs. L’hôte crée un salon et partage son code à six chiffres, chacun valide quelques photos de sa galerie, puis à chaque manche il faut retrouver le propriétaire de la photo parmi quatre noms. D’autres modes de jeu sont proposés : Blitz, Dézoom, Chronologie, Légende de choc et Qui de nous.',
    },
    {
      question: 'À combien de joueurs peut-on jouer à randompix ?',
      answer:
        'Une partie de randompix réunit de 2 à 10 joueurs, chacun sur son propre téléphone, autour d’une table ou à distance. Les modes Légende de choc et Qui de nous demandent au moins 3 joueurs.',
    },
    {
      question: 'randompix est-il gratuit ?',
      answer:
        'Oui, randompix est gratuit à télécharger sur l’App Store et sur Google Play. La version gratuite permet 3 parties par jour et affiche de la publicité : une pub plein écran en fin de partie, jamais pendant une manche, et une bannière sur certains écrans hors jeu. Des achats uniques facultatifs existent : « Illimité » (parties illimitées, publicité retirée, tous les emojis), le « Pack Médium » (15 parties par jour, publicité maintenue) et deux packs d’emojis.',
    },
    {
      question: 'Mes photos sont-elles conservées sur un serveur ?',
      answer:
        'Non, randompix ne conserve pas les photos : seules celles que vous avez validées sont envoyées, le temps de la partie, puis supprimées du serveur dès qu’elle se termine. Par sécurité, un salon inactif expire au bout de deux heures et les photos qui y restent sont effacées automatiquement.',
    },
    {
      question: 'Faut-il créer un compte pour jouer à randompix ?',
      answer:
        'Non, randompix ne demande ni inscription, ni e-mail, ni mot de passe. Un prénom suffit pour créer ou rejoindre un salon.',
    },
    {
      question: 'Peut-on jouer à randompix entre iPhone et Android ?',
      answer:
        'Oui, les joueurs iPhone et Android de randompix peuvent se retrouver dans le même salon. Il suffit de saisir le code à six chiffres de la partie, quel que soit son téléphone.',
    },
  ],

  cta: {
    title: 'Il faut être au moins deux',
    body: 'randompix est disponible gratuitement sur l’App Store et Google Play.',
  },

  meta: {
    title: 'randompix — devine à qui est la photo',
    description:
      'Le party game qui pioche dans vos vraies photos : de 2 à 10 joueurs, un code à six chiffres, quinze secondes pour deviner, combos et podium animé. Photos éphémères et sans compte.',
  },

  chips: [],
};

const en: AppCopy = {
  tagline: 'Party game · 2 to 10 players · iPhone and Android',

  headline: {
    lead: 'Guess',
    highlight: 'whose photo it is.',
  },

  intro:
    'The party game that digs into YOUR memories. Everyone adds a few random photos from their gallery, and the group guesses whose they are. Laughter guaranteed.',

  stats: [
    { value: '2 → 10', label: 'players' },
    { value: '15 s', label: 'to guess' },
    { value: '1000', label: 'points max' },
    { value: '6', label: 'digits in the code' },
  ],

  sections: [
    {
      id: 'how-it-plays',
      kicker: 'How it works',
      title: 'A game built for evenings',
      body: 'Around a table or far apart, all it takes is one iPhone each. Create a room, share the six-digit code, and off you go.',
      items: [
        {
          title: '1 · Create a room',
          body: 'The host starts a game and shares the six-digit code with their friends.',
        },
        {
          title: '2 · Pick your photos',
          body: 'Everyone approves a few photos drawn at random from their gallery. Nothing leaves without your say-so.',
        },
        {
          title: '3 · Guess and score',
          body: '5, 10 or 15 rounds. One photo, four names: the faster you answer, the more you score.',
        },
        {
          title: 'Combos ×2',
          body: 'Chain correct answers to trigger a combo that doubles your score.',
        },
        {
          title: 'Emoji reactions',
          body: 'Throw emojis mid-game to tease your friends in real time.',
        },
        {
          title: 'Confetti & podium',
          body: 'The round ends as soon as everyone has voted, with confetti for the winner and an animated podium.',
        },
      ],
    },
    {
      id: 'privacy',
      kicker: 'Privacy',
      title: 'Photos that do not stay',
      body: 'No account, no sign-up. Your photos are encrypted for the duration of a game, then deleted automatically — they only serve the round being played.',
    },
    {
      id: 'faq',
      kicker: 'FAQ',
      title: 'randompix, in practice',
    },
  ],

  faq: [
    {
      question: 'What is randompix?',
      answer:
        'randompix is a party game for iPhone and Android, published by AppCraft31, an independent studio based in Toulouse, France. The idea: each player approves a few photos drawn at random from their own gallery, then, every round, the group has to guess who owns the photo on screen, from four names and within fifteen seconds. The faster the answer, the more points it earns, and chains of correct answers trigger combos. A game brings together 2 to 10 players, each on their own phone, around a table or far apart: the host creates a room and shares a six-digit code, with iPhone and Android mixed. Other modes keep things fresh, such as Blitz, Zoom out or Who of us. No account is needed, and uploaded photos are deleted from the server when the game ends. randompix is free, with ads and 3 games a day; optional one-time purchases, including “Unlimited”, lift the limit and remove the ads.',
    },
    {
      question: 'How do you play randompix?',
      answer:
        'randompix is a party game where you guess who owns a photo drawn from one of the players’ galleries. The host creates a room and shares its six-digit code, everyone approves a few photos from their gallery, then each round you have to pick the photo’s owner from four names. Other game modes are available too: Blitz, Zoom out, Timeline, Caption battle and Who of us.',
    },
    {
      question: 'How many players can play randompix?',
      answer:
        'A game of randompix brings together 2 to 10 players, each on their own phone, around a table or far apart. The Caption battle and Who of us modes need at least 3 players.',
    },
    {
      question: 'Is randompix free?',
      answer:
        'Yes, randompix is free to download on the App Store and Google Play. The free version allows 3 games a day and shows ads: a full-screen ad at the end of a game, never during a round, and a banner on some screens outside the game. Optional one-time purchases are available: “Unlimited” (unlimited games, ads removed, every emoji), the “Medium Pack” (15 games a day, ads stay on) and two emoji packs.',
    },
    {
      question: 'Are my photos kept on a server?',
      answer:
        'No, randompix does not keep your photos: only the ones you approve are uploaded, for the length of the game, then deleted from the server as soon as it ends. As a safeguard, an inactive room expires after two hours and any photos left in it are erased automatically.',
    },
    {
      question: 'Do I need an account to play randompix?',
      answer:
        'No, randompix asks for no sign-up, no email and no password. A first name is all you need to create or join a room.',
    },
    {
      question: 'Can iPhone and Android players play randompix together?',
      answer:
        'Yes, randompix players on iPhone and Android can join the same room. Just enter the game’s six-digit code, whatever phone you use.',
    },
  ],

  cta: {
    title: 'It takes at least two',
    body: 'randompix is available free on the App Store and Google Play.',
  },

  meta: {
    title: 'randompix — guess whose photo it is',
    description:
      'The party game built on your real photos: 2 to 10 players, a six-digit code, fifteen seconds to guess, combos and an animated podium. Ephemeral photos, no account.',
  },

  chips: [],
};

export const pageCopy: Partial<Record<Lang, AppCopy>> = { fr, en };
