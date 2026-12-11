import type { AppCopy, Lang } from '@/lib/types';

/**
 * Textes repris de l'ancienne page `apps/ecopompe.html`.
 * L'audit du projet `~/StudioProjects/Multistore/Ecopompe` ne trouve aucune
 * régie publicitaire ni outil de mesure : l'argument « aucune publicité, aucun
 * tracker » est exact. Relu le 29 novembre 2026 sur la 2.4.0 (iOS et
 * Android) : historique 7 jours (90 en Pro), alertes de prix cible, budget
 * carburant, Android Auto (`EcoPompeCarAppService`) ; CarPlay est désactivé,
 * donc non annoncé.
 */
const fr: AppCopy = {
  tagline: 'Prix carburants · France entière · iOS et Android',

  headline: {
    lead: 'Le plein le moins cher,',
    highlight: 'sur votre route.',
  },

  intro:
    'EcoPompe compare en temps réel les prix des quelque 10 000 stations-service de France, à partir des données officielles. Vous roulez, l’app cherche.',

  stats: [
    { value: '~10 000', label: 'stations couvertes' },
    { value: '6', label: 'carburants suivis' },
    { value: '0', label: 'publicité' },
    { value: '0', label: 'traceur' },
  ],

  sections: [
    {
      id: 'features',
      kicker: 'Fonctionnalités',
      title: 'Trouver, comparer, y aller',
      items: [
        {
          title: 'Prix en temps réel',
          body: 'Les tarifs viennent des données officielles publiées par les stations elles-mêmes, avec l’heure de dernière mise à jour affichée.',
        },
        {
          title: 'La moins chère à proximité',
          body: 'Le meilleur prix autour de vous, distance comprise : une station à trois kilomètres de moins peut valoir mieux qu’un centime gagné.',
        },
        {
          title: 'Stations favorites',
          body: 'Épinglez celles de votre trajet quotidien et suivez leurs variations.',
        },
        {
          title: 'Historique des prix',
          body: 'La courbe des sept derniers jours — quatre-vingt-dix avec EcoPompe Pro — pour savoir si le moment est bon.',
        },
        {
          title: 'Widget d’écran d’accueil',
          body: 'Le prix de votre station favorite, sans même ouvrir l’application.',
        },
        {
          title: 'Recherche intelligente',
          body: 'Par ville, par carburant, par enseigne — ou simplement autour de vous.',
        },
        {
          title: 'Alertes et budget',
          body: 'Une notification quand une favorite baisse ou passe sous votre prix cible, et le suivi de ce que vous coûtent vos pleins.',
        },
        {
          title: 'Android Auto',
          body: 'Vos favorites et, avec EcoPompe Pro, la station la moins chère autour de vous, sur l’écran de la voiture.',
        },
      ],
    },
    {
      id: 'gallery-device',
      title: 'Aperçu',
    },
    {
      id: 'privacy',
      kicker: 'Vie privée',
      title: 'Aucune publicité, aucun tracker',
      body: 'Aucune régie publicitaire n’est intégrée à l’application, et votre position sert à chercher les stations autour de vous, sur l’appareil. Seul le mode « Sur mon trajet » transmet votre destination et votre point de départ à Mapbox pour calculer l’itinéraire, sans identifiant. Vos favoris, vos alertes et vos pleins restent sur l’appareil.',
    },
    {
      id: 'faq',
      kicker: 'Questions fréquentes',
      title: 'EcoPompe, en pratique',
    },
  ],

  faq: [
    {
      question: 'Qu’est-ce qu’EcoPompe ?',
      answer:
        'EcoPompe est une application gratuite pour iPhone et Android qui compare les prix des carburants dans les quelque 10 000 stations-service de France. Les tarifs proviennent des données ouvertes officielles du site gouvernemental prix-carburants, déclarés par les stations elles-mêmes, et l’heure de dernière mise à jour s’affiche pour chaque station. L’app indique la station la moins chère autour de vous en tenant compte de la distance, suit six carburants (Gazole, SP95, SP98, E10, E85 et GPLc), garde vos stations favorites et trace l’historique de leurs prix. Elle prévient quand une favorite passe sous votre prix cible, suit votre budget carburant et fonctionne avec Android Auto. Elle s’adresse aux automobilistes qui font le plein régulièrement et veulent payer moins sans y passer de temps. EcoPompe ne contient aucune publicité ni traceur et ne demande aucun compte ; un achat unique facultatif, EcoPompe Pro, ajoute notamment le mode « Sur mon trajet » et l’historique sur 90 jours. Elle est éditée par AppCraft31, studio indépendant de Toulouse.',
    },
    {
      question: 'D’où viennent les prix des carburants d’EcoPompe ?',
      answer:
        'EcoPompe utilise les données ouvertes officielles du site gouvernemental prix-carburants (flux instantané de donnees.roulez-eco.fr), où les stations-service déclarent elles-mêmes leurs tarifs. L’app recharge ces prix dès que les siens datent de plus de 30 minutes, et affiche l’heure de dernière mise à jour de chaque station.',
    },
    {
      question: 'EcoPompe est-elle gratuite ? Y a-t-il de la publicité ?',
      answer:
        'EcoPompe est gratuite sur iPhone et sur Android, sans aucune publicité. Un achat unique facultatif, EcoPompe Pro, débloque le mode « Sur mon trajet », l’historique sur 90 jours, les alertes de prix illimitées, le budget illimité et son export CSV, le widget « Moins cher autour de moi » et l’écran « Moins cher » dans la voiture.',
    },
    {
      question: 'Quels carburants EcoPompe compare-t-elle ?',
      answer:
        'EcoPompe suit six carburants : Gazole, SP95, SP98, E10 (SP95-E10), E85 (superéthanol) et GPLc. Vous choisissez votre carburant préféré au premier lancement, et vous pouvez en changer à tout moment.',
    },
    {
      question: 'EcoPompe fonctionne-t-elle avec Android Auto ou CarPlay ?',
      answer:
        'EcoPompe fonctionne avec Android Auto : vos stations favorites s’affichent sur l’écran de la voiture et, avec EcoPompe Pro, la station la moins chère autour de vous. CarPlay n’est pas disponible pour l’instant sur iPhone.',
    },
    {
      question: 'EcoPompe collecte-t-elle mes données de localisation ?',
      answer:
        'Non : EcoPompe utilise votre position sur l’appareil pour trouver les stations autour de vous, sans l’envoyer à un serveur, et ne la demande jamais en arrière-plan. Seul le mode « Sur mon trajet » transmet votre destination et votre point de départ à Mapbox pour calculer l’itinéraire, sans identifiant.',
    },
    {
      question: 'Faut-il créer un compte pour utiliser EcoPompe ?',
      answer:
        'Non, EcoPompe ne demande aucun compte. Vos favoris, vos alertes et vos pleins sont enregistrés sur votre téléphone.',
    },
  ],

  cta: {
    title: 'Faites le plein moins cher',
    body: 'EcoPompe est disponible gratuitement sur l’App Store et sur Google Play. EcoPompe Pro, en achat unique, débloque le reste.',
  },

  meta: {
    title: 'EcoPompe — prix des carburants en temps réel',
    description:
      'Comparez les prix des ~10 000 stations-service de France à partir des données officielles : la moins chère près de vous, vos favorites, l’historique des prix. Sans publicité ni traceur.',
  },

  chips: [],
};

