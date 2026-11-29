import type { AppCopy, Lang } from '@/lib/types';

/**
 * Textes repris de l'ancienne page `apps/keeply.html`, qui était déjà bilingue.
 *
 * Relus le 29 novembre 2026 pour la 4.1 publiée
 * (`~/StudioProjects/AppStore/Keeply/ios`) : transfert WiFi vers l'ordinateur,
 * archive ZIP et albums (`Export/`, `Core/WiFi/`), 30 premières photos
 * transférées gratuitement (`TransferQuotaService.freeLimit`), Keeply Premium
 * en achat unique à vie (`StoreService.lifetimeID`), photos similaires à partir
 * d'iOS 17 (`ImageAnalysis`), Firebase Analytics après accord ATT
 * (`TrackingConsentService`). « 100 % sur l'appareil » a été nuancé : les
 * photos gardées peuvent partir vers l'ordinateur de l'utilisateur.
 */
const fr: AppCopy = {
  tagline: 'Tri photo · iPhone, iOS 16+',

  headline: {
    lead: 'Votre photothèque,',
    highlight: 'enfin respirable.',
  },

  intro:
    'Balayez, gardez, libérez. Keeply transforme des milliers de photos en missions courtes et rassurantes — doublons, similaires, captures d’écran, vidéos lourdes — avec l’espace récupérable visible avant chaque décision. Ce que vous gardez est rangé en dossiers, puis part vers votre ordinateur par WiFi, sans câble ni compte.',

  stats: [
    { value: '30', label: 'photos transférées gratuitement' },
    { value: '5', label: 'types de missions' },
    { value: '30 j', label: 'de corbeille' },
    { value: 'iOS 16+', label: 'iPhone' },
  ],

  sections: [
    {
      id: 'how-it-plays',
      kicker: 'Pourquoi ça marche',
      title: 'Des missions, pas une montagne',
      body: 'Personne ne trie huit mille photos d’un coup. Keeply découpe le problème en séances courtes, chacune avec un gain annoncé à l’avance.',
      items: [
        {
          title: '01 · Balayer pour garder ou supprimer',
          body: 'Une photo à la fois, plein écran si vous voulez, zoom pour vérifier. Un geste, une décision — et « Annuler » si vous changez d’avis.',
        },
        {
          title: '02 · Missions intelligentes',
          body: 'Doublons exacts, photos similaires (on garde la plus nette, à partir d’iOS 17), captures d’écran, rafales, vidéos lourdes. L’espace récupérable est affiché avant de commencer.',
        },
        {
          title: '03 · Corbeille de sécurité',
          body: 'Rien ne part définitivement sur un geste. Les photos écartées attendent dans une corbeille, le temps que vous confirmiez.',
        },
        {
          title: 'Transfert vers l’ordinateur',
          body: 'Vos dossiers partent vers le navigateur de votre Mac ou PC par WiFi, en fichiers d’origine, ou en archive ZIP, ou en albums dans Photos. Les 30 premières photos sont gratuites ; Keeply Premium, un achat unique à vie, rend les transferts illimités.',
        },
      ],
    },
    {
      id: 'gallery-device',
      title: 'En main',
    },
    {
      id: 'privacy',
      kicker: 'Vie privée',
      title: 'Vos photos ne passent par aucun serveur',
      body: 'Keeply analyse votre photothèque entièrement sur l’iPhone, sans connexion. Vos photos ne quittent l’appareil que vers votre propre ordinateur, sur votre réseau local, quand vous lancez un transfert. Aucune régie publicitaire n’est intégrée ; des statistiques d’usage (Firebase Analytics) ne sont envoyées que si vous acceptez la demande de suivi d’Apple.',
    },
  ],

  cta: {
    title: 'Reprenez de la place',
    body: 'Keeply est disponible sur l’App Store, pour iPhone sous iOS 16 ou plus récent.',
  },

  meta: {
    title: 'Keeply — le tri photo sans stress sur iPhone',
    description:
      'Des milliers de photos transformées en missions courtes : doublons, similaires, captures d’écran, vidéos lourdes. Espace récupérable annoncé, corbeille de sécurité, transfert WiFi vers l’ordinateur.',
  },

  chips: [],
};

const en: AppCopy = {
  tagline: 'Photo cleanup · iPhone, iOS 16+',

  headline: {
    lead: 'Your photo library,',
    highlight: 'finally breathing.',
  },

  intro:
    'Swipe, keep, free up space. Keeply turns thousands of photos into short, reassuring missions — duplicates, similar shots, screenshots, heavy videos — with the reclaimable space visible before every decision. What you keep is sorted into folders, then sent to your computer over WiFi, with no cable and no account.',

  stats: [
    { value: '30', label: 'photos transferred free' },
    { value: '5', label: 'mission types' },
    { value: '30 d', label: 'safety trash' },
    { value: 'iOS 16+', label: 'iPhone' },
  ],

  sections: [
    {
      id: 'how-it-plays',
      kicker: 'Why it works',
      title: 'Missions, not a mountain',
      body: 'Nobody sorts eight thousand photos in one sitting. Keeply cuts the problem into short sessions, each with its payoff announced up front.',
      items: [
        {
          title: '01 · Keep / delete swipes',
          body: 'One photo at a time, fullscreen if you like, pinch to zoom before deciding. One gesture, one decision — and “Undo” if you change your mind.',
        },
        {
          title: '02 · Smart missions',
          body: 'Exact duplicates, similar shots (we keep the sharpest, from iOS 17), screenshots, bursts, heavy videos. The reclaimable space is shown before you start.',
        },
        {
          title: '03 · Safety trash',
          body: 'Nothing is gone for good on a single gesture. Discarded photos wait in a trash bin until you confirm.',
        },
        {
          title: 'Transfer to your computer',
          body: 'Your folders go to your Mac or PC’s browser over WiFi as original files, or as a ZIP archive, or as albums in Photos. The first 30 photos are free; Keeply Premium, a one-time lifetime purchase, makes transfers unlimited.',
        },
      ],
    },
    {
      id: 'gallery-device',
      title: 'In your hand',
    },
    {
      id: 'privacy',
      kicker: 'Privacy',
      title: 'Your photos go through no server',
      body: 'Keeply analyses your library entirely on the iPhone, with no connection. Your photos only leave the device for your own computer, on your local network, when you start a transfer. No ad network is included; usage statistics (Firebase Analytics) are only sent if you accept Apple’s tracking request.',
    },
  ],

  cta: {
    title: 'Get your space back',
    body: 'Keeply is available on the App Store, for iPhone running iOS 16 or later.',
  },

  meta: {
    title: 'Keeply — photo cleanup without the stress on iPhone',
    description:
      'Thousands of photos turned into short missions: duplicates, similar shots, screenshots, heavy videos. Reclaimable space announced, safety trash, WiFi transfer to your computer.',
  },

  chips: [],
};

export const pageCopy: Partial<Record<Lang, AppCopy>> = { fr, en };
