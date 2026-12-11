import type { AppCopy, Lang } from '@/lib/types';

/**
 * Textes repris de l'ancienne page `apps/glyphe.html`, à une correction près.
 *
 * L'ancienne page annonçait « aucune pub, aucun achat pour jouer ». Le code du
 * jeu (`~/StudioProjects/glyphe/ios/GlypheMockup/Services/MonetizationConfig.swift`)
 * déclare des unités AdMob de production — bannière, interstitiel et vidéo
 * récompensée — ainsi qu'un achat non consommable « Glyphe+ » qui retire la
 * publicité. La page dit donc désormais ce que l'app fait réellement.
 *
 * Relue le 29 novembre 2026 pour la 2.1 publiée
 * (`~/StudioProjects/AppStore/glyphe/ios`) : cinq essais et non six
 * (`GameState.maxGuesses`), deuxième énigme quotidienne « l'Ordre »
 * (`OrderGame.swift`), classements du jour, de la semaine et des Maîtres,
 * départagés au temps (`Engine/Competition.swift`, `firebase/firestore.rules`)
 * et envoyés automatiquement (`LeaderboardStore.submitCode`), iPad, Firebase
 * Analytics. La bannière n'est affichée nulle part : seuls l'interstitiel et
 * la vidéo récompensée sont utilisés.
 */