const en: AppCopy = {
  tagline: 'Fuel prices · all of France · iOS and Android',

  headline: {
    lead: 'The cheapest tank,',
    highlight: 'on your route.',
  },

  intro:
    'EcoPompe compares the live prices of France’s ~10,000 petrol stations, from official open data, and shows you the cheapest one nearby.',

  stats: [
    { value: '~10,000', label: 'stations covered' },
    { value: '6', label: 'fuels tracked' },
    { value: '0', label: 'ads' },
    { value: '0', label: 'trackers' },
  ],

  sections: [
    {
      id: 'features',
      kicker: 'Features',
      title: 'Find it, compare it, go',
      items: [
        {
          title: 'Live prices',
          body: 'Prices come from the official data published by the stations themselves, with the last update time shown.',
        },
        {
          title: 'The cheapest nearby',
          body: 'The best price around you, distance included: a station three kilometres closer can beat a penny saved.',
        },
        {
          title: 'Favourite stations',
          body: 'Pin the ones on your daily route and follow their changes.',
        },
        {
          title: 'Price history',
          body: 'A chart of the last seven days (ninety with EcoPompe Pro) shows whether now is a good time to fill up.',
        },
        {
          title: 'Home screen widget',
          body: 'Your favourite station’s price, without even opening the app.',
        },
        {
          title: 'Smart search',
          body: 'Search by town, fuel or brand, or just look around you.',
        },
        {
          title: 'Alerts and budget',
          body: 'A notification when a favourite drops or goes below your target price, and a record of what your fill-ups cost you.',
        },
        {
          title: 'Android Auto',
          body: 'Your favourites and, with EcoPompe Pro, the cheapest station around you, on the car’s screen.',
        },
      ],
    },
    {
      id: 'gallery-device',
      title: 'A look inside',
    },
    {
      id: 'privacy',
      kicker: 'Privacy',
      title: 'No ads, no trackers',
      body: 'No ad network is built into the app, and your location is used on the device to look for stations around you. Only the “On my route” mode sends your destination and starting point to Mapbox to calculate the route, without any identifier. Your favourites, alerts and fill-ups stay on the device.',
    },
    {
      id: 'faq',
      kicker: 'FAQ',
      title: 'EcoPompe, in practice',
    },
  ],

  faq: [
    {
      question: 'What is EcoPompe?',
      answer:
        'EcoPompe is a free app for iPhone and Android that compares fuel prices across the roughly 10,000 petrol stations in France. Prices come from the official open data of the French government’s prix-carburants service, declared by the stations themselves, and each station shows when its prices were last updated. The app shows the cheapest station around you, taking distance into account, tracks six fuels (Diesel, SP95, SP98, E10, E85 and LPG), keeps your favourite stations and charts their price history. It alerts you when a favourite drops below your target price, tracks your fuel budget and works with Android Auto. It is made for drivers who fill up regularly and want to pay less without spending time on it. EcoPompe has no ads or trackers and needs no account; an optional one-time purchase, EcoPompe Pro, adds features such as the “On my route” mode and 90-day price history. The app is in French and is published by AppCraft31, an independent studio based in Toulouse, France.',
    },
    {
      question: 'Where do EcoPompe’s fuel prices come from?',
      answer:
        'EcoPompe uses the official open data of the French government’s prix-carburants service (the live feed at donnees.roulez-eco.fr), where petrol stations declare their own prices. The app reloads these prices as soon as its copy is more than 30 minutes old, and shows each station’s last update time.',
    },
    {
      question: 'Is EcoPompe free? Does it show ads?',
      answer:
        'EcoPompe is free on iPhone and Android, with no ads at all. An optional one-time purchase, EcoPompe Pro, unlocks the “On my route” mode, 90-day price history, unlimited price alerts, the unlimited budget tracker and its CSV export, the “Cheapest around me” widget and the “Cheapest” screen in the car.',
    },
    {
      question: 'Which fuels does EcoPompe compare?',
      answer:
        'EcoPompe tracks six fuels: diesel (Gazole), SP95, SP98, E10, E85 (bioethanol) and LPG (GPLc). You pick your preferred fuel at first launch and can change it at any time.',
    },
    {
      question: 'Does EcoPompe work with Android Auto or CarPlay?',
      answer:
        'EcoPompe works with Android Auto: your favourite stations appear on the car’s screen and, with EcoPompe Pro, the cheapest station around you. CarPlay is not available on iPhone for now.',
    },
    {
      question: 'Does EcoPompe collect my location data?',
      answer:
        'No: EcoPompe uses your location on the device to find stations around you, without sending it to any server, and never asks for it in the background. Only the “On my route” mode sends your destination and starting point to Mapbox to calculate the route, without any identifier.',
    },
    {
      question: 'Do I need an account to use EcoPompe?',
      answer:
        'No, EcoPompe requires no account. Your favourites, alerts and fill-ups are stored on your phone.',
    },
  ],

  cta: {
    title: 'Fill up for less',
    body: 'EcoPompe is available free on the App Store and on Google Play. EcoPompe Pro, a one-time purchase, unlocks the rest.',
  },

  meta: {
    title: 'EcoPompe — live fuel prices across France',
    description:
      'Compare the prices of France’s ~10,000 petrol stations from official data: find the cheapest one near you, follow your favourites and check price history. No ads or trackers.',
  },

  chips: [],
};

export const pageCopy: Partial<Record<Lang, AppCopy>> = { fr, en };
