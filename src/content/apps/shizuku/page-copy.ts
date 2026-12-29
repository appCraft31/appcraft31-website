import type { AppCopy, Lang } from '@/lib/types';

/**
 * Textes repris de l'ancienne page `apps/shizuku.html`, qui servait surtout de
 * page d'assistance trilingue (japonais, anglais, français). Le japonais est
 * conservé : c'est la langue du public visé par l'app.
 *
 * Relu le 29 novembre 2026 sur la 1.4 (7) (~/StudioProjects/AppStore/timer_café) :
 * `VoiceController.swift` utilise `SFSpeechRecognizer` sans exiger la
 * reconnaissance sur l'appareil, d'où la mention du service d'Apple ;
 * Firebase Analytics depuis la 1.5 (`Telemetry.swift`), relu le 29 décembre 2026.
 */
const fr: AppCopy = {
  tagline: 'Minuteur café filtre · Pour Over · iPhone et Apple Watch',

  headline: {
    lead: 'Les mains sur la verseuse,',
    highlight: 'pas sur l’écran.',
  },

  intro:
    'Le minuteur mains libres pour réussir votre café filtre. Suivez chaque étape de versement au rythme prévu, pilotez à la voix ou depuis votre Apple Watch, et ajustez vos recettes grâce au calculateur de ratio — sans jamais toucher un écran mouillé.',

  stats: [
    { value: '0', label: 'geste nécessaire' },
    { value: '3', label: 'commandes vocales' },
    { value: '2', label: 'appareils synchronisés' },
  ],

  sections: [
    {
      id: 'how-it-plays',
      kicker: 'À l’usage',
      title: 'Un café se prépare à deux mains',
      items: [
        {
          title: 'Commandes vocales',
          body: 'Sur l’écran de brassage, activez le micro et dites « suivant », « pause » ou « reprendre ».',
        },
        {
          title: 'Mains libres',
          body: 'Les étapes avancent automatiquement, sans toucher l’écran.',
        },
        {
          title: 'Apple Watch',
          body: 'Le brassage se synchronise entre iPhone et Watch, pour piloter au poignet.',
        },
        {
          title: 'Calculateur de ratio',
          body: 'Changez la dose de café : les volumes d’eau de chaque étape se réajustent d’eux-mêmes.',
        },
        {
          title: 'Recettes personnalisées',
          body: 'Partez d’une recette existante ou construisez la vôtre, étape par étape.',
        },
        {
          title: 'Minuteur par étape',
          body: 'Chaque versement a sa durée et son volume, annoncés avant de commencer.',
        },
      ],
    },
    {
      id: 'privacy',
      kicker: 'Vie privée',
      title: 'Vos recettes vous appartiennent',
      body: 'Vos recettes, votre journal et vos réglages restent sur vos appareils : ni compte, ni publicité. L’application envoie des statistiques d’usage à Firebase Analytics, jamais le contenu de votre journal. La commande vocale, quand vous allumez le micro, passe par la reconnaissance vocale d’Apple. Le détail figure dans la politique de confidentialité.',
    },
    {
      id: 'faq',
      kicker: 'Questions fréquentes',
      title: 'Shizuku, en pratique',
    },
  ],

  faq: [
    {
      question: 'Qu’est-ce que Shizuku ?',
      answer:
        'Shizuku est un minuteur de café filtre pour iPhone et Apple Watch, édité par AppCraft31, studio indépendant de Toulouse. Il guide chaque étape d’une extraction à la main — pré-infusion, versements successifs, écoulement — en annonçant la durée et le volume d’eau de chaque versée, puis en passant seul à l’étape suivante : les mains restent sur la bouilloire. Sa bibliothèque couvre les grandes méthodes, du V60 au Chemex, en passant par la Kalita Wave, l’Origami, le Kono, l’AeroPress, la cafetière à piston ou le siphon, avec des recettes comme la méthode 4:6 de Tetsu Kasuya. Le calculateur de ratio réajuste les volumes quand on change la dose de café, et l’on peut composer ses propres recettes. Shizuku s’adresse aux amateurs de café de spécialité, débutants comme confirmés. L’app est gratuite au téléchargement, sans publicité ni compte, avec des recettes offertes ; l’achat unique Shizuku Pro débloque toute la bibliothèque, les recettes personnalisées, la commande vocale et l’Apple Watch.',
    },
    {
      question: 'Shizuku est-il gratuit ?',
      answer:
        'Oui, Shizuku se télécharge gratuitement sur l’App Store, sans publicité, avec une sélection de recettes offertes. Shizuku Pro, un achat unique et non un abonnement, débloque toute la bibliothèque, les recettes personnalisées, la commande vocale et le pilotage depuis l’Apple Watch.',
    },
    {
      question: 'Comment fonctionnent les commandes vocales de Shizuku ?',
      answer:
        'Sur l’écran d’extraction de Shizuku, activez le micro puis dites « suivant », « pause » ou « reprendre ». La commande vocale, incluse dans Shizuku Pro, passe par la reconnaissance vocale d’Apple, et seulement quand le micro est allumé.',
    },
    {
      question: 'Peut-on créer ses propres recettes dans Shizuku ?',
      answer:
        'Oui, Shizuku Pro permet de partir d’une recette existante ou de construire la vôtre, étape par étape, avec la durée et le volume de chaque versement. Le calculateur de ratio réajuste ensuite les volumes quand vous changez la dose de café.',
    },
    {
      question: 'Faut-il créer un compte pour utiliser Shizuku ?',
      answer:
        'Non. Shizuku ne demande aucun compte : vos recettes, votre journal et vos réglages restent sur vos appareils.',
    },
    {
      question: 'Shizuku existe-t-il sur Android ?',
      answer:
        'Non, Shizuku est disponible uniquement sur l’App Store, pour iPhone sous iOS 17 ou plus récent, avec son app pour Apple Watch.',
    },
  ],

  cta: {
    title: 'Le prochain café sera meilleur',
    body: 'Shizuku est disponible sur l’App Store, pour iPhone et Apple Watch.',
  },

  meta: {
    title: 'Shizuku — minuteur mains libres pour café filtre',
    description:
      'Le minuteur pour réussir votre café filtre : étapes de versement chronométrées, commandes vocales, pilotage depuis l’Apple Watch et calculateur de ratio.',
  },

  chips: [],
};

