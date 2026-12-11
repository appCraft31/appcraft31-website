import type { AppCopy, Lang } from '@/lib/types';

/**
 * Textes repris de l'ancienne page `apps/remindo.html`. Relu le 29 novembre
 * 2026 sur la 2.3.0 : RevenueCat est retiré (achat direct par la boutique,
 * `lib/services/purchases_service.dart`), la seule connexion restante est le
 * téléchargement des polices (`google_fonts`, `lib/theme.dart`), et l'app
 * existe sur Apple Watch et Wear OS (`lib/services/watch_sync.dart`).
 */
const fr: AppCopy = {
  tagline: 'Pense-bête & second cerveau · iOS et Android',

  headline: {
    lead: 'Ta tête est pleine ?',
    highlight: 'Passe-moi tout, je m’en occupe.',
  },

  intro:
    'Remindo est un pense-bête qui ne demande rien : ni compte, ni configuration. On l’ouvre, on écrit, c’est réglé. Cortex — le petit cerveau rose qui vit dedans — garde ce qu’on lui confie et le remet sous les yeux au bon moment.',

  stats: [
    { value: '15', label: 'langues' },
    { value: '0', label: 'compte' },
    { value: '0', label: 'cloud' },
    { value: '4', label: 'formes de mémo' },
  ],

  sections: [
    {
      id: 'features',
      kicker: 'Le principe',
      title: 'Une note, un rappel, une routine, un objectif — le même geste',
      items: [
        {
          title: 'Des notes qui restent lisibles',
          body: 'Gras, italique, puces et petits encadrés. De quoi tenir une liste de courses ou des idées cadeaux sans que ça parte en vrac.',
        },
        {
          title: 'Des rappels au bon moment',
          body: 'Un jour, une heure, et Cortex fait signe. Le mode « heure exacte » est proposé mais reste facultatif : par défaut, rien ne réveille l’appareil pour rien.',
        },
        {
          title: 'Des routines en pilote automatique',
          body: 'Tous les jours ou chaque semaine. Elles reviennent seules, il ne reste qu’à cocher — et la case se remet à zéro d’elle-même le lendemain.',
        },
        {
          title: 'Des objectifs qui avancent',
          body: '30 pompes, 8 verres d’eau, 20 pages. On fixe un nombre, on ajoute sa progression au fil de la journée, et la barre se remplit.',
        },
        {
          title: 'Des relances, mais discrètes',
          body: 'Un point d’étape le midi, un coup de pouce le soir, aux horaires qu’on choisit. Dès qu’il ne reste rien à faire, Cortex se tait.',
        },
        {
          title: 'Widget et note express',
          body: 'Sa journée sur l’écran d’accueil, et un bouton dans les réglages rapides pour noter une idée en deux secondes. Et au poignet, sur Apple Watch ou Wear OS.',
        },
      ],
    },
    {
      id: 'gallery-device',
      title: 'À quoi ça ressemble',
    },
    {
      id: 'privacy',
      kicker: 'Vie privée',
      title: 'Vos notes ne sortent pas de votre téléphone',
      body: 'Remindo n’a ni compte, ni cloud, ni publicité. Vos notes vivent dans une base de données locale et ne sont envoyées à aucun serveur. Aucune statistique d’usage, aucun rapport de plantage, aucun intermédiaire pour l’achat de Remindo Plus, réglé directement avec l’App Store ou Google Play : la seule connexion de l’app sert à télécharger ses polices de caractères.',
    },
    {
      id: 'faq',
      kicker: 'Questions fréquentes',
      title: 'Remindo, en pratique',
    },
  ],

  faq: [
    {
      question: 'Qu’est-ce que Remindo ?',
      answer:
        'Remindo est une application de pense-bête pour iPhone et Android, éditée par AppCraft31, studio indépendant de Toulouse. Elle réunit quatre façons de ne rien oublier : des notes mises en forme, des rappels à une date et une heure, des routines qui reviennent d’elles-mêmes et se cochent chaque jour, et des objectifs chiffrés dont on suit la progression au fil de la journée. Cortex, une petite mascotte en forme de cerveau rose, envoie des relances discrètes aux horaires choisis et se tait dès que tout est fait. Remindo s’adresse à ceux qui ont la tête pleine et veulent tout noter sans rien configurer : ni compte, ni cloud, ni publicité, et les notes restent dans une base de données locale. L’app propose un widget d’écran d’accueil, existe sur Apple Watch et Wear OS, et parle quinze langues. Elle est gratuite jusqu’à quinze pense-bêtes actifs ; l’achat unique Remindo Plus lève les limites.',
    },
    {
      question: 'Remindo est-il gratuit ?',
      answer:
        'Oui. Remindo est gratuit à télécharger et sans publicité, jusqu’à quinze pense-bêtes actifs. Au-delà, l’achat unique Remindo Plus, réglé directement avec l’App Store ou Google Play, débloque tout pour toujours : ce n’est pas un abonnement.',
    },
    {
      question: 'Faut-il créer un compte pour utiliser Remindo ?',
      answer:
        'Non, Remindo ne demande ni compte ni configuration : on ouvre l’app et on écrit. Rien n’est envoyé dans un cloud.',
    },
    {
      question: 'Remindo fonctionne-t-il sans connexion ?',
      answer:
        'Oui. Remindo fonctionne sans réseau, et ses rappels sont des notifications programmées sur le téléphone lui-même. La seule connexion de l’app sert à télécharger ses polices de caractères.',
    },
    {
      question: 'Où sont stockées mes notes Remindo ?',
      answer:
        'Vos notes Remindo vivent dans une base de données locale, sur votre téléphone, et ne sont envoyées à aucun serveur. L’app n’envoie ni statistiques d’usage ni rapports de plantage.',
    },
    {
      question: 'Remindo fonctionne-t-il sur une montre connectée ?',
      answer:
        'Oui. Remindo existe sur Apple Watch, associée à un iPhone, et sur les montres Wear OS, associées à un téléphone Android.',
    },
  ],

  cta: {
    title: 'Disponible dès maintenant',
    body: 'Remindo est sur l’App Store et Google Play, en quinze langues.',
  },

  meta: {
    title: 'Remindo — ton second cerveau tout doux',
    description:
      'Notes, rappels datés, routines et objectifs chiffrés dans une seule app, sans compte ni cloud. Vos notes restent sur le téléphone et l’app fonctionne sans réseau.',
  },

  chips: [],
};

