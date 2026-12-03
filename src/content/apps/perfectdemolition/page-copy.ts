import type { AppCopy, Lang } from '@/lib/types';

/**
 * Textes de la page `apps/perfectdemolition.html`.
 *
 * Écrits le 16 octobre 2026 pour la 1.x (Godot), relus le 29 novembre 2026
 * pour la 2.0 en ligne (23 novembre 2026), qui est le portage Unity de
 * `~/StudioProjects/AppStore/PerfectDemolition/unity` : 315 niveaux — 7
 * structures dessinées à la main, puis 44 familles (dont 16 scènes du
 * quotidien) en 7 tailles — répartis en 14 zones, la dernière gardant les
 * niveaux au-delà du 195e (`Core/Levels.cs`) ; seuils d'étoiles à 75, 90 et
 * 98 % (`Levels.Stars`), 22 étoiles par zone franchie, un trophée tous les
 * dix donne une charge (`Core/GameState.cs`) ; 12 outils améliorables
 * jusqu'au niveau 5 (`Core/ToolDefs.cs`), 14 matières
 * (`Resources/Data/pieces.json`) ; mode Arcade — relance en vol, jauge de
 * Surcharge et Coup de Grâce, 5 synergies, blocs blindés
 * (`App/GameArcade.cs`) ; 15 langues (`Resources/Data/i18n_*.json`). Le jeu
 * est financé par AdMob, sans aucun achat intégré, se joue hors ligne et
 * remonte désormais des statistiques Unity Analytics (`App/Analytics.cs`).
 */
