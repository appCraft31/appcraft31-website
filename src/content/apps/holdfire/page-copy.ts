import type { AppCopy, Lang } from '@/lib/types';

/**
 * Textes de la page `apps/holdfire.html`, relus contre le code du jeu
 * (`~/StudioProjects/Hold_fire`, version 2.0) :
 *
 * - chiffres : `lib/config/balance.dart` (noyau ×3, 12 ennemis + 10 boss,
 *   5 tourelles), `lib/config/pacts.dart` (12 pactes, 3 proposés après chaque
 *   boss), `MetaModule` (17 modules) ;
 * - publicité : `lib/game/systems/ads.dart` et `turret_line_game.dart`. Un
 *   interstitiel peut s'ouvrir toutes les trois vagues, au début de la phase
 *   de construction (jeu figé, jamais en pleine vague), et un autre au retour
 *   à l'accueil — fin de partie ou abandon —, au plus une fois toutes les
 *   trois parties et jamais à moins de quatre minutes d'une autre annonce.
 *   Deux vidéos récompensées facultatives : le sursis et le doublement des
 *   fragments. L'ancienne page promettait l'absence de publicité pendant la
 *   partie : ce n'est plus vrai, elle ne le dit plus ;
 * - musique : `lib/game/systems/music.dart` (une boucle par secteur, en trois
 *   couches : construction, vague, boss).
 *
 * Relu le 29 novembre 2026 sur la 3.0.0, portage Unity 6 (`unity/`, commit
 * 33f8490) : mêmes chiffres (`Core/Balance.cs` : 22 ennemis dont 10 boss,
 * 5 tourelles ; `Core/Pacts.cs` : 12 pactes ; `Core/Meta.cs` : 17 modules).
 * Cadence des annonces revue dans `Core/Systems/Ads.cs` et
 * `Core/Sim/GameSession.cs` : interstitiel toutes les 5 vagues repoussées à
 * partir de la 4e partie, jeu en pause, et au retour à l'accueil toutes les
 * 2 parties (4 minutes d'écart au moins). Cartes entre les vagues
 * (`Core/Cards.cs`), grades (`Core/Progression.cs`), caisse du jour
 * (`Ui/Screens/CrateSheet.cs`).
 */
