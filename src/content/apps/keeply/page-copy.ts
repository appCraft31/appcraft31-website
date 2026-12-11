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
 *
 * FAQ ajoutée le 3 décembre 2026. Missions Premium : `.duplicates`,
 * `.similars`, `.heavyVideos` (`Domain/Models/SmartBatch.swift`,
 * `requiresPremium`) — l'ancienne page ne disait pas qu'elles étaient payantes.
 * Corbeille : Keeply garde les photos jusqu'à ce qu'on la vide, puis iOS
 * 30 jours dans « Supprimés récemment » (`trash.explanation`,
 * `Resources/fr.lproj/Localizable.strings`). iPhone seul
 * (`TARGETED_DEVICE_FAMILY: "1"`, `project.yml`), iOS 16.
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
          body: 'Vos dossiers partent vers le navigateur de votre Mac ou PC par WiFi, en fichiers d’origine, ou en archive ZIP, ou en albums dans Photos. Les 30 premières photos sont gratuites ; Keeply Premium, un achat unique à vie, rend les transferts illimités et débloque les missions Doublons, Photos similaires et Vidéos lourdes.',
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
    {
      id: 'faq',
      kicker: 'Questions fréquentes',
      title: 'Keeply, en pratique',
    },
  ],

  faq: [
    {
      question: 'Qu’est-ce que Keeply ?',
      answer:
        'Keeply est une app de tri photo pour iPhone, éditée par AppCraft31, studio indépendant de Toulouse. Elle découpe une photothèque de plusieurs milliers d’images en missions courtes : on balaie à droite pour garder, à gauche pour supprimer, mois par mois, et l’on peut annuler ses dernières décisions. Des suggestions ciblent les captures d’écran, les rafales, les doublons exacts, les photos similaires (à partir d’iOS 17) et les vidéos lourdes, avec l’espace récupérable affiché avant toute suppression. Rien n’est effacé sans validation : les photos écartées attendent dans une corbeille. Ce que vous gardez est rangé en dossiers, puis transféré par WiFi vers le navigateur d’un Mac ou d’un PC, ou exporté en archive ZIP ou en albums Photos, sans câble ni compte. L’analyse se fait sur l’iPhone et aucune photo ne passe par un serveur. Keeply est gratuite au téléchargement et sans publicité ; l’achat unique Keeply Premium débloque à vie les transferts illimités et les suggestions avancées.',
    },
    {
      question: 'Keeply est-elle gratuite ?',
      answer:
        'Oui, Keeply est gratuite au téléchargement et sans publicité. La version gratuite comprend le tri par balayage et par mois, les suggestions Captures d’écran et Rafales, les dossiers, la corbeille et le transfert de vos 30 premières photos ; Keeply Premium, un achat unique à vie sans abonnement, débloque les transferts illimités et les suggestions Doublons, Photos similaires et Vidéos lourdes.',
    },
    {
      question: 'Keeply envoie-t-elle mes photos sur un serveur ?',
      answer:
        'Non. Keeply analyse votre photothèque sur l’iPhone, et vos photos n’en sortent que vers votre propre ordinateur, sur votre réseau local, quand vous lancez un transfert. Des statistiques d’usage (Firebase Analytics) ne partent que si vous acceptez la demande de suivi d’Apple.',
    },
    {
      question: 'Comment transférer mes photos de Keeply vers un ordinateur ?',
      answer:
        'Keeply affiche une adresse courte et un code à 6 chiffres, ou un QR code : ouvrez l’adresse dans le navigateur d’un Mac ou d’un PC connecté au même réseau WiFi, sans rien installer. Vous téléchargez un dossier ou tout d’un coup en ZIP, en fichiers d’origine ; gardez Keeply ouverte pendant le transfert.',
    },
    {
      question: 'Les photos supprimées dans Keeply sont-elles effacées tout de suite ?',
      answer:
        'Non. Keeply place d’abord les photos écartées dans sa corbeille. Quand vous la videz, elles passent dans l’album « Supprimés récemment » de Photos, où iOS les garde 30 jours avant de libérer l’espace, à moins que vous ne vidiez cet album.',
    },
    {
      question: 'Sur quels appareils fonctionne Keeply ?',
      answer:
        'Keeply est disponible sur iPhone, sous iOS 16 ou plus récent, sur l’App Store. La détection des photos similaires demande iOS 17 ou plus récent.',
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
    'Keeply turns thousands of photos into short, reassuring missions (duplicates, similar shots, screenshots, heavy videos) that you clear by swiping, and shows how much space you will free before every decision. What you keep is sorted into folders, then sent to your computer over WiFi, with no cable and no account.',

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
      title: 'One short mission at a time',
      body: 'Nobody sorts eight thousand photos in one sitting. Keeply cuts the problem into short sessions, each telling you up front how much space it will free.',
      items: [
        {
          title: '01 · Keep / delete swipes',
          body: 'One photo at a time, fullscreen if you like, pinch to zoom before deciding. Each swipe is one decision, and “Undo” brings the photo back if you change your mind.',
        },
        {
          title: '02 · Smart missions',
          body: 'Exact duplicates, similar shots (Keeply keeps the sharpest; iOS 17 or later), screenshots, bursts, heavy videos. The reclaimable space is shown before you start.',
        },
        {
          title: '03 · Safety trash',
          body: 'A single swipe never deletes anything for good: discarded photos wait in a trash bin until you confirm.',
        },
        {
          title: 'Transfer to your computer',
          body: 'Your folders go to your Mac or PC’s browser over WiFi as original files, or as a ZIP archive, or as albums in Photos. The first 30 photos are free; Keeply Premium, a one-time lifetime purchase, makes transfers unlimited and unlocks the Duplicates, Similar photos and Heavy videos missions.',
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
    {
      id: 'faq',
      kicker: 'FAQ',
      title: 'Keeply, in practice',
    },
  ],

  faq: [
    {
      question: 'What is Keeply?',
      answer:
        'Keeply is a photo cleanup app for iPhone, published by AppCraft31, an independent studio based in Toulouse, France. It breaks a library of several thousand pictures into short missions: swipe right to keep, left to delete, month by month, with your last decisions always undoable. Suggestions target screenshots, bursts, exact duplicates, similar photos (from iOS 17) and heavy videos, with the reclaimable space shown before anything is deleted. Nothing is erased without your confirmation: discarded photos wait in a trash bin. What you keep is sorted into folders, then sent over WiFi to the browser of a Mac or PC, or exported as a ZIP archive or as albums in Photos, with no cable and no account. The analysis runs on the iPhone and no photo goes through a server. Keeply is free to download and has no ads; the one-time Keeply Premium purchase unlocks unlimited transfers and the advanced suggestions for life.',
    },
    {
      question: 'Is Keeply free?',
      answer:
        'Yes, Keeply is free to download and has no ads. The free version includes swipe and month-by-month sorting, the Screenshots and Bursts suggestions, folders, the trash bin and the transfer of your first 30 photos; Keeply Premium, a one-time lifetime purchase with no subscription, unlocks unlimited transfers and the Duplicates, Similar photos and Heavy videos suggestions.',
    },
    {
      question: 'Does Keeply send my photos to a server?',
      answer:
        'No. Keeply analyses your library on the iPhone, and your photos only leave it for your own computer, on your local network, when you start a transfer. Usage statistics (Firebase Analytics) are only sent if you accept Apple’s tracking request.',
    },
    {
      question: 'How do I transfer my photos from Keeply to a computer?',
      answer:
        'Keeply shows a short address and a 6-digit code, or a QR code: open the address in the browser of a Mac or PC on the same WiFi network, with nothing to install. You download one folder, or everything at once as a ZIP, as original files; keep Keeply open during the transfer.',
    },
    {
      question: 'Are photos deleted in Keeply erased right away?',
      answer:
        'No. Keeply first puts discarded photos in its own trash bin. When you empty it, they move to the Recently Deleted album in Photos, where iOS keeps them for 30 days before freeing the space, unless you empty that album yourself.',
    },
    {
      question: 'Which devices does Keeply run on?',
      answer:
        'Keeply is available on iPhone running iOS 16 or later, on the App Store. Similar-photo detection requires iOS 17 or later.',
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