const fr: AppCopy = {
  tagline: 'Déduction quotidienne · iPhone et iPad',

  headline: {
    lead: 'Le code du jour,',
    highlight: 'par pure déduction.',
  },

  intro:
    'Un code secret de quatre glyphes à percer en cinq essais. À chaque proposition, le plateau vous répond : bien placé, présent ailleurs, ou absent. Puis l’Ordre : placez les six glyphes sur une ligne pour que toutes les relations soient vraies, en trois vérifications. Tout le monde affronte les mêmes énigmes, chaque jour.',

  stats: [
    { value: '4', label: 'glyphes à trouver' },
    { value: '5', label: 'essais' },
    { value: '2', label: 'énigmes par jour' },
    { value: '2', label: 'thèmes' },
  ],

  sections: [
    {
      id: 'rules',
      kicker: 'Comment jouer',
      title: 'Trois réponses, et rien d’autre',
      body: 'Le plateau ne vous dit jamais où vous vous trompez. Il vous dit seulement de combien.',
      items: [
        { title: 'Bien placé', body: 'Le bon glyphe, à la bonne position.' },
        { title: 'Présent', body: 'Le glyphe est dans le code, mais ailleurs.' },
        { title: 'Absent', body: 'Ce glyphe n’est pas — ou plus — dans le code.' },
      ],
    },
    {
      id: 'features',
      kicker: 'Pensé pour le confort',
      title: 'Un jeu calme et élégant',
      items: [
        {
          title: 'Deux énigmes par jour',
          body: 'Le Code et l’Ordre, les mêmes pour tout le monde. Revenez chaque jour et entretenez votre série ; l’entraînement, lui, est illimité.',
        },
        {
          title: 'Classements',
          body: 'Classements du jour, de la semaine et des Maîtres (la moyenne sur 30 jours), en ligne et sur Game Center.',
        },
        {
          title: 'Clair & sombre',
          body: 'Thèmes clair et sombre, ou suivi automatique de votre système.',
        },
        {
          title: 'Mode daltonien',
          body: 'Chaque case porte aussi un symbole distinct, pas seulement une couleur.',
        },
        {
          title: 'Hors-ligne',
          body: 'L’énigme du jour se joue sans connexion ; votre résultat part au classement dès que le réseau revient.',
        },
        {
          title: 'Pas de compte à rebours',
          body: 'Aucune horloge ne vous presse : réfléchissez le temps qu’il faut. Le temps passé ne sert qu’à départager les ex æquo au classement du jour.',
        },
      ],
    },
    {
      id: 'privacy',
      kicker: 'Vie privée',
      title: 'Gratuit, financé par la publicité',
      body: 'Glyphe est gratuit et intègre le SDK Google AdMob : un interstitiel en fin de partie et une vidéo facultative pour un indice de plus. Un écran de consentement s’affiche dans l’Espace économique européen, au Royaume-Uni et en Suisse, et iOS vous demande votre accord avant tout suivi publicitaire. L’achat « Glyphe+ » retire toute la publicité et débloque les indices illimités. Le jeu envoie des statistiques d’usage (Firebase Analytics) et, pour les classements, vos résultats du jour avec votre pseudo, sans compte à créer. Votre progression reste sur l’appareil.',
    },
    {
      id: 'faq',
      kicker: 'Questions fréquentes',
      title: 'Glyphe, en pratique',
    },
  ],

  faq: [
    {
      question: 'Qu’est-ce que Glyphe ?',
      answer:
        'Glyphe est un jeu de déduction quotidien pour iPhone et iPad, édité par AppCraft31, studio indépendant de Toulouse. Chaque jour, deux énigmes, les mêmes pour tous les joueurs. Le Code : retrouver une combinaison secrète de quatre glyphes en cinq essais au plus ; après chaque proposition, le plateau indique combien de glyphes sont bien placés, présents ailleurs ou absents, sans dire lesquels. L’Ordre : ranger six glyphes sur une ligne pour que toutes les relations données soient vraies, avec trois vérifications. Aucun compte à rebours : le temps ne sert qu’à départager les ex æquo. Le jeu s’adresse aux amateurs de logique qui veulent une énigme courte par jour. Il propose des classements du jour, de la semaine et des Maîtres, un mode daltonien qui ajoute un symbole à chaque case, et l’énigme du jour se joue sans connexion. Glyphe est gratuit, financé par la publicité ; l’achat unique « Glyphe+ » retire toute la publicité et débloque les indices illimités. Il est traduit en six langues.',
    },
    {
      question: 'Glyphe est-il gratuit ?',
      answer:
        'Oui. Glyphe est gratuit à télécharger sur l’App Store et financé par la publicité : un interstitiel en fin de partie et une vidéo facultative pour obtenir un indice de plus. L’achat unique « Glyphe+ » retire la publicité et rend les indices illimités.',
    },
    {
      question: 'À quelle heure change l’énigme de Glyphe ?',
      answer:
        'Glyphe passe à l’énigme suivante à minuit, à l’heure de votre appareil. En dehors des deux énigmes du jour, le mode entraînement est illimité.',
    },
    {
      question: 'Peut-on jouer à Glyphe hors ligne ?',
      answer:
        'Oui. L’énigme du jour de Glyphe se joue sans connexion ; votre résultat part au classement dès que le réseau revient.',
    },
    {
      question: 'Faut-il créer un compte pour jouer à Glyphe ?',
      answer:
        'Non. Glyphe ne demande aucune inscription : pour les classements, un identifiant anonyme est créé automatiquement et vous choisissez seulement un pseudo. Sur iPhone et iPad, vos scores vont aussi à Game Center.',
    },
    {
      question: 'Sur quels appareils peut-on jouer à Glyphe ?',
      answer:
        'Glyphe est disponible sur iPhone et iPad, sur l’App Store (iOS 17 ou plus récent). Il n’existe pas de version Android.',
    },
  ],

  cta: {
    title: 'Le code du jour vous attend',
    body: 'Glyphe est disponible gratuitement sur l’App Store.',
  },

  meta: {
    title: 'Glyphe — le code du jour, par pure déduction',
    description:
      'Percez un code secret de quatre glyphes en cinq essais, puis remettez six glyphes dans l’Ordre. Deux énigmes par jour, les mêmes pour tous, avec classements, mode daltonien et jeu hors connexion.',
  },

  chips: [],
};

