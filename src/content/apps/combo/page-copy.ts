import type { AppCopy, Lang } from '@/lib/types';

/**
 * Textes repris de l'ancienne page `apps/combo.html`.
 * Le produit s'appelle SquareLink ; son slug d'URL, `combo`, est historique et
 * figé par les fiches store.
 *
 * Revus le 3 décembre 2026 pour la 3.0.0 Unity en ligne (28 novembre 2026,
 * iPhone et iPad : `iOSTargetDevice.iPhoneAndiPad` dans
 * `~/StudioProjects/AppStore/squareLink/unity/Assets/Editor/ProjectSetup.cs`) :
 * barème ×10 (100/500/2 000/5 000, `Core/Model/GameplayTuning.cs`), jauge de
 * chaleur jusqu'à ×5 en Infini (d'où le retrait du « ×3 maximum »), 100 niveaux
 * Voyage (`Resources/Data/travel_levels.json`), 3 indices en Infini plus un par
 * vidéo (`Core/Session/GameController.cs`), achats « removeads » et
 * « cosmetics.pack » (`Core/Purchases/PurchasesState.cs`), fr et en.
 */
const fr: AppCopy = {
  tagline: 'Tuiles & combos · inspiré du triomino · iPhone et iPad',

  headline: {
    lead: 'Pose, encastre,',
    highlight: 'enchaîne.',
  },

  intro:
    'SQUARELINK est un puzzle de tuiles à quatre faces. Place chaque tuile pour que ses chiffres correspondent à ceux des voisines. Plus tu connectes de côtés d’un seul coup, plus le combo monte — et le multiplicateur s’enchaîne.',

  stats: [
    { value: '100', label: 'niveaux en mode Voyage' },
    { value: '+5 000', label: 'l’encastrement parfait' },
    { value: '3', label: 'indications par partie en Infini' },
    { value: '4', label: 'faces par tuile' },
  ],

  sections: [
    {
      id: 'how-it-plays',
      kicker: 'Fonctionnalités',
      title: 'Une mécanique simple, un univers tout doux',
      body: 'Le gameplay du triomino transposé en quatre faces, animé d’effets pastel, et calibré pour des sessions de trois minutes comme des soirées entières.',
      items: [
        {
          title: 'Combos et multiplicateurs',
          body: '1 côté = 100 points. 2 côtés = 500. 3 côtés = 2 000, et la pose suivante est ×2. Encastrement parfait sur 4 côtés ? +5 000 et ×3.',
        },
        {
          title: 'Design pastel',
          body: 'Palette douce (pêche, menthe, lavande, blush, beurre), animations souples, mode sombre adapté pour les sessions du soir.',
        },
        {
          title: 'Aide intelligente',
          body: 'Trois indications par partie en mode infini, et une supplémentaire en regardant une vidéo bonus.',
        },
        {
          title: 'Haptiques fines',
          body: 'Chaque pose, chaque combo et chaque encastrement parfait est ponctué d’une vibration discrète — et de confettis pastel.',
        },
        {
          title: 'Classement mondial',
          body: 'Ton meilleur score du mode Infini et ton niveau, comparés à ceux des autres joueurs, sous un pseudo anonyme.',
        },
        {
          title: 'Mode sombre',
          body: 'La même palette, en version nuit, pour jouer sans se brûler les yeux.',
        },
      ],
    },
    {
      id: 'gallery-device',
      title: 'En jeu',
    },
    {
      id: 'privacy',
      kicker: 'Vie privée',
      title: 'Ce que SquareLink enregistre',
      body: 'Ta progression et tes réglages restent sur l’appareil ; seuls ton meilleur score et ton niveau partent au classement, sous un pseudo anonyme, avec des statistiques d’usage. Le jeu est gratuit et intègre de la publicité, dont une vidéo bonus facultative. Le détail figure dans la politique de confidentialité.',
    },
    {
      id: 'faq',
      kicker: 'Questions fréquentes',
      title: 'SquareLink, en pratique',
    },
  ],

  faq: [
    {
      question: 'Qu’est-ce que SquareLink ?',
      answer:
        'SquareLink est un jeu de réflexion de pose de tuiles pour iPhone et iPad, édité par AppCraft31, studio indépendant de Toulouse. Il reprend l’idée du domino et du triomino avec des tuiles carrées : chacune porte un chiffre sur ses quatre côtés, et on la tourne puis on la pose sur le plateau pour que tous les côtés en contact portent le même chiffre. Plus une pose raccorde de côtés, plus elle rapporte : un encastrement parfait sur les quatre côtés vaut 5 000 points et triple le coup suivant. Le jeu propose quatre modes : Voyage et ses 100 niveaux à objectifs, Infini avec son classement mondial, un défi du jour identique pour tous, et Duel contre le carré vert, un adversaire à trois niveaux de difficulté. Il est gratuit, avec de la publicité et deux achats intégrés facultatifs : la suppression des publicités et un pack de cosmétiques. Il est en français et en anglais, et se joue hors ligne, sauf le classement.',
    },
    {
      question: 'SquareLink est-il gratuit ?',
      answer:
        'Oui. SquareLink est gratuit sur iPhone et iPad. Il contient de la publicité et deux achats intégrés facultatifs : la suppression des publicités et un pack de cosmétiques.',
    },
    {
      question: 'Comment marque-t-on des points dans SquareLink ?',
      answer:
        'Dans SquareLink, une pose rapporte 100 points pour un côté raccordé, 500 pour deux, 2 000 pour trois et 5 000 pour un encastrement parfait. Trois côtés doublent le coup suivant, quatre le triplent ; piocher coûte 100 points et casse la série.',
    },
    {
      question: 'Peut-on jouer à SquareLink hors ligne ?',
      answer:
        'Oui. SquareLink se joue hors ligne, Duel compris ; seul le classement mondial demande une connexion.',
    },
    {
      question: 'Faut-il un compte pour le classement de SquareLink ?',
      answer:
        'Non. Le classement mondial de SquareLink compare ton meilleur score du mode Infini et ton niveau à ceux des autres joueurs, sous un pseudo anonyme, sans inscription.',
    },
  ],

  cta: {
    title: 'Une tuile, puis une autre',
    body: 'SquareLink est disponible gratuitement sur l’App Store.',
  },

  meta: {
    title: 'SquareLink — tuiles & combos, inspiré du triomino',
    description:
      'Un puzzle de tuiles à quatre faces : fais correspondre les chiffres avec les voisines, enchaîne les combos et vise l’encastrement parfait à +5 000 points.',
  },

  chips: [],
};