const en: AppCopy = {
  tagline: 'Memo & second brain · iOS and Android',

  headline: {
    lead: 'Head full?',
    highlight: 'Hand it over, I’ll keep it.',
  },

  intro:
    'Remindo is a memo app with no account and nothing to set up: you open it and write. Cortex, the little pink brain that lives inside, keeps what you hand it and brings it back at the right moment.',

  stats: [
    { value: '15', label: 'languages' },
    { value: '0', label: 'accounts' },
    { value: '0', label: 'cloud' },
    { value: '4', label: 'kinds of memo' },
  ],

  sections: [
    {
      id: 'features',
      kicker: 'The idea',
      title: 'Notes, reminders, routines and goals all work the same way',
      items: [
        {
          title: 'Notes that stay readable',
          body: 'Bold, italic, bullets and little callouts. Enough to hold a shopping list or gift ideas without it turning to mush.',
        },
        {
          title: 'Reminders at the right moment',
          body: 'A day, a time, and Cortex nudges you. “Exact time” mode is offered but optional: by default, the app never wakes the device without a reason.',
        },
        {
          title: 'Routines on autopilot',
          body: 'Daily or weekly. They come back on their own, you tick them off, and the box clears itself the next day.',
        },
        {
          title: 'Goals that move',
          body: '30 push-ups, 8 glasses of water, 20 pages. Set a number, add your progress through the day, and the bar fills up.',
        },
        {
          title: 'Nudges, but quiet ones',
          body: 'A midday check-in, an evening prompt, at the times you choose. As soon as nothing is left to do, Cortex goes quiet.',
        },
        {
          title: 'Widget and quick note',
          body: 'Your day on the home screen, plus a quick-settings button to jot down an idea in two seconds. Remindo also runs on Apple Watch and Wear OS.',
        },
      ],
    },
    {
      id: 'gallery-device',
      title: 'What it looks like',
    },
    {
      id: 'privacy',
      kicker: 'Privacy',
      title: 'Your notes never leave your phone',
      body: 'Remindo has no account, no cloud and no advertising. Your notes live in a local database and are sent to no server. The app collects no usage statistics or crash reports, and the Remindo Plus purchase goes directly through the App Store or Google Play, with no middleman. Its only network connection downloads its fonts.',
    },
    {
      id: 'faq',
      kicker: 'FAQ',
      title: 'Remindo, in practice',
    },
  ],

  faq: [
    {
      question: 'What is Remindo?',
      answer:
        'Remindo is a memo app for iPhone and Android, published by AppCraft31, an independent studio based in Toulouse, France. It combines four kinds of memo: formatted notes, reminders set for a date and time, routines that come back on their own to be ticked off each day, and numeric goals whose progress you track through the day. Cortex, a small mascot shaped like a pink brain, sends quiet nudges at the times you choose and goes silent once everything is done. Remindo is for people whose heads are full and who want to jot everything down with no setup. There is no account, no cloud and no advertising, and notes stay in a local database. The app offers a home-screen widget, runs on Apple Watch and Wear OS, and speaks fifteen languages. It is free for up to fifteen active memos; the one-time Remindo Plus purchase lifts the limits.',
    },
    {
      question: 'Is Remindo free?',
      answer:
        'Yes. Remindo is free to download and ad-free, for up to fifteen active memos. Beyond that, the one-time Remindo Plus purchase, made directly with the App Store or Google Play, unlocks everything for good: it is not a subscription.',
    },
    {
      question: 'Do I need an account to use Remindo?',
      answer:
        'No, Remindo needs no account and no setup: open the app and write. Nothing is sent to a cloud.',
    },
    {
      question: 'Does Remindo work offline?',
      answer:
        'Yes. Remindo works with no network, and its reminders are notifications scheduled on the phone itself. The app’s only connection is used to download its fonts.',
    },
    {
      question: 'Where are my Remindo notes stored?',
      answer:
        'Your Remindo notes live in a local database on your phone and are sent to no server. The app sends no usage statistics and no crash reports.',
    },
    {
      question: 'Does Remindo work on a smartwatch?',
      answer:
        'Yes. Remindo runs on Apple Watch, paired with an iPhone, and on Wear OS watches, paired with an Android phone.',
    },
  ],

  cta: {
    title: 'Available now',
    body: 'Remindo is on the App Store and Google Play, in fifteen languages.',
  },

  meta: {
    title: 'Remindo — your gentle second brain',
    description:
      'Notes, dated reminders, routines and tracked goals in one app, with no account and no cloud. Your notes stay on the phone and the app works with no network.',
  },

  chips: [],
};

export const pageCopy: Partial<Record<Lang, AppCopy>> = { fr, en };
