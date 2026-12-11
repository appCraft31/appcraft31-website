import type { AppCopy, Lang } from '@/lib/types';

/**
 * Textes repris de l'ancienne page `apps/graviwords.html`, relus le
 * 3 décembre 2026 dans la 3.0 Unity publiée (`~/StudioProjects/AppStore/GraviWord`,
 * branche `feat/unity-pubs`) : iOS 17 iPhone et iPad, Android 8+
 * (`ProjectSettings.asset`), mots de trois lettres au moins
 * (`GameConfig.MinWordLength`), blocs tenus dans leur colonne
 * (`BoardPhysics.cs`), classements Unity anonymes et Game Center réduit aux
 * succès (`IPlatform.cs`, `docs/CLASSEMENTS.md`), vidéo récompensée
 * (5 par jour pour des pièces) et interstitiel toutes les deux parties
 * (`GameConfig.CoinAdsPerDay`, `InterstitialEveryGames`), trois paquets de
 * pièces (`Achievements.cs`), pas d'achat qui retire la publicité.
 */
const fr: AppCopy = {
  tagline: 'Puzzle de mots arcade rétro · iPhone, iPad et Android',

  headline: {
    lead: 'Les lettres tombent.',
    highlight: 'Trace des mots, fais tout exploser.',
  },

  intro:
    'Le puzzle de mots arcade rétro. Les lettres tombent et s’empilent : trace des mots pour les faire exploser… avant que la pile ne déborde. Un jeu de mots nerveux qui mêle réflexion, physique et adrénaline arcade.',

  stats: [
    { value: '7', label: 'pouvoirs' },
    { value: '8', label: 'directions de tracé' },
    { value: '3 s', label: 'avant le game over' },
    { value: '2', label: 'langues' },
  ],

  sections: [
    {
      id: 'how-it-plays',
      kicker: 'Comment jouer',
      title: 'Simple à prendre en main, difficile à lâcher',
      items: [
        {
          title: '01 · Trace',
          body: 'Pose le doigt sur une lettre et glisse vers les voisines pour former un mot d’au moins trois lettres. Bleu = en cours, vert = validé, rouge = introuvable.',
        },
        {
          title: '02 · Fais exploser',
          body: 'Relâche sur un mot vert : les blocs explosent, la pile s’effondre et tu marques des points.',
        },
        {
          title: '03 · Ne déborde pas',
          body: 'Empêche la pile de franchir la ligne rouge plus de trois secondes, sinon c’est game over.',
        },
        {
          title: 'Physique des blocs',
          body: 'Les lettres tombent et s’empilent, chacune dans sa colonne. Valide un mot, la pile s’effondre en combos.',
        },
        {
          title: 'Sept pouvoirs',
          body: 'Marteau, bombe, gel, mélange, joker, balayage, déplacement — déclenchés par une jauge d’énergie.',
        },
        {
          title: 'Classements en ligne',
          body: 'Ton record et ton score du défi du jour partent aux classements en ligne, sans compte à créer. Sur iPhone et iPad, Game Center garde tes succès.',
        },
      ],
    },
    {
      id: 'gallery-tilt',
      title: 'En jeu',
    },
    {
      id: 'privacy',
      kicker: 'Vie privée',
      title: 'Ce que GraviWords enregistre',
      body: 'Ta progression, tes pièces et tes pouvoirs sont enregistrés sur l’appareil. Ton record et tes scores du défi partent aux classements en ligne de Unity, sous un compte anonyme ; sur iPhone et iPad, tes succès vont à Game Center. Google et Unity reçoivent des données publicitaires, et Google des statistiques de jeu sur iOS. Le détail des SDK intégrés figure dans la politique de confidentialité.',
    },
    {
      id: 'faq',
      kicker: 'Questions fréquentes',
      title: 'GraviWords, en pratique',
    },
  ],

  faq: [
    {
      question: 'Qu’est-ce que GraviWords ?',
      answer:
        'GraviWords est un puzzle de mots de style arcade rétro pour iPhone, iPad et Android, édité par AppCraft31, studio indépendant de Toulouse. Des blocs-lettres tombent et s’empilent ; on trace un mot d’au moins trois lettres en glissant le doigt entre lettres voisines, dans huit directions, et ses blocs explosent, ce qui fait s’effondrer la pile. La partie s’arrête quand la pile dépasse la ligne rouge plus de trois secondes. Sept pouvoirs — marteau, bombe, gel, mélange, joker, balayage, déplacement — se déclenchent grâce à une jauge d’énergie, et les pièces gagnées en jouant s’échangent dans une boutique. S’y ajoutent un défi du jour, le même pour tous, et des classements en ligne sans compte à créer. Le jeu, en français et en anglais, s’adresse aux amateurs de mots qui aiment aussi la vitesse. GraviWords est gratuit, financé par la publicité, avec des paquets de pièces en achat intégré.',
    },
    {
      question: 'GraviWords est-il gratuit ?',
      answer:
        'Oui. GraviWords est gratuit à télécharger sur l’App Store et Google Play. Les achats intégrés sont des paquets de pièces, facultatifs : les pièces se gagnent aussi en jouant.',
    },
    {
      question: 'Y a-t-il de la publicité dans GraviWords ?',
      answer:
        'Oui. GraviWords affiche une annonce plein écran toutes les deux parties. Les vidéos récompensées sont facultatives : jusqu’à cinq par jour pour gagner des pièces, et une pour être sauvé en fin de partie.',
    },
    {
      question: 'Peut-on jouer à GraviWords hors ligne ?',
      answer:
        'Oui. Les parties de GraviWords se jouent sans connexion ; vos scores attendent sur l’appareil et partent aux classements quand le réseau revient.',
    },
    {
      question: 'Faut-il créer un compte pour jouer à GraviWords ?',
      answer:
        'Non. GraviWords ne demande ni inscription, ni e-mail, ni mot de passe. Les classements utilisent un compte anonyme avec un pseudo tiré au hasard, que vous pouvez supprimer depuis les réglages du jeu.',
    },
    {
      question: 'Quels mots sont acceptés dans GraviWords ?',
      answer:
        'GraviWords accepte les mots d’au moins trois lettres, en français ou en anglais selon la langue du jeu. Un mot en cours s’affiche en bleu, en vert s’il est valide, en rouge s’il est introuvable.',
    },
  ],

  cta: {
    title: 'La pile monte',
    body: 'GraviWords est disponible sur l’App Store et Google Play, en français et en anglais.',
  },

  meta: {
    title: 'GraviWords — le puzzle de mots arcade rétro',
    description:
      'Les lettres tombent et s’empilent : trace des mots dans huit directions pour les faire exploser avant que la pile ne déborde. Sept pouvoirs, défi du jour, boutique et classements en ligne.',
  },

  chips: [],
};