const fr: AppCopy = {
  tagline: 'Tower defense & tir manuel · iOS et Android',

  headline: {
    lead: 'Les tourelles tiennent le couloir.',
    highlight: 'Le reste, c’est vous.',
  },

  intro:
    'Un tower defense où l’on ne se contente pas de regarder. Maintenez votre doigt : le canon vise, chauffe et tire. Entre deux vagues, une fenêtre de construction s’ouvre et vous posez vos tourelles. Puis la vague suivante descend les couloirs, et il faut couvrir vous-même ce que les tourelles ne voient pas — le brouilleur qu’elles ignorent, le sprinteur trop rapide pour elles, le volant qu’aucun mortier n’accroche.',

  stats: [
    { value: '100', label: 'vagues' },
    { value: '10', label: 'secteurs' },
    { value: '22', label: 'ennemis' },
    { value: '5', label: 'tourelles' },
    { value: '12', label: 'pactes' },
    { value: '17', label: 'modules' },
  ],

  sections: [
    {
      id: 'how-it-plays',
      kicker: 'Ce qui se joue',
      title: 'Tirer est une décision, pas un réflexe',
      body: 'Chaque vague pose une question à laquelle vos tourelles ne savent pas répondre seules.',
      items: [
        {
          title: 'Les noyaux',
          body: 'Au cœur de chaque ennemi magenta, un point blanc : c’est lui qu’il faut viser. Il encaisse trois fois plus. Un tir placé vaut dix tirs lâchés.',
        },
        {
          title: 'La surchauffe',
          body: 'Le canon chauffe tant que vous tirez. Savoir s’arrêter fait partie du tir.',
        },
        {
          title: 'Dix boss',
          body: 'Un type d’ennemi inédit tous les dix niveaux, puis un boss qui pousse à l’extrême ce qu’il vient de vous apprendre. Au bout : le Léviathan.',
        },
        {
          title: 'Cinq tourelles',
          body: 'Gatling, mortier, DCA, tesla, missiles. Aucune ne couvre tout : c’est la ligne entière qui tient, ou personne. Chaque niveau gagné change leur silhouette.',
        },
        {
          title: 'Un pacte après chaque boss',
          body: 'Trois marchés proposés, un seul signé, et il vous suit jusqu’à la fin de la partie. Plus de dégâts contre moins de portée, de l’or contre des points de vie. Rien n’est gratuit.',
        },
        {
          title: 'Chaque partie compte',
          body: 'Les vagues atteintes rapportent des fragments, les fragments achètent des modules permanents. La partie suivante démarre plus haut.',
        },
      ],
    },
    {
      id: 'gallery-tilt',
      title: 'Cent vagues, en images',
    },
    {
      id: 'diagram',
      kicker: 'Le terrain',
      title: 'Une vague arrive. Voilà ce que vous voyez.',
      body: 'Les ennemis descendent les couloirs vers votre base. Vos tourelles tirent seules ; votre canon, lui, n’attend que vous.',
      items: [
        {
          title: 'Votre base',
          body: 'Ce qu’il faut garder debout. Un ennemi qui l’atteint vous coûte des points de vie.',
        },
        {
          title: 'Votre canon',
          body: 'Maintenez le doigt : il vise, chauffe et tire. C’est la seule arme que vous pilotez.',
        },
        {
          title: 'Vos tourelles',
          body: 'Posées entre deux vagues sur les emplacements libres, le long des couloirs. Elles tirent d’elles-mêmes, mais ne voient pas tout.',
        },
        {
          title: 'Le noyau',
          body: 'Le point blanc au cœur de l’ennemi encaisse trois fois plus. Un tir placé vaut dix tirs lâchés.',
        },
        {
          title: 'L’arrivée',
          body: 'Les vagues entrent par le haut de l’écran. Cent vagues, dix secteurs, et le Léviathan au bout.',
        },
      ],
    },
    {
      id: 'privacy',
      kicker: 'Vie privée',
      title: 'Aucun compte à créer, rien à configurer',
      body: 'Le jeu se joue hors ligne et votre progression — record, fragments, modules, réglages — reste sur votre appareil. Hold Fire est gratuit et financé par la publicité : à partir de la quatrième partie, une annonce peut s’afficher toutes les cinq vagues repoussées, entre deux vagues, le jeu en pause — jamais au milieu d’une vague —, et une autre en revenant à l’accueil, au plus une fois toutes les deux parties. Les deux vidéos récompensées restent à votre choix : reprendre la vague où vous êtes tombé, ou doubler vos fragments en fin de partie. Regarder une annonce ne rend jamais votre canon plus fort. Des statistiques de partie et les rapports de plantage sont envoyés à Firebase (Google) pour équilibrer le jeu et corriger les erreurs.',
    },
    {
      id: 'faq',
      kicker: 'Questions fréquentes',
      title: 'Hold Fire, en pratique',
    },
  ],

  faq: [
    {
      question: 'Qu’est-ce que Hold Fire ?',
      answer:
        'Hold Fire est un jeu de tower defense pour iPhone et Android, édité par AppCraft31, studio indépendant de Toulouse. Sa particularité : en plus des tourelles, vous pilotez un canon. En maintenant le doigt sur l’écran, il vise, chauffe et tire ; viser le noyau blanc des ennemis fait trois fois plus de dégâts, et la surchauffe oblige à doser ses tirs. Entre deux vagues, une phase de construction permet de poser cinq types de tourelles — gatling, mortier, DCA, tesla, missiles — le long des couloirs. La campagne compte cent vagues réparties en dix secteurs, vingt-deux ennemis dont dix boss, jusqu’au Léviathan. Après chaque boss, un pacte change les règles de la partie, et les fragments gagnés achètent dix-sept modules permanents. Le jeu s’adresse aux amateurs de stratégie qui veulent aussi de l’adresse. Il se joue hors ligne, sans compte, en cinq langues. Hold Fire est gratuit et financé par la publicité, sans achat intégré.',
    },
    {
      question: 'Hold Fire est-il gratuit ?',
      answer:
        'Oui. Hold Fire est gratuit sur l’App Store et Google Play, et ne propose aucun achat intégré : tout se débloque en jouant.',
    },
    {
      question: 'Y a-t-il de la publicité dans Hold Fire ?',
      answer:
        'Oui, Hold Fire est financé par la publicité. À partir de la quatrième partie, une annonce peut s’afficher entre deux vagues, le jeu en pause, jamais au milieu d’une vague, et une autre en revenant à l’accueil ; deux vidéos facultatives permettent de reprendre la vague perdue ou de doubler vos fragments.',
    },
    {
      question: 'Peut-on jouer à Hold Fire hors ligne ?',
      answer:
        'Oui. Hold Fire se joue sans connexion, et votre progression reste sur l’appareil. Le réseau ne sert qu’à la publicité et à l’envoi de statistiques et de rapports de plantage.',
    },
    {
      question: 'Faut-il créer un compte pour jouer à Hold Fire ?',
      answer:
        'Non. Hold Fire ne demande aucune inscription : record, fragments, modules et réglages sont enregistrés sur votre appareil.',
    },
    {
      question: 'Sur quels appareils et en quelles langues peut-on jouer à Hold Fire ?',
      answer:
        'Hold Fire est disponible sur iPhone (App Store) et sur Android (Google Play), en français, anglais, espagnol, japonais et coréen.',
    },
  ],

  cta: {
    title: 'La première vague vous attend',
    body: 'La version 3.0 reconstruit Hold Fire sur un nouveau moteur, avec son identité néon, une bande-son qui suit la partie — construction, vague, boss —, des cartes à choisir entre les vagues, des grades et une caisse chaque jour. Hold Fire est disponible sur l’App Store et Google Play, en français, anglais, espagnol, japonais et coréen.',
  },

  meta: {
    title: 'Hold Fire — tower defense et tir manuel, en cent vagues',
    description:
      'Un tower defense où c’est vous qui tirez : visez au doigt, posez cinq types de tourelles entre les vagues et tenez cent vagues jusqu’au Léviathan. Hors ligne, sans compte.',
  },

  chips: [],
};

