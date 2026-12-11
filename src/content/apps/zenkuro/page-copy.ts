import type { AppCopy, Lang } from '@/lib/types';

/**
 * Textes de la version 2.0 (13 novembre 2026) : jardin de Momo (5 chapitres de
 * 12 niveaux, `Garden.cs`), partie libre, 9 langues, iPhone et iPad ; Android
 * désormais public sur Google Play (2.0.1 en production, vérifié le 29 novembre 2026).
 * « anonymes » retiré le 29 novembre : la politique dit `anonymous: false`
 * (identifiant publicitaire associé si le suivi est accepté).
 * À l'origine repris de l'ancienne page `apps/zenkuto.html`.
 * Ce slug portait une coquille : l'adresse canonique est désormais
 * `apps/zenkuro.html`. L'ancienne reste servie (voir `legacySlugs`), car elle
 * figure dans une fiche store validée.
 */
const fr: AppCopy = {
  tagline: 'Kakuro · pastel · zen · iPhone, iPad & Android',

  headline: {
    lead: 'Le kakuro,',
    highlight: 'en douceur.',
  },

  intro:
    'Fais pousser le jardin de Momo au fil de 60 niveaux, ou joue des grilles infinies en partie libre — toujours une solution unique. Respire, réfléchis, résous.',

  stats: [
    { value: '60', label: 'niveaux au jardin' },
    { value: '∞', label: 'grilles en partie libre' },
    { value: '9', label: 'langues' },
  ],

  sections: [
    {
      id: 'rules',
      kicker: 'Pourquoi tu vas aimer',
      title: 'Pensé pour le calme, taillé pour l’esprit',
      items: [
        {
          title: 'Le jardin de Momo',
          body: '60 niveaux en 5 chapitres, du sentier de mousse au pavillon de thé. Chaque grille réussie fait pousser le jardin et rapporte jusqu’à 3 étoiles.',
        },
        {
          title: 'Des grilles infinies',
          body: 'En partie libre, des grilles générées à la demande, chacune avec une solution unique garantie. Jamais deux fois la même.',
        },
        {
          title: 'Un design zen',
          body: 'Palette pastel, animations douces, retours haptiques : un vrai moment de calme.',
        },
        {
          title: 'Indices, crayon & annulation',
          body: 'Un coup de pouce quand tu bloques, des notes de candidats dans chaque case, et un retour en arrière à tout moment.',
        },
        {
          title: 'Momo t’accompagne',
          body: 'Une petite mascotte qui vit avec toi : elle réfléchit, elle célèbre tes victoires.',
        },
        {
          title: 'Chrono & records',
          body: 'Ton meilleur temps est gardé pour chaque difficulté. Bats-toi contre toi-même.',
        },
        {
          title: '9 langues, hors ligne',
          body: 'Français, anglais, allemand, espagnol, italien, portugais, japonais, coréen et chinois. Jouable sans connexion, du plus doux au vrai défi.',
        },
      ],
    },
    {
      id: 'privacy',
      kicker: 'Vie privée',
      title: 'Ce que Zenkuro enregistre',
      body: 'Ta progression, tes records et tes réglages restent sur l’appareil, et le jeu se joue hors ligne. Des statistiques d’usage et des rapports de plantage (Firebase) nous aident à l’améliorer, et la publicité respecte ton choix de consentement. Le détail figure dans la politique de confidentialité.',
    },
    {
      id: 'faq',
      kicker: 'Questions fréquentes',
      title: 'Zenkuro, en pratique',
    },
  ],

  faq: [
    {
      question: 'Qu’est-ce que Zenkuro ?',
      answer:
        'Zenkuro est un jeu de kakuro pour iPhone, iPad et Android, édité par AppCraft31, studio indépendant de Toulouse. Le kakuro, ce sont des mots croisés en chiffres : on remplit chaque suite de cases avec des chiffres de 1 à 9 pour atteindre la somme indiquée, sans répéter un chiffre dans la même suite. Zenkuro propose deux façons de jouer : le jardin de Momo, 60 niveaux en 5 chapitres où chaque grille réussie fait pousser un jardin zen et rapporte jusqu’à trois étoiles, et la partie libre, des grilles générées à l’infini en trois difficultés — Facile, Moyen et Difficile —, toujours à solution unique. Mode crayon pour noter les candidats, annulation, indices et chrono avec meilleur temps accompagnent chaque grille, dans un décor pastel animé par Momo, la mascotte. Zenkuro se joue hors ligne et existe en 9 langues. Il est gratuit et financé par la publicité ; l’achat unique « Sans publicité » la retire et rend les indices illimités.',
    },
    {
      question: 'Zenkuro est-il gratuit ?',
      answer:
        'Oui. Zenkuro est gratuit au téléchargement et financé par la publicité : aucune annonce sur tes deux premières victoires, puis au plus une à la fin d’une grille sur deux. Tu reçois 2 indices offerts par jour, une courte vidéo facultative en ajoute un, et l’achat unique « Sans publicité » retire la publicité et rend les indices illimités.',
    },
    {
      question: 'Quelles sont les règles du kakuro ?',
      answer:
        'Au kakuro, chaque indice donne la somme des cases de sa ligne ou de sa colonne. On les remplit avec les chiffres de 1 à 9 pour atteindre cette somme, sans jamais répéter un chiffre dans une même suite ; dans Zenkuro, un tutoriel pas à pas l’explique au premier lancement et se rouvre avec le bouton « ? ».',
    },
    {
      question: 'Peut-on jouer à Zenkuro hors ligne ?',
      answer:
        'Oui. Zenkuro se joue entièrement sans connexion : les grilles sont générées sur l’appareil, et ta progression, tes records et tes réglages y restent.',
    },
    {
      question: 'Faut-il créer un compte pour jouer à Zenkuro ?',
      answer:
        'Non. Zenkuro se joue sans compte ni inscription : il n’a pas de classement en ligne, et rien n’est à créer pour commencer une grille.',
    },
    {
      question: 'Sur quels appareils peut-on jouer à Zenkuro ?',
      answer:
        'Zenkuro est disponible sur iPhone et iPad (App Store) et sur Android (Google Play).',
    },
  ],

  cta: {
    title: 'Prends une grande inspiration',
    body: 'Ta prochaine grille t’attend. Zenkuro est disponible sur l’App Store et Google Play.',
  },

  meta: {
    title: 'Zenkuro — le kakuro, en douceur',
    description:
      'Le kakuro en douceur : le jardin de Momo et ses 60 niveaux, des grilles infinies à solution unique, mode crayon, indices et records — jouable hors ligne, en 9 langues.',
  },

  chips: [],
};