const en: AppCopy = {
  tagline: 'Retro arcade word puzzle · iPhone, iPad and Android',

  headline: {
    lead: 'The letters are falling.',
    highlight: 'Trace words, blow it all up.',
  },

  intro:
    'A retro arcade word puzzle. Letters fall and stack up, and you trace words to blow them apart before the pile overflows, so you have to think of words while the blocks keep coming down.',

  stats: [
    { value: '7', label: 'powers' },
    { value: '8', label: 'tracing directions' },
    { value: '3 s', label: 'before game over' },
    { value: '2', label: 'languages' },
  ],

  sections: [
    {
      id: 'how-it-plays',
      kicker: 'How to play',
      title: 'Easy to pick up, hard to put down',
      items: [
        {
          title: '01 · Trace',
          body: 'Put your finger on a letter and slide to its neighbours to build a word of at least three letters. Blue = in progress, green = valid, red = not a word.',
        },
        {
          title: '02 · Blow it up',
          body: 'Release on a green word: the blocks explode, the pile collapses and you score.',
        },
        {
          title: '03 · Do not overflow',
          body: 'Keep the pile from crossing the red line for more than three seconds, or it is game over.',
        },
        {
          title: 'Block physics',
          body: 'Letters fall and stack, each in its own column. Validate a word and the pile collapses into combos.',
        },
        {
          title: 'Seven powers',
          body: 'Hammer, bomb, freeze, shuffle, joker, sweep and move. An energy gauge sets them off.',
        },
        {
          title: 'Online leaderboards',
          body: 'Your best score and your daily challenge score go to the online leaderboards, with no account to create. On iPhone and iPad, Game Center keeps your achievements.',
        },
      ],
    },
    {
      id: 'gallery-tilt',
      title: 'In play',
    },
    {
      id: 'privacy',
      kicker: 'Privacy',
      title: 'What GraviWords stores',
      body: 'Your progress, coins and powers are saved on the device. Your best score and daily challenge scores go to Unity’s online leaderboards, under an anonymous account; on iPhone and iPad, your achievements go to Game Center. Google and Unity receive advertising data, and Google receives gameplay statistics on iOS. The full list of included SDKs is in the privacy policy.',
    },
    {
      id: 'faq',
      kicker: 'FAQ',
      title: 'GraviWords, in practice',
    },
  ],

  faq: [
    {
      question: 'What is GraviWords?',
      answer:
        'GraviWords is a retro arcade-style word puzzle for iPhone, iPad and Android, published by AppCraft31, an independent studio based in Toulouse, France. Letter blocks fall and stack up; you trace a word of at least three letters by sliding your finger between neighbouring letters, in eight directions, and its blocks explode, making the pile collapse. The game ends when the pile stays above the red line for more than three seconds. Seven powers (hammer, bomb, freeze, shuffle, joker, sweep, move) are triggered by an energy gauge, and the coins you earn while playing are spent in a shop. There is also a daily challenge, the same for everyone, and online leaderboards with no account to create. The game, in French and English, is aimed at word lovers who also enjoy speed. GraviWords is free and funded by advertising, with coin packs as in-app purchases.',
    },
    {
      question: 'Is GraviWords free?',
      answer:
        'Yes. GraviWords is free to download on the App Store and Google Play. The in-app purchases are optional coin packs: coins can also be earned by playing.',
    },
    {
      question: 'Are there ads in GraviWords?',
      answer:
        'Yes. GraviWords shows a full-screen ad every two games. Rewarded videos are optional: up to five a day to earn coins, and one to be rescued at the end of a game.',
    },
    {
      question: 'Can I play GraviWords offline?',
      answer:
        'Yes. GraviWords games play with no connection; your scores wait on the device and are sent to the leaderboards when the network is back.',
    },
    {
      question: 'Do I need an account to play GraviWords?',
      answer:
        'No. GraviWords never asks for a sign-up, an email or a password. The leaderboards use an anonymous account with a random nickname, which you can delete from the game’s settings.',
    },
    {
      question: 'Which words does GraviWords accept?',
      answer:
        'GraviWords accepts words of at least three letters, in French or English depending on the game’s language. A word in progress shows in blue, green when valid, red when it is not a word.',
    },
  ],

  cta: {
    title: 'The pile is rising',
    body: 'GraviWords is available on the App Store and Google Play, in French and English.',
  },

  meta: {
    title: 'GraviWords — the retro arcade word puzzle',
    description:
      'Letters fall and stack up: trace words in eight directions to blow them apart before the pile overflows. Seven powers, a daily challenge, a shop and online leaderboards.',
  },

  chips: [],
};

export const pageCopy: Partial<Record<Lang, AppCopy>> = { fr, en };