const en: AppCopy = {
  tagline: 'Pour over timer · iPhone and Apple Watch',

  headline: {
    lead: 'Hands on the kettle,',
    highlight: 'not on the screen.',
  },

  intro:
    'A hands-free timer for pour over coffee. Shizuku paces each pour, takes commands by voice or from your Apple Watch, and rescales your recipes with its ratio calculator, so you never have to touch the screen with wet hands.',

  stats: [
    { value: '0', label: 'gestures needed' },
    { value: '3', label: 'voice commands' },
    { value: '2', label: 'synced devices' },
  ],

  sections: [
    {
      id: 'how-it-plays',
      kicker: 'In use',
      title: 'Coffee takes two hands',
      items: [
        {
          title: 'Voice control',
          body: 'On the brew screen, enable the mic and say “next”, “pause” or “resume”.',
        },
        {
          title: 'Hands-free',
          body: 'Steps advance on their own, so you never touch the screen with wet hands.',
        },
        {
          title: 'Apple Watch',
          body: 'Brews sync between iPhone and Watch so you can run the brew from your wrist.',
        },
        {
          title: 'Ratio calculator',
          body: 'Change the dose and every step’s water volume rescales itself.',
        },
        {
          title: 'Custom recipes',
          body: 'Start from an existing recipe or build your own, step by step.',
        },
        {
          title: 'Per-step timer',
          body: 'Every pour has its own duration and volume, announced before you start.',
        },
      ],
    },
    {
      id: 'privacy',
      kicker: 'Privacy',
      title: 'Your recipes are yours',
      body: 'Your recipes, journal and settings stay on your devices: no account, no ads. The app sends usage statistics to Firebase Analytics, never the contents of your journal. Voice control, when you turn the microphone on, goes through Apple’s speech recognition. The details are in the privacy policy.',
    },
    {
      id: 'faq',
      kicker: 'FAQ',
      title: 'Shizuku, in practice',
    },
  ],

  faq: [
    {
      question: 'What is Shizuku?',
      answer:
        'Shizuku is a pour over coffee timer for iPhone and Apple Watch, published by AppCraft31, an independent studio based in Toulouse, France. It guides every step of a manual brew (bloom, successive pours, drawdown), announcing the duration and water volume of each pour, then moving on to the next step by itself, so your hands stay on the kettle. Its library covers the main methods, from V60 to Chemex, by way of Kalita Wave, Origami, Kono, AeroPress, French press and siphon, with recipes such as Tetsu Kasuya’s 4:6 method. The ratio calculator rescales the volumes when you change the coffee dose, and you can build your own recipes. Shizuku is meant for specialty coffee drinkers, from beginners to experienced brewers. The app is free to download, with no ads and no account, and includes free recipes; the one-time Shizuku Pro purchase unlocks the full library, custom recipes, voice control and the Apple Watch.',
    },
    {
      question: 'Is Shizuku free?',
      answer:
        'Yes, Shizuku is free to download on the App Store, with no ads and a selection of free recipes. Shizuku Pro, a one-time purchase rather than a subscription, unlocks the full library, custom recipes, voice control and control from the Apple Watch.',
    },
    {
      question: 'How do Shizuku’s voice commands work?',
      answer:
        'On Shizuku’s brew screen, enable the mic and say “next”, “pause” or “resume”. Voice control, included in Shizuku Pro, goes through Apple’s speech recognition, and only while the microphone is on.',
    },
    {
      question: 'Can I create my own recipes in Shizuku?',
      answer:
        'Yes, Shizuku Pro lets you start from an existing recipe or build your own, step by step, with the duration and volume of each pour. The ratio calculator then rescales the volumes when you change the coffee dose.',
    },
    {
      question: 'Do I need an account to use Shizuku?',
      answer:
        'No. Shizuku needs no account: your recipes, journal and settings stay on your devices.',
    },
    {
      question: 'Is Shizuku available on Android?',
      answer:
        'No, Shizuku is available only on the App Store, for iPhone running iOS 17 or later, with its Apple Watch app.',
    },
  ],

  cta: {
    title: 'The next cup will be better',
    body: 'Shizuku is available on the App Store, for iPhone and Apple Watch.',
  },

  meta: {
    title: 'Shizuku — hands-free pour over coffee timer',
    description:
      'The timer for a better pour over: timed pouring steps, voice control, Apple Watch playback control and a ratio calculator.',
  },

  chips: [],
};