const fr: AppCopy = {
  tagline: 'Démolition en 3D, un coup après l’autre · sur iPhone et iPad',

  headline: {
    lead: 'Une tour, quelques coups.',
    highlight: 'Et tout doit tomber.',
  },

  intro:
    'Dans Perfect Demolition, chaque niveau pose une structure sur un socle : tour de briques, château de cartes, pièce montée, robot géant… Vous avez un nombre limité de coups. Choisissez l’outil, visez le point faible, et regardez la physique faire le reste : les pièces éclatent en morceaux, basculent, entraînent leurs voisines et finissent au sol.',

  stats: [
    { value: '315', label: 'niveaux dans 14 zones' },
    { value: '12', label: 'outils, du marteau au canon à chats' },
    { value: '14', label: 'matières qui réagissent différemment' },
    { value: '98 %', label: 'pour une démolition parfaite' },
  ],

  sections: [
    {
      id: 'how-it-plays',
      kicker: 'Le principe',
      title: 'Viser, frapper, regarder tomber',
      items: [
        { title: 'Touchez', body: 'Touchez la structure pour utiliser l’outil sélectionné ; glissez pour tourner autour d’elle.' },
        { title: 'Comptez vos coups', body: 'Chaque niveau donne un nombre de coups limité. Le marteau, lui, ne s’épuise jamais.' },
        { title: 'Faites tomber', body: 'Une pièce compte quand elle vole en éclats, tombe du socle ou dégringole de la structure. Une pièce simplement renversée sur place reste à finir.' },
        { title: 'Trois étoiles', body: '75 % détruit : niveau réussi. 90 % : deuxième étoile. 98 % : démolition parfaite, troisième étoile et trophée.' },
        { title: 'Encaissez', body: 'Dès 75 %, le bouton « Terminer » arrête la partie et transforme vos coups restants en pièces.' },
        { title: 'Améliorez', body: 'Les pièces gagnées débloquent les outils à l’atelier et les font monter jusqu’au niveau 5.' },
      ],
    },
    {
      id: 'gallery-device',
      title: 'De la première brique au trophée',
    },
    {
      id: 'features',
      kicker: 'Ce qui vous attend',
      title: 'Un chantier de démolition dans votre poche',
      items: [
        {
          title: 'Le mode Arcade',
          body: 'Touchez un débris en plein vol pour le relancer sur la structure. Enchaînez les destructions pour remplir la jauge de Surcharge, jusqu’au Coup de Grâce sismique. Cinq synergies entre outils — Paratonnerre, Ricochet géant, Choc thermique, Feu d’artifice, Météores — et des blocs blindés pour corser le tout.',
        },
        {
          title: '12 outils',
          body: 'Marteau, explosifs, aimant, boule de démolition, poule en caoutchouc, aspirateur cosmique, pluie de pianos, chatouilleur géant, canon à chats, sèche-cheveux cosmique, trampoline et nuage d’orage.',
        },
        {
          title: '14 matières',
          body: 'Pierre, brique, bois, carton, métal, verre, gâteau, glace, caoutchouc, papier, or, plastique, sucre et os. Le verre éclate au moindre choc, la glace glisse, le caoutchouc rebondit, l’or pèse une tonne.',
        },
        {
          title: 'Le bon outil',
          body: 'Chaque outil a ses matières fortes et faibles : son effet double ou se divise par deux. Chaque coup répond « EFFICACE ! » ou « RÉSISTE… », et l’atelier détaille forces et faiblesses.',
        },
        {
          title: '315 niveaux',
          body: 'Sept structures dessinées à la main, puis 44 familles en sept tailles croissantes : donjons, dominos, pyramides, gratte-ciel, maison en pain d’épices, géant de glace, temple d’or, et seize scènes du quotidien… Des caisses de TNT déclenchent des réactions en chaîne.',
        },
        {
          title: '14 zones',
          body: 'Chantier, désert, banlieue, crépuscule, banquise, volcan, Lune, puis les mêmes paysages sous une autre lumière. Chaque zone franchie demande 22 étoiles de plus.',
        },
        {
          title: 'Un défi par niveau',
          body: 'Épargner les mariés, décapiter la statue, faire sauter toute la TNT, finir en peu de coups, sans explosifs ou avec trois outils différents : une médaille et une prime en plus des étoiles.',
        },
        {
          title: 'Le défi du jour',
          body: 'Chaque jour, une structure tirée au sort et trois outils prêtés. La prime grimpe de 10 % par jour de série, jusqu’au double.',
        },
        {
          title: 'Des trophées qui comptent',
          body: 'Un trophée par niveau réussi à trois étoiles. Tous les dix trophées, chaque outil gagne une charge ; une famille complète dore son outil et le rend plus puissant.',
        },
      ],
    },
    {
      id: 'privacy',
      kicker: 'Vie privée',
      title: 'Pas de compte',
      body: 'Votre progression reste sur l’appareil. Le jeu se joue hors ligne : la connexion sert aux publicités (Google AdMob) et à des statistiques de jeu (Unity Analytics), soumises à votre accord là où le RGPD s’applique. Aucun achat intégré.',
    },
    {
      id: 'faq',
      kicker: 'Questions fréquentes',
      title: 'Perfect Demolition, en pratique',
    },
  ],

  faq: [
    {
      question: 'Qu’est-ce que Perfect Demolition ?',
      answer:
        'Perfect Demolition est un jeu de démolition en 3D pour iPhone et iPad, édité par AppCraft31, studio indépendant de Toulouse. Chaque niveau pose une structure sur un socle — tour de briques, château de cartes, pièce montée, robot géant — et le joueur dispose d’un nombre limité de coups pour la faire tomber : il choisit un outil, vise le point faible, et la simulation physique fait le reste. À 75 % de destruction, le niveau est réussi ; à 98 %, c’est une démolition parfaite. Le jeu compte 315 niveaux répartis en 14 zones, 12 outils améliorables, du marteau au canon à chats, et 14 matières qui réagissent chacune à leur façon, avec un mode Arcade et un défi du jour. Il se joue par parties courtes, pour qui aime les casse-tête physiques et le plaisir de tout faire tomber. Perfect Demolition est gratuit, financé par la publicité, sans aucun achat intégré ; il se joue hors ligne, sans compte, en 15 langues.',
    },
    {
      question: 'Perfect Demolition est-il gratuit ?',
      answer:
        'Oui. Perfect Demolition est gratuit sur l’App Store et ne propose aucun achat intégré : il est financé par la publicité. Un interstitiel peut s’afficher entre deux parties, jamais avant d’avoir joué trois niveaux différents ni plus d’une fois toutes les deux minutes ; des vidéos facultatives doublent les pièces d’une partie ou en offrent à l’atelier.',
    },
    {
      question: 'Peut-on jouer à Perfect Demolition hors ligne ?',
      answer:
        'Oui. Perfect Demolition se joue sans connexion. Internet ne sert qu’aux publicités et aux statistiques de jeu, soumises à votre accord là où le RGPD s’applique.',
    },
    {
      question: 'Faut-il créer un compte pour jouer à Perfect Demolition ?',
      answer:
        'Non. Perfect Demolition se joue sans inscription ni connexion à un compte : votre progression est enregistrée sur l’appareil.',
    },
    {
      question: 'Perfect Demolition existe-t-il sur Android ?',
      answer:
        'Pas encore. Perfect Demolition est disponible sur l’App Store, pour iPhone et iPad ; aucune version n’est publiée sur Google Play à ce jour.',
    },
    {
      question: 'Comment obtenir trois étoiles dans Perfect Demolition ?',
      answer:
        'Dans Perfect Demolition, un niveau est réussi à 75 % de la structure détruite, la deuxième étoile tombe à 90 % et la troisième à 98 %, avec un trophée. Une pièce compte quand elle vole en éclats, tombe du socle ou dégringole de la structure.',
    },
  ],

  cta: {
    title: 'La première tour vous attend',
    body: 'Perfect Demolition est disponible gratuitement sur l’App Store, pour iPhone et iPad, en 15 langues.',
  },

  meta: {
    title: 'Perfect Demolition — jeu de démolition en 3D',
    description:
      'Un jeu de démolition en 3D gratuit sur iPhone et iPad : 315 niveaux, 12 outils, du marteau au canon à chats, et 14 matières qui réagissent chacune à leur façon. Visez le point faible et réduisez tours et châteaux en miettes.',
  },

  chips: [],

  schema: {
    alternateName: ['Perfect Demolition: Casse Tout'],
  },
};