const en: AppCopy = {
  tagline: 'Tiles & combos · triomino-inspired · iPhone and iPad',

  headline: {
    lead: 'Match the numbers,',
    highlight: 'chain the combos.',
  },

  intro:
    'SQUARELINK is a four-sided tile puzzle. Place each tile so its numbers match its neighbours’. The more sides you connect in a single move, the bigger the combo, and a multiplier carries over to your next move.',

  stats: [
    { value: '100', label: 'levels in Travel mode' },
    { value: '+5,000', label: 'the perfect fit' },
    { value: '3', label: 'hints per game in Infinite' },
    { value: '4', label: 'sides per tile' },
  ],

  sections: [
    {
      id: 'how-it-plays',
      kicker: 'Features',
      title: 'Simple rules, soft pastel visuals',
      body: 'Triomino gameplay adapted to four-sided tiles, with pastel effects. A session can last three minutes or a whole evening.',
      items: [
        {
          title: 'Combos and multipliers',
          body: '1 side = 100 points. 2 sides = 500. 3 sides = 2,000, and the next placement is ×2. A perfect fit on all 4 sides? +5,000 and ×3.',
        },
        {
          title: 'Pastel design',
          body: 'A soft palette (peach, mint, lavender, blush, butter), springy animations, and a dark mode suited to evening sessions.',
        },
        {
          title: 'Hints',
          body: 'Three hints per game in Infinite mode, plus one more if you watch a bonus video.',
        },
        {
          title: 'Fine haptics',
          body: 'Each placement, combo and perfect fit triggers a light vibration and a burst of pastel confetti.',
        },
        {
          title: 'Global leaderboard',
          body: 'Your best Infinite mode score and your level, measured against other players, under an anonymous nickname.',
        },
        {
          title: 'Dark mode',
          body: 'The same palette in a night version, easier on the eyes when you play late.',
        },
      ],
    },
    {
      id: 'gallery-device',
      title: 'In play',
    },
    {
      id: 'privacy',
      kicker: 'Privacy',
      title: 'What SquareLink stores',
      body: 'Your progress and settings stay on the device; only your best score and level go to the leaderboard, under an anonymous nickname, along with usage statistics. The game is free and includes advertising, with an optional bonus video. The details are in the privacy policy.',
    },
    {
      id: 'faq',
      kicker: 'FAQ',
      title: 'SquareLink, in practice',
    },
  ],

  faq: [
    {
      question: 'What is SquareLink?',
      answer:
        'SquareLink is a tile-placing puzzle game for iPhone and iPad, published by AppCraft31, an independent studio based in Toulouse, France. It takes the idea of dominoes and triominoes to square tiles: each one carries a number on all four sides, and you rotate it and place it on the board so that every touching side shows the same number. The more sides a placement connects, the more it scores: a perfect fit on all four sides is worth 5,000 points and triples your next move. The game has four modes: Travel, with its 100 levels and goals, Infinite with its global leaderboard, a daily challenge that is the same for everyone, and Duel against the green square, an opponent with three difficulty levels. It is free, with advertising and two optional in-app purchases: ad removal and a cosmetics pack. It is in English and French, and plays offline, except for the leaderboard.',
    },
    {
      question: 'Is SquareLink free?',
      answer:
        'Yes. SquareLink is free on iPhone and iPad. It includes advertising and two optional in-app purchases: ad removal and a cosmetics pack.',
    },
    {
      question: 'How do you score points in SquareLink?',
      answer:
        'In SquareLink, a placement earns 100 points for one connected side, 500 for two, 2,000 for three and 5,000 for a perfect fit. Three sides double your next move, four triple it; drawing a tile costs 100 points and breaks your streak.',
    },
    {
      question: 'Can you play SquareLink offline?',
      answer:
        'Yes. SquareLink plays offline, Duel included; only the global leaderboard needs a connection.',
    },
    {
      question: 'Do you need an account for the SquareLink leaderboard?',
      answer:
        'No. The SquareLink global leaderboard compares your best Infinite mode score and your level with other players’, under an anonymous nickname, with no sign-up.',
    },
  ],

  cta: {
    title: 'One tile, then another',
    body: 'SquareLink is available free on the App Store.',
  },

  meta: {
    title: 'SquareLink — tiles & combos, inspired by triominoes',
    description:
      'A four-sided tile puzzle: match the numbers with the neighbours, chain combos and aim for the perfect fit worth +5,000 points.',
  },

  chips: [],
};

export const pageCopy: Partial<Record<Lang, AppCopy>> = { fr, en };