const en: AppCopy = {
  tagline: 'Daily deduction · iPhone and iPad',

  headline: {
    lead: 'Today’s code,',
    highlight: 'by pure deduction.',
  },

  intro:
    'A secret code of four glyphs to crack in five guesses. After each attempt the board answers: right place, somewhere else, or not there at all. Then the Order: place the six glyphs on a line so that every relation holds, in three checks. Everyone faces the same puzzles, every day.',

  stats: [
    { value: '4', label: 'glyphs to find' },
    { value: '5', label: 'guesses' },
    { value: '2', label: 'puzzles a day' },
    { value: '2', label: 'themes' },
  ],

  sections: [
    {
      id: 'rules',
      kicker: 'How to play',
      title: 'Three answers, and nothing else',
      body: 'The board never tells you where you went wrong, only by how much.',
      items: [
        { title: 'Right place', body: 'The right glyph, in the right position.' },
        { title: 'Present', body: 'The glyph is in the code, but elsewhere.' },
        { title: 'Absent', body: 'That glyph is not in the code, or no longer is.' },
      ],
    },
    {
      id: 'features',
      kicker: 'Built for comfort',
      title: 'A calm, elegant game',
      items: [
        {
          title: 'Two puzzles a day',
          body: 'The Code and the Order, the same for everyone. Come back each day and keep your streak alive; training is unlimited.',
        },
        {
          title: 'Leaderboards',
          body: 'Daily, weekly and Masters leaderboards (the 30-day average), online and on Game Center.',
        },
        { title: 'Light & dark', body: 'Light and dark themes, or follow your system setting automatically.' },
        {
          title: 'Colour-blind mode',
          body: 'Every cell carries a distinct symbol as well as its colour.',
        },
        {
          title: 'Offline',
          body: 'The daily puzzle plays with no connection; your result is sent to the leaderboard as soon as the network is back.',
        },
        { title: 'No countdown', body: 'No clock rushes you: think for as long as you need. The time spent only breaks ties in the daily leaderboard.' },
      ],
    },
    {
      id: 'privacy',
      kicker: 'Privacy',
      title: 'Free, funded by advertising',
      body: 'Glyphe is free and includes the Google AdMob SDK: an interstitial at the end of a game and an optional video for an extra hint. A consent form is shown in the European Economic Area, the United Kingdom and Switzerland, and iOS asks for your permission before any ad tracking. The “Glyphe+” purchase removes all advertising and unlocks unlimited hints. The game sends usage statistics (Firebase Analytics) and, for the leaderboards, your daily results with your nickname, with no account to create. Your progress stays on the device.',
    },
    {
      id: 'faq',
      kicker: 'FAQ',
      title: 'Glyphe, in practice',
    },
  ],

  faq: [
    {
      question: 'What is Glyphe?',
      answer:
        'Glyphe is a daily deduction game for iPhone and iPad, published by AppCraft31, an independent studio based in Toulouse, France. Every day it offers two puzzles, the same for every player. The Code: find a secret combination of four glyphs in at most five guesses; after each attempt the board tells you how many glyphs are in the right place, present elsewhere or absent, without saying which ones. The Order: arrange six glyphs on a line so that every given relation holds, with three checks. There is no countdown: time only breaks ties. The game is aimed at logic lovers who want one short puzzle a day. It has daily, weekly and Masters leaderboards, a colour-blind mode that adds a symbol to every cell, and the daily puzzle plays with no connection. Glyphe is free and funded by advertising; the one-time “Glyphe+” purchase removes all ads and unlocks unlimited hints. It is available in six languages.',
    },
    {
      question: 'Is Glyphe free?',
      answer:
        'Yes. Glyphe is free to download on the App Store and funded by advertising: an interstitial at the end of a game and an optional video for an extra hint. The one-time “Glyphe+” purchase removes ads and makes hints unlimited.',
    },
    {
      question: 'When does the Glyphe puzzle change?',
      answer:
        'Glyphe moves to the next puzzle at midnight, on your device’s time. Beyond the two daily puzzles, training mode is unlimited.',
    },
    {
      question: 'Can I play Glyphe offline?',
      answer:
        'Yes. The Glyphe daily puzzle plays with no connection; your result is sent to the leaderboard as soon as the network is back.',
    },
    {
      question: 'Do I need an account to play Glyphe?',
      answer:
        'No. Glyphe requires no sign-up: for the leaderboards, an anonymous identifier is created automatically and you only pick a nickname. On iPhone and iPad, your scores also go to Game Center.',
    },
    {
      question: 'Which devices can I play Glyphe on?',
      answer:
        'Glyphe is available on iPhone and iPad, on the App Store (iOS 17 or later). There is no Android version.',
    },
  ],

  cta: {
    title: 'Today’s code is waiting',
    body: 'Glyphe is available free on the App Store.',
  },

  meta: {
    title: 'Glyphe — today’s code, by pure deduction',
    description:
      'Crack a secret four-glyph code in five guesses, then put six glyphs in Order. Two puzzles a day, the same for everyone, with leaderboards, colour-blind mode and offline play.',
  },

  chips: [],
};

export const pageCopy: Partial<Record<Lang, AppCopy>> = { fr, en };