const en: AppCopy = {
  tagline: 'Tower defense & manual fire · iOS and Android',

  headline: {
    lead: 'The turrets hold the lane.',
    highlight: 'The rest is on you.',
  },

  intro:
    'A tower defense where you also do the shooting. Hold your finger down and the cannon aims, heats up and fires. Between waves a build window opens and you place your turrets. Then the next wave comes down the lanes, and you have to deal yourself with what the turrets cannot see: the jammer they ignore, the runner too fast for them, the flyer no mortar will ever catch.',

  stats: [
    { value: '100', label: 'waves' },
    { value: '10', label: 'sectors' },
    { value: '22', label: 'enemies' },
    { value: '5', label: 'turrets' },
    { value: '12', label: 'pacts' },
    { value: '17', label: 'modules' },
  ],

  sections: [
    {
      id: 'how-it-plays',
      kicker: 'How it plays',
      title: 'You decide when to fire',
      body: 'Each wave brings something your turrets cannot handle on their own.',
      items: [
        {
          title: 'Cores',
          body: 'Every magenta enemy has a white dot at its heart, and that is what you aim for: it takes three times the damage, so a few well-placed shots do more than a long burst.',
        },
        {
          title: 'Overheating',
          body: 'The cannon heats up as long as you fire, so you have to pace your shots and know when to stop.',
        },
        {
          title: 'Ten bosses',
          body: 'Every ten levels bring a new enemy type, followed by a boss that takes what it just taught you to the extreme. The last one is the Leviathan.',
        },
        {
          title: 'Five turrets',
          body: 'Gatling, mortar, anti-air, tesla and missiles. None of them covers everything, so the line only holds if they work together. Every level gained changes their silhouette.',
        },
        {
          title: 'A pact after every boss',
          body: 'You are offered three bargains and sign one, which stays with you until the end of the run: more damage for less range, for example, or gold in exchange for hit points.',
        },
        {
          title: 'Every run counts',
          body: 'The waves you reach earn fragments, which buy permanent modules, so the next run starts higher.',
        },
      ],
    },
    {
      id: 'gallery-tilt',
      title: 'A hundred waves, in pictures',
    },
    {
      id: 'diagram',
      kicker: 'The field',
      title: 'A wave is coming. Here is what you see.',
      body: 'Enemies come down the lanes towards your base. Your turrets fire on their own; your cannon is waiting for you.',
      items: [
        {
          title: 'Your base',
          body: 'It has to stay standing: every enemy that reaches it costs you hit points.',
        },
        {
          title: 'Your cannon',
          body: 'Hold your finger down and it aims, heats up and fires. It is the only weapon you control.',
        },
        {
          title: 'Your turrets',
          body: 'Placed between waves on the free slots along the lanes. They fire by themselves, but they do not see everything.',
        },
        {
          title: 'The core',
          body: 'The white dot at the heart of the enemy takes three times the damage, which makes aimed shots far more effective than loose fire.',
        },
        {
          title: 'The entrance',
          body: 'Waves come in from the top of the screen. A hundred waves, ten sectors, and the Leviathan at the end.',
        },
      ],
    },
    {
      id: 'privacy',
      kicker: 'Privacy',
      title: 'No account to create, nothing to configure',
      body: 'The game runs offline and your progress (best score, fragments, modules, settings) stays on your device. Hold Fire is free and funded by advertising. From the fourth run on, an ad may appear every five waves held, between two waves with the game paused, never in the middle of a wave. Another may appear when you return to the home screen, at most once every two runs. The two rewarded videos are always your choice: resume the wave you fell on, or double your fragments at the end of a run. Watching an ad never makes your cannon stronger. Run statistics and crash reports are sent to Firebase (Google) to balance the game and fix errors.',
    },
    {
      id: 'faq',
      kicker: 'FAQ',
      title: 'Hold Fire, in practice',
    },
  ],

  faq: [
    {
      question: 'What is Hold Fire?',
      answer:
        'Hold Fire is a tower defense game for iPhone and Android, published by AppCraft31, an independent studio based in Toulouse, France. Besides placing turrets, you control a cannon yourself. Hold your finger on the screen and it aims, heats up and fires; hitting an enemy’s white core deals three times the damage, and overheating forces you to pace your shots. Between waves, a build phase lets you place five types of turret (gatling, mortar, anti-air, tesla, missiles) along the lanes. The campaign spans a hundred waves across ten sectors, with twenty-two enemies including ten bosses, up to the Leviathan. After each boss, a pact changes the rules of the run, and the fragments you earn buy seventeen permanent modules. The game is aimed at strategy fans who also want a test of skill. It plays offline, with no account, in five languages. Hold Fire is free and funded by advertising, with no in-app purchases.',
    },
    {
      question: 'Is Hold Fire free?',
      answer:
        'Yes. Hold Fire is free on the App Store and Google Play, with no in-app purchases: everything is unlocked by playing.',
    },
    {
      question: 'Are there ads in Hold Fire?',
      answer:
        'Yes, Hold Fire is funded by advertising. From the fourth run on, an ad may appear between two waves, with the game paused, never in the middle of a wave, and another when you return to the home screen; two optional videos let you resume the wave you lost or double your fragments.',
    },
    {
      question: 'Can I play Hold Fire offline?',
      answer:
        'Yes. Hold Fire plays with no connection, and your progress stays on the device. The network is only used for ads and for sending statistics and crash reports.',
    },
    {
      question: 'Do I need an account to play Hold Fire?',
      answer:
        'No. Hold Fire requires no sign-up: best score, fragments, modules and settings are saved on your device.',
    },
    {
      question: 'Which devices and languages is Hold Fire available in?',
      answer:
        'Hold Fire is available on iPhone (App Store) and Android (Google Play), in French, English, Spanish, Japanese and Korean.',
    },
  ],

  cta: {
    title: 'The first wave is waiting',
    body: 'Version 3.0 rebuilds Hold Fire on a new engine, with its neon identity, a soundtrack that changes with each phase of the run (build, wave, boss), cards to pick between waves, grades and a crate every day. Hold Fire is available on the App Store and Google Play, in French, English, Spanish, Japanese and Korean.',
  },

  meta: {
    title: 'Hold Fire — tower defense and manual fire, across a hundred waves',
    description:
      'A tower defense where you pull the trigger: aim with your finger, place five kinds of turrets between waves and hold a hundred waves up to the Leviathan. Offline, no account.',
  },

  chips: [],
};

export const pageCopy: Partial<Record<Lang, AppCopy>> = { fr, en };