/** 日本語 — Shizuku vise d'abord le public japonais. */
const ja: AppCopy = {
  tagline: 'ハンドドリップ・タイマー · iPhone と Apple Watch',

  headline: {
    lead: '手はケトルに、',
    highlight: '画面に触れずに。',
  },

  intro:
    'ハンドドリップを成功させるためのハンズフリー・タイマーです。各ステップは自動で進み、声や Apple Watch から操作できます。比率計算機で豆の量を変えると、注湯量が自動で調整されます。',

  stats: [
    { value: '0', label: '必要な操作' },
    { value: '3', label: '音声コマンド' },
    { value: '2', label: '同期する端末' },
  ],

  sections: [
    {
      id: 'how-it-plays',
      kicker: '使い方',
      title: 'コーヒーは両手で淹れるもの',
      items: [
        {
          title: '音声操作',
          body: '抽出画面でマイクをオンにし、「次」「一時停止」「再開」と話しかけてください。',
        },
        { title: 'ハンズフリー', body: '各ステップは自動で進みます。画面に触れる必要はありません。' },
        {
          title: 'Apple Watch',
          body: 'iPhone と Watch で抽出を同期し、手元で操作できます。',
        },
        {
          title: '比率計算機',
          body: '豆の量を変えると、各ステップの注湯量が自動的に調整されます。',
        },
        { title: 'レシピ作成', body: '既存のレシピから始めても、自分のレシピを作ってもかまいません。' },
        { title: 'ステップ別タイマー', body: '各注湯の時間と湯量は、始める前に表示されます。' },
      ],
    },
    {
      id: 'privacy',
      kicker: 'プライバシー',
      title: 'レシピはあなたのものです',
      body: 'レシピ、記録、設定は端末内に保存されます。アカウントも広告もありません。アプリは利用統計をFirebase Analyticsに送信しますが、記録の内容は送信しません。マイクをオンにしたときの音声操作は、Appleの音声認識を利用します。詳細はプライバシーポリシーをご覧ください。',
    },
  ],

  cta: {
    title: '次の一杯は、もっとおいしく',
    body: 'Shizuku は App Store で配信中です（iPhone・Apple Watch 対応）。',
  },

  meta: {
    title: 'Shizuku 雫 — ハンズフリーのハンドドリップ・タイマー',
    description:
      'ハンドドリップのためのタイマー：ステップ別の注湯時間、音声操作、Apple Watch からの操作、比率計算機。',
  },

  chips: [],
};

export const pageCopy: Partial<Record<Lang, AppCopy>> = { fr, en, ja };
