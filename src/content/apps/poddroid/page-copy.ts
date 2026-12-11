import type { AppCopy, Lang } from '@/lib/types';

/**
 * Textes repris de l'ancienne page `apps/poddroid.html`.
 * L'ancienne page promettait « sans publicité ni pistage » : faux. Le projet
 * `~/StudioProjects/poddroid` affiche une bannière AdMob
 * (`ui/components/BannerAd.kt`). Restent exacts : aucun compte, aucun achat
 * intégré, aucune mesure d'audience.
 *
 * Revus le 29 novembre 2026 pour la 1.8.0 (`~/StudioProjects/PlayStore/poddroid`,
 * tag `v1.8.0`) : Chromecast (`playback/CastSupport.kt`), widget « Ma journée »
 * (Jetpack Glance), écran de consentement UMP et sauvegarde Android.
 */
const fr: AppCopy = {
  tagline: 'Lecteur de podcasts · Android',

  headline: {
    lead: 'L’appli de podcast que vous allez',
    highlight: 'vraiment écouter.',
  },

  intro:
    'Recherchez, abonnez-vous et écoutez. PodDroid assemble votre journée d’écoute, vous suit au volant et respecte votre vie privée.',

  stats: [
    { value: '0', label: 'compte' },
    { value: '3', label: 'durées « Ma journée »' },
  ],

  sections: [
    {
      id: 'features',
      kicker: 'Fonctionnalités',
      title: 'Tout pour écouter mieux',
      body: 'Pensée pour les auditeurs réguliers comme pour les curieux, sans surcharge ni distraction.',
      items: [
        {
          title: 'Ma journée',
          body: 'Assemblez une file d’écoute taillée au temps dont vous disposez : 15 min, 30 min ou 1 h.',
        },
        {
          title: 'Flux immersif',
          body: 'Un fil vertical d’épisodes à découvrir d’un simple balayage vers le haut.',
        },
        {
          title: 'File d’attente',
          body: 'Enchaînez les épisodes sans effort : « Lire ensuite », réorganisation, lecture continue.',
        },
        {
          title: 'Minuteur de sommeil',
          body: 'Programmez l’arrêt automatique : 15, 30, 45 min, 1 h ou en fin d’épisode.',
        },
        {
          title: 'Sauter les silences',
          body: 'Gagnez du temps en supprimant les blancs, sans dénaturer la voix.',
        },
        {
          title: 'Écoute hors-ligne',
          body: 'Téléchargez vos épisodes et écoutez partout, même sans connexion.',
        },
        {
          title: 'Android Auto',
          body: 'Retrouvez vos podcasts et votre file « Ma journée » directement au volant.',
        },
        {
          title: 'Chromecast',
          body: 'Envoyez l’épisode en cours sur votre téléviseur ou votre enceinte compatible Chromecast, et pilotez-le depuis le lecteur.',
        },
        {
          title: 'Widget « Ma journée »',
          body: 'Lancez ou reprenez votre file du jour depuis l’écran d’accueil de votre téléphone.',
        },
        {
          title: 'Material You',
          body: 'Une interface moderne qui s’adapte aux couleurs et au thème de votre appareil.',
        },
      ],
    },
    {
      id: 'privacy',
      kicker: 'Vie privée',
      title: 'Votre vie privée d’abord',
      body: 'Pas de compte à créer, pas de mesure d’audience. Vos abonnements et votre progression restent sur votre appareil (et dans la sauvegarde Google du téléphone, si vous l’avez activée). L’application est financée par une bannière publicitaire Google AdMob, et l’écran de consentement se rouvre depuis les Réglages ; le détail figure dans la politique de confidentialité.',
    },
    {
      id: 'faq',
      kicker: 'Questions fréquentes',
      title: 'PodDroid, en pratique',
    },
  ],

  faq: [
    {
      question: 'Qu’est-ce que PodDroid ?',
      answer:
        'PodDroid est un lecteur de podcasts pour Android, édité par AppCraft31, studio indépendant de Toulouse. On y cherche une émission dans l’annuaire de podcasts d’Apple, on s’abonne, puis on écoute en streaming ou après téléchargement, sans connexion. Sa fonction phare, « Ma journée », assemble une file d’écoute taillée au temps disponible : 15 minutes, 30 minutes ou une heure. Un flux vertical d’épisodes permet de découvrir de nouvelles émissions d’un balayage, et le lecteur propose un minuteur de sommeil, la suppression des silences et une vitesse de lecture propre à chaque podcast. PodDroid fonctionne avec Android Auto et Chromecast, offre un widget d’écran d’accueil et importe ou exporte ses abonnements au format OPML. Il s’adresse aux auditeurs qui veulent une appli simple et sans compte : abonnements et positions d’écoute restent sur le téléphone. L’application est gratuite, sans achat intégré, et financée par une bannière publicitaire Google AdMob.',
    },
    {
      question: 'PodDroid est-il gratuit ?',
      answer:
        'Oui. PodDroid est gratuit sur Google Play et ne propose aucun achat intégré : il est financé par une bannière publicitaire Google AdMob. Vos choix de consentement pour la publicité se modifient depuis les Réglages de l’app.',
    },
    {
      question: 'Faut-il créer un compte pour utiliser PodDroid ?',
      answer:
        'Non, PodDroid ne demande ni inscription ni compte. Vos abonnements, votre file d’attente et vos positions d’écoute sont enregistrés sur le téléphone, et l’app n’embarque aucun outil de mesure d’audience.',
    },
    {
      question: 'Peut-on écouter des podcasts hors ligne avec PodDroid ?',
      answer:
        'Oui. PodDroid télécharge les épisodes pour les écouter sans connexion, et peut récupérer automatiquement les nouveaux épisodes des émissions de votre choix.',
    },
    {
      question: 'PodDroid existe-t-il sur iPhone ?',
      answer:
        'Non, PodDroid est une application Android uniquement, disponible sur Google Play pour les appareils sous Android 8.0 ou plus récent. Il fonctionne aussi avec Android Auto et avec les téléviseurs et enceintes compatibles Chromecast.',
    },
    {
      question: 'Peut-on transférer ses abonnements d’une autre application vers PodDroid ?',
      answer:
        'Oui. PodDroid importe le fichier OPML exporté par une autre application de podcasts, et exporte vos abonnements au même format, avec vos réglages et vos positions d’écoute.',
    },
  ],

  cta: {
    title: 'Reprenez votre écoute en main',
    body: 'PodDroid est disponible sur Google Play.',
  },

  meta: {
    title: 'PodDroid — vos podcasts, sans distraction',
    description:
      'Un lecteur de podcasts Android sans compte : file « Ma journée », flux immersif, minuteur de sommeil, écoute hors-ligne, Android Auto et Chromecast.',
  },

  chips: [],
};