const en: AppCopy = {
  tagline: 'Kakuro · pastel · zen · iPhone, iPad & Android',

  headline: {
    lead: 'Kakuro,',
    highlight: 'gently.',
  },

  intro:
    'Grow Momo’s garden across 60 levels, or play endless grids in free play. Every grid has a single solution, and you can take your time over it.',

  stats: [
    { value: '60', label: 'garden levels' },
    { value: '∞', label: 'free-play grids' },
    { value: '9', label: 'languages' },
  ],

  sections: [
    {
      id: 'rules',
      kicker: 'Why you will like it',
      title: 'A calm game with real puzzles',
      items: [
        {
          title: 'Momo’s garden',
          body: '60 levels across 5 chapters, from the moss path to the tea pavilion. Every solved grid makes the garden grow and earns up to 3 stars.',
        },
        {
          title: 'Endless grids',
          body: 'In free play, grids are generated on demand, each with a guaranteed unique solution, so you never get the same one twice.',
        },
        {
          title: 'A zen design',
          body: 'A pastel palette, soft animations and haptic feedback make each grid a quiet break.',
        },
        {
          title: 'Hints, pencil & undo',
          body: 'A nudge when you are stuck, candidate notes in every cell, and undo whenever you need it.',
        },
        {
          title: 'Momo keeps you company',
          body: 'A little mascot keeps you company: it thinks along with you and celebrates your wins.',
        },
        {
          title: 'Timer & records',
          body: 'Your best time is kept for each difficulty, so you can try to beat it.',
        },
        {
          title: '9 languages, offline',
          body: 'English, French, German, Spanish, Italian, Portuguese, Japanese, Korean and Chinese. Playable offline, with grids that range from very gentle to genuinely hard.',
        },
      ],
    },
    {
      id: 'privacy',
      kicker: 'Privacy',
      title: 'What Zenkuro stores',
      body: 'Your progress, records and settings stay on the device, and the game runs offline. Usage statistics and crash reports (Firebase) help us improve it, and ads respect your consent choice. Full details are in the privacy policy.',
    },
    {
      id: 'faq',
      kicker: 'FAQ',
      title: 'Zenkuro, in practice',
    },
  ],

  faq: [
    {
      question: 'What is Zenkuro?',
      answer:
        'Zenkuro is a kakuro game for iPhone, iPad and Android, published by AppCraft31, an independent studio based in Toulouse, France. Kakuro is a crossword made of numbers: you fill each run of cells with digits from 1 to 9 to reach the sum shown, without repeating a digit within the same run. Zenkuro offers two ways to play: Momo’s garden, 60 levels across 5 chapters where every solved grid makes a zen garden grow and earns up to three stars, and free play, endless generated grids in three difficulties (Easy, Medium and Hard), always with a single solution. Pencil mode for candidate notes, undo, hints and a timer with your best time come with every grid, in a pastel setting brought to life by Momo, the mascot. Zenkuro plays offline and comes in 9 languages. It is free and funded by advertising; the one-time “No ads” purchase takes the ads away and makes hints unlimited.',
    },
    {
      question: 'Is Zenkuro free?',
      answer:
        'Yes. Zenkuro is free to download and funded by advertising: the first ad only comes after your first two wins, then at most one at the end of every other grid. You get 2 free hints a day, a short optional video adds one more, and the one-time “No ads” purchase removes the ads and makes hints unlimited.',
    },
    {
      question: 'What are the rules of kakuro?',
      answer:
        'In kakuro, each clue gives the sum of the cells in its row or column. You fill them with digits from 1 to 9 to reach that sum, never repeating a digit within the same run; in Zenkuro, a step-by-step tutorial explains it on first launch and can be reopened with the “?” button.',
    },
    {
      question: 'Can I play Zenkuro offline?',
      answer:
        'Yes. Zenkuro plays entirely offline: grids are generated on the device, and your progress, records and settings stay there.',
    },
    {
      question: 'Do I need an account to play Zenkuro?',
      answer:
        'No. Zenkuro needs no account and no sign-up: it has no online leaderboard, and there is nothing to create before starting a grid.',
    },
    {
      question: 'Which devices can I play Zenkuro on?',
      answer:
        'Zenkuro is available on iPhone and iPad (App Store) and on Android (Google Play).',
    },
  ],

  cta: {
    title: 'Take a deep breath',
    body: 'Your next grid is waiting. Zenkuro is available on the App Store and Google Play.',
  },

  meta: {
    title: 'Zenkuro — kakuro, gently',
    description:
      'Kakuro, gently: Momo’s garden and its 60 levels, endless grids with a unique solution, pencil mode, hints and records. Playable offline, in 9 languages.',
  },

  chips: [],
};

export const pageCopy: Partial<Record<Lang, AppCopy>> = { fr, en };