const en: AppCopy = {
  tagline: '3D demolition, one strike at a time · on iPhone and iPad',

  headline: {
    lead: 'One tower, a few strikes.',
    highlight: 'Everything must fall.',
  },

  intro:
    'In Perfect Demolition, every level sets a structure on a platform: a brick tower, a house of cards, a wedding cake, a giant robot… You have a limited number of strikes. Pick your tool, aim for the weak spot, and let physics do the rest: pieces shatter, topple, drag their neighbours down and hit the ground.',

  stats: [
    { value: '315', label: 'levels across 14 zones' },
    { value: '12', label: 'tools, from hammer to cat cannon' },
    { value: '14', label: 'materials that react differently' },
    { value: '98%', label: 'for a perfect demolition' },
  ],

  sections: [
    {
      id: 'how-it-plays',
      kicker: 'How it plays',
      title: 'Aim, strike, watch it fall',
      items: [
        { title: 'Tap', body: 'Tap the structure to use the selected tool; swipe to turn around it.' },
        { title: 'Count your strikes', body: 'Each level gives you a limited number of strikes. The hammer, though, never runs out.' },
        { title: 'Bring it down', body: 'A piece counts once it shatters, falls off the platform or tumbles down the structure. A piece that is merely knocked over in place still needs finishing.' },
        { title: 'Three stars', body: '75% destroyed: level cleared. 90%: second star. 98%: perfect demolition, third star and a trophy.' },
        { title: 'Cash in', body: 'From 75%, the “Finish” button ends the round and turns your remaining strikes into coins.' },
        { title: 'Upgrade', body: 'The coins you earn unlock tools in the workshop and raise them up to level 5.' },
      ],
    },
    {
      id: 'gallery-device',
      title: 'From the first brick to the trophy',
    },
    {
      id: 'features',
      kicker: 'What awaits you',
      title: 'A demolition site in your pocket',
      items: [
        {
          title: 'Arcade mode',
          body: 'Tap a piece of debris in mid-air to send it back at the structure. Chain destructions to fill the Overdrive meter, all the way to the seismic Finishing Blow. Five tool synergies — Lightning Rod, Giant Ricochet, Thermal Shock, Fireworks, Meteors — and armoured blocks to raise the stakes.',
        },
        {
          title: '12 tools',
          body: 'Hammer, explosives, magnet, wrecking ball, rubber chicken, cosmic vacuum, piano rain, giant tickler, cat cannon, cosmic hair dryer, trampoline and storm cloud.',
        },
        {
          title: '14 materials',
          body: 'Stone, brick, wood, cardboard, metal, glass, cake, ice, rubber, paper, gold, plastic, sugar and bone. Glass shatters at the slightest knock, ice slides, rubber bounces, gold weighs a ton.',
        },
        {
          title: 'The right tool',
          body: 'Every tool has strong and weak materials: its effect doubles or is halved. Each strike answers “EFFECTIVE!” or “RESISTS…”, and the workshop lists strengths and weaknesses.',
        },
        {
          title: '315 levels',
          body: 'Seven hand-built structures, then 44 families in seven growing sizes: keeps, dominoes, pyramids, skyscrapers, a gingerbread house, an ice giant, a golden temple, and sixteen everyday scenes… TNT crates set off chain reactions.',
        },
        {
          title: '14 zones',
          body: 'Building site, desert, suburbs, dusk, pack ice, volcano, the Moon, then the same landscapes under a different light. Each zone you pass takes 22 more stars.',
        },
        {
          title: 'A challenge per level',
          body: 'Spare the bride and groom, behead the statue, blow up all the TNT, finish in few strikes, without explosives or with three different tools: a medal and a bonus on top of the stars.',
        },
        {
          title: 'The daily challenge',
          body: 'Every day, a randomly drawn structure and three loaned tools. The bonus grows by 10% for each day of your streak, up to double.',
        },
        {
          title: 'Trophies that matter',
          body: 'One trophy per level cleared with three stars. Every ten trophies, each tool gains a charge; a complete family turns its tool gold and makes it stronger.',
        },
      ],
    },
    {
      id: 'privacy',
      kicker: 'Privacy',
      title: 'No account',
      body: 'Your progress stays on the device. The game plays offline: the connection is used for ads (Google AdMob) and gameplay statistics (Unity Analytics), subject to your consent where the GDPR applies. No in-app purchases.',
    },
    {
      id: 'faq',
      kicker: 'FAQ',
      title: 'Perfect Demolition, in practice',
    },
  ],

  faq: [
    {
      question: 'What is Perfect Demolition?',
      answer:
        'Perfect Demolition is a 3D demolition game for iPhone and iPad, published by AppCraft31, an independent studio based in Toulouse, France. Every level sets a structure on a platform — a brick tower, a house of cards, a wedding cake, a giant robot — and the player has a limited number of strikes to bring it down: pick a tool, aim for the weak spot, and the physics simulation does the rest. At 75% destroyed the level is cleared; at 98% it is a perfect demolition. The game has 315 levels across 14 zones, 12 upgradable tools, from the hammer to the cat cannon, and 14 materials that each react their own way, plus an Arcade mode and a daily challenge. It plays in short rounds, for anyone who enjoys physics puzzles and the satisfaction of knocking everything down. Perfect Demolition is free, funded by ads, with no in-app purchases; it plays offline, without an account, in 15 languages.',
    },
    {
      question: 'Is Perfect Demolition free?',
      answer:
        'Yes. Perfect Demolition is free on the App Store and has no in-app purchases: it is funded by ads. An interstitial may appear between two rounds, never before you have played three different levels and never more than once every two minutes; optional videos double a round’s coins or give you coins in the workshop.',
    },
    {
      question: 'Can I play Perfect Demolition offline?',
      answer:
        'Yes. Perfect Demolition plays without a connection. The internet is only used for ads and gameplay statistics, subject to your consent where the GDPR applies.',
    },
    {
      question: 'Do I need an account to play Perfect Demolition?',
      answer:
        'No. Perfect Demolition needs no sign-up and no account: your progress is saved on the device.',
    },
    {
      question: 'Is Perfect Demolition available on Android?',
      answer:
        'Not yet. Perfect Demolition is available on the App Store, for iPhone and iPad; no version has been released on Google Play so far.',
    },
    {
      question: 'How do I get three stars in Perfect Demolition?',
      answer:
        'In Perfect Demolition, a level is cleared once 75% of the structure is destroyed, the second star comes at 90% and the third at 98%, along with a trophy. A piece counts once it shatters, falls off the platform or tumbles down the structure.',
    },
  ],

  cta: {
    title: 'The first tower is waiting',
    body: 'Perfect Demolition is available for free on the App Store, for iPhone and iPad, in 15 languages.',
  },

  meta: {
    title: 'Perfect Demolition — 3D demolition game',
    description:
      'A free 3D demolition game for iPhone and iPad: 315 levels, 12 tools from the hammer to the cat cannon, and 14 materials that each react their own way. Find the weak spot and smash towers and castles to pieces.',
  },

  chips: [],

  schema: {
    alternateName: ['Perfect Demolition: Smash 3D'],
  },
};

export const pageCopy: Partial<Record<Lang, AppCopy>> = { fr, en };