const en: AppCopy = {
  tagline: 'Podcast player · Android',

  headline: {
    lead: 'The podcast app you will',
    highlight: 'actually listen to.',
  },

  intro:
    'Find a show, subscribe and press play. PodDroid builds a queue that fits the time you have, works with Android Auto in the car and asks for no account.',

  stats: [
    { value: '0', label: 'accounts' },
    { value: '3', label: '“My day” lengths' },
  ],

  sections: [
    {
      id: 'features',
      kicker: 'Features',
      title: 'Everything for better listening',
      body: 'For regular listeners and people just trying podcasts out, with an uncluttered interface.',
      items: [
        {
          title: 'My day',
          body: 'Build a queue cut to the time you actually have: 15 min, 30 min or 1 h.',
        },
        {
          title: 'Immersive feed',
          body: 'A vertical stream of episodes: swipe up to discover the next one.',
        },
        {
          title: 'Queue',
          body: 'Add an episode with “Play next”, reorder the queue and let playback run on from one episode to the next.',
        },
        {
          title: 'Sleep timer',
          body: 'Stop playback automatically after 15, 30 or 45 min, after 1 h, or at the end of the episode.',
        },
        {
          title: 'Skip silences',
          body: 'Cuts the silent gaps to save time, without distorting the voice.',
        },
        {
          title: 'Offline listening',
          body: 'Download your episodes and listen anywhere, even with no connection.',
        },
        {
          title: 'Android Auto',
          body: 'Find your podcasts and your “My day” queue right on the dashboard.',
        },
        {
          title: 'Chromecast',
          body: 'Send the current episode to your Chromecast-enabled TV or speaker, and control it from the player.',
        },
        {
          title: '“My day” widget',
          body: 'Start or resume your daily queue from your phone’s home screen.',
        },
        {
          title: 'Material You',
          body: 'The interface takes on your device’s colours and theme.',
        },
      ],
    },
    {
      id: 'privacy',
      kicker: 'Privacy',
      title: 'Your privacy first',
      body: 'You don’t create an account, and the app has no analytics. Your subscriptions and progress stay on your device (and in your phone’s Google backup, if you turned it on). The app is funded by a Google AdMob advertising banner, and you can reopen the consent form from Settings; the details are in the privacy policy.',
    },
    {
      id: 'faq',
      kicker: 'FAQ',
      title: 'PodDroid, in practice',
    },
  ],

  faq: [
    {
      question: 'What is PodDroid?',
      answer:
        'PodDroid is a podcast player for Android, published by AppCraft31, an independent studio based in Toulouse, France. You search for a show in Apple’s podcast directory, subscribe, then stream episodes or download them to listen offline. Its main feature, “My day”, builds a listening queue cut to the time you have: 15 minutes, 30 minutes or one hour. A vertical feed of episodes lets you discover new shows with a swipe, and the player offers a sleep timer, silence skipping and a playback speed set per podcast. PodDroid works with Android Auto and Chromecast, has a home-screen widget, and imports or exports your subscriptions as OPML. It is aimed at listeners who want a simple app with no account: subscriptions and playback positions stay on the phone. The app is free, has no in-app purchases, and is funded by a Google AdMob advertising banner.',
    },
    {
      question: 'Is PodDroid free?',
      answer:
        'Yes. PodDroid is free on Google Play and has no in-app purchases: it is funded by a Google AdMob advertising banner. You can change your ad consent choices from the app’s Settings.',
    },
    {
      question: 'Do I need an account to use PodDroid?',
      answer:
        'No, PodDroid asks for no sign-up and no account. Your subscriptions, queue and playback positions are stored on the phone, and the app includes no analytics tool.',
    },
    {
      question: 'Can I listen to podcasts offline with PodDroid?',
      answer:
        'Yes. PodDroid downloads episodes so you can listen with no connection, and can automatically fetch new episodes of the shows you choose.',
    },
    {
      question: 'Is PodDroid available on iPhone?',
      answer:
        'No, PodDroid is an Android-only app, available on Google Play for devices running Android 8.0 or later. It also works with Android Auto and with Chromecast-enabled TVs and speakers.',
    },
    {
      question: 'Can I move my subscriptions from another app to PodDroid?',
      answer:
        'Yes. PodDroid imports the OPML file exported by another podcast app, and exports your subscriptions in the same format, along with your settings and playback positions.',
    },
  ],

  cta: {
    title: 'Take your listening back',
    body: 'PodDroid is available on Google Play.',
  },

  meta: {
    title: 'PodDroid — your podcasts, without the distraction',
    description:
      'An Android podcast player with no account: a “My day” queue, an immersive feed, a sleep timer, offline listening, Android Auto and Chromecast.',
  },

  chips: [],
};

export const pageCopy: Partial<Record<Lang, AppCopy>> = { fr, en };
