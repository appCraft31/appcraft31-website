/**
 * Guide Tectonic / Suguru (Zellige) : règles et techniques.
 *
 * Règles vérifiées dans le moteur du jeu (`public/play/zellige/js/engine.js` :
 * `MAX_REGION = 5`, voisinage à 8 cases dans `adjacencyOf`). Les exemples sont
 * contrôlés par `scripts/check-guides.mjs` : chiffres distincts et au plus
 * égaux à la taille du bloc, aucun chiffre identique en contact, diagonales
 * comprises.
 */

import type { Guide } from '@/lib/guides';

export const TECTONIC_RULES: Guide = {
  id: 'tectonic-rules',
  app: 'zellige',
  kind: 'article',
  slugs: { fr: 'regles-tectonic-suguru', en: 'tectonic-suguru-rules' },
  updated: '2026-12-11',
  related: ['takuzu-rules', 'takuzu-printable'],
  copy: {
    fr: {
      title: 'Règles du Tectonic (Suguru) : 2 règles et 4 techniques illustrées',
      description:
        'Les règles du Tectonic, aussi appelé Suguru, expliquées en deux phrases, puis quatre techniques de résolution illustrées par des grilles : bloc d’une case, dernier chiffre, voisinage et chiffre forcé.',
      kicker: 'Guide · Tectonic',
      short: 'Règles du Tectonic',
      h1: 'Règles du Tectonic (Suguru) et techniques de résolution',
      intro:
        'Le Tectonic — Suguru de son autre nom — est un casse-tête de chiffres sur une grille découpée en blocs d’une à cinq cases. Il se résout, comme le sudoku, par pure déduction : une grille bien faite a une seule solution. Mais ses règles tiennent en deux phrases.',
      sections: [
        {
          title: 'Les deux règles',
          blocks: [
            {
              kind: 'list',
              items: [
                'Un bloc de N cases contient chacun des chiffres de 1 à N, une seule fois : un bloc de trois cases reçoit 1, 2 et 3.',
                'Deux cases voisines ne portent jamais le même chiffre, y compris en diagonale — même si elles appartiennent à deux blocs différents.',
              ],
            },
            {
              kind: 'p',
              text: 'Les blocs comptent au plus cinq cases : les chiffres vont donc de 1 à 5. Les exemples ci-dessous montrent chaque technique sur un fragment de grille ; les traits épais séparent les blocs et la case déduite est mise en valeur.',
            },
          ],
        },
        {
          title: '1. Le bloc d’une case',
          blocks: [
            {
              kind: 'p',
              text: 'Un bloc d’une seule case ne peut contenir que 1. Posez-les tous en premier : chacun interdit aussitôt le 1 à ses huit voisines.',
            },
          ],
        },
        {
          title: '2. Le dernier chiffre d’un bloc',
          blocks: [
            {
              kind: 'p',
              text: 'Quand un bloc n’a plus qu’une case vide, elle reçoit le chiffre qui manque. C’est la déduction la plus fréquente en début de partie.',
            },
            {
              kind: 'tectonic',
              rows: ['13.', '24.'],
              regions: ['AAB', 'AAB'],
              deduced: [4],
              caption: 'Le bloc de quatre cases a déjà 1, 2 et 3 : la case vide est un 4.',
            },
          ],
        },
        {
          title: '3. Le voisinage : un chiffre chasse ses huit voisines',
          blocks: [
            {
              kind: 'p',
              text: 'Un chiffre posé interdit ce même chiffre dans les huit cases qui l’entourent. Pour placer le 1 d’un bloc, éliminez toutes ses cases qui touchent déjà un 1 : s’il n’en reste qu’une, c’est elle.',
            },
            {
              kind: 'tectonic',
              rows: ['1..', '..1'],
              regions: ['AAA', 'BBB'],
              deduced: [0],
              caption: 'Le 1 du bloc du bas touche deux cases du bloc du haut : le 1 du haut va dans la seule case libre, à gauche.',
            },
          ],
        },
        {
          title: '4. Le chiffre forcé : une seule place possible',
          blocks: [
            {
              kind: 'p',
              text: 'Prenez un chiffre manquant d’un bloc et cherchez toutes les cases où il pourrait aller. S’il n’y en a qu’une, il y va, même si cette case accepterait d’autres chiffres. Inversement, si une case n’accepte plus qu’un chiffre, posez-le.',
            },
            {
              kind: 'p',
              text: 'Quand deux cases d’un même bloc se disputent les deux mêmes chiffres, ces deux chiffres sont réservés : les autres cases du bloc ne peuvent plus les prendre. C’est le raisonnement des grandes grilles.',
            },
          ],
        },
        {
          title: 'Par où commencer une grille ?',
          blocks: [
            {
              kind: 'list',
              items: [
                'Posez les 1 des blocs d’une case, puis complétez les blocs presque pleins.',
                'Pour chaque chiffre posé, rayez mentalement ce chiffre autour de lui.',
                'Cherchez ensuite les petits blocs (deux ou trois cases) : leurs chiffres ont peu de places possibles.',
                'Notez les candidats dans les cases quand la grille grandit : c’est à ça que servent les notes de Zellige.',
              ],
            },
          ],
        },
        {
          title: 'D’où vient le jeu ?',
          blocks: [
            {
              kind: 'p',
              text: "Le Tectonic a été imaginé par l’auteur japonais Naoki Inaba, très prolifique inventeur de casse-têtes, qui l’a publié pour la première fois en 2001 sous le nom de ナンバーブロック (nanbā burokku, « blocs de chiffres »). Il circule depuis sous plusieurs noms selon les éditeurs : Suguru, Tectonic ou Number Blocks.",
              sources: [
                { label: 'Otto Janko, « Suguru »', url: 'https://www.janko.at/Raetsel/Suguru/index.htm' },
                { label: 'KrazyDad, « Suguru »', url: 'https://krazydad.com/suguru' },
              ],
            },
          ],
        },
      ],
      faq: [
        {
          question: 'Tectonic et Suguru, est-ce le même jeu ?',
          answer:
            'Oui : ce sont deux noms du même casse-tête, avec les mêmes règles. L’app Zellige et sa grille du jour en ligne en sont une version en carreaux de faïence.',
        },
        {
          question: 'Les diagonales comptent-elles ?',
          answer:
            'Oui. Deux cases qui se touchent par un coin sont voisines : elles ne peuvent pas porter le même chiffre.',
        },
        {
          question: 'Quelle est la différence avec le sudoku ?',
          answer:
            'Le sudoku impose les chiffres de 1 à 9 dans chaque ligne, colonne et carré. Le Tectonic n’a pas de contrainte de ligne : ce sont les blocs, de tailles différentes, et le voisinage qui portent toute la logique.',
        },
        {
          question: 'Où jouer au Tectonic gratuitement ?',
          answer:
            'Dans le navigateur, avec la grille du jour de Zellige, sans inscription ni téléchargement, ou sur iPhone, iPad et Android avec l’app Zellige, gratuite et financée par la publicité, dont le mode histoire va du 5×5 au 12×12.',
        },
      ],
      ctaTitle: 'À vous de jouer',
      ctaBody:
        'Une grille du jour vous attend dans le navigateur. L’app Zellige propose des grilles sans fin, du 5×5 au 12×12, avec notes, indices expliqués et thème sombre.',
    },
    en: {
      title: 'Tectonic (Suguru) rules: 2 rules and 4 solving techniques',
      description:
        'The rules of Tectonic, also called Suguru, in two sentences, then four solving techniques shown on example grids: one-cell blocks, the last digit, neighbours and the forced digit.',
      kicker: 'Guide · Tectonic',
      short: 'Tectonic rules',
      h1: 'Tectonic (Suguru) rules and solving techniques',
      intro:
        'Tectonic, also known as Suguru, is a number puzzle on a grid split into blocks of one to five cells. Like sudoku, it is solved by deduction alone, and a well-made grid has exactly one solution. Its rules, though, fit in two sentences.',
      sections: [
        {
          title: 'The two rules',
          blocks: [
            {
              kind: 'list',
              items: [
                'A block of N cells holds each digit from 1 to N exactly once: a three-cell block gets 1, 2 and 3.',
                'Two neighbouring cells never hold the same digit, diagonals included, even when they belong to different blocks.',
              ],
            },
            {
              kind: 'p',
              text: 'Blocks have at most five cells, so digits run from 1 to 5. The examples below show each technique on a piece of grid; thick lines separate the blocks and the deduced cell is highlighted.',
            },
          ],
        },
        {
          title: '1. The one-cell block',
          blocks: [
            {
              kind: 'p',
              text: 'A block of a single cell can only hold a 1. Place them all first: each one immediately rules out 1 in its eight neighbours.',
            },
          ],
        },
        {
          title: '2. The last digit of a block',
          blocks: [
            {
              kind: 'p',
              text: 'When a block has only one empty cell left, it takes the missing digit. It is the most common deduction early in a game.',
            },
            {
              kind: 'tectonic',
              rows: ['13.', '24.'],
              regions: ['AAB', 'AAB'],
              deduced: [4],
              caption: 'The four-cell block already has 1, 2 and 3: the empty cell is a 4.',
            },
          ],
        },
        {
          title: '3. Neighbours: a digit clears its eight surrounding cells',
          blocks: [
            {
              kind: 'p',
              text: 'A placed digit rules out that same digit in the eight cells around it. To place a block’s 1, cross out every cell that already touches a 1: if only one is left, that is the one.',
            },
            {
              kind: 'tectonic',
              rows: ['1..', '..1'],
              regions: ['AAA', 'BBB'],
              deduced: [0],
              caption: 'The 1 in the bottom block touches two cells of the top block, so the top block’s 1 goes in the only free cell, on the left.',
            },
          ],
        },
        {
          title: '4. The forced digit: only one place left',
          blocks: [
            {
              kind: 'p',
              text: 'Take a digit a block is missing and look for every cell it could go in. If there is only one, it goes there, even if that cell would accept other digits. Conversely, if a cell accepts only one digit, place it.',
            },
            {
              kind: 'p',
              text: 'When two cells of the same block compete for the same two digits, those digits are reserved: the other cells of the block can no longer hold them. Large grids often need this kind of reasoning.',
            },
          ],
        },
        {
          title: 'Where to start a grid',
          blocks: [
            {
              kind: 'list',
              items: [
                'Place the 1s of one-cell blocks, then finish the nearly full blocks.',
                'For each digit you place, cross that digit out around it in your head.',
                'Then look at small blocks (two or three cells): their digits have few possible places.',
                'Write candidates in the cells as grids get bigger: that is what Zellige’s notes are for.',
              ],
            },
          ],
        },
        {
          title: 'Where the puzzle comes from',
          blocks: [
            {
              kind: 'p',
              text: "Tectonic was devised by the Japanese puzzle author Naoki Inaba, a prolific inventor of logic puzzles, who first published it in 2001 under the name ナンバーブロック (nanbā burokku, “number blocks”). It has since travelled under several names depending on the publisher: Suguru, Tectonic or Number Blocks.",
              sources: [
                { label: 'Otto Janko, “Suguru”', url: 'https://www.janko.at/Raetsel/Suguru/index.htm' },
                { label: 'KrazyDad, “Suguru”', url: 'https://krazydad.com/suguru' },
              ],
            },
          ],
        },
      ],
      faq: [
        {
          question: 'Are Tectonic and Suguru the same game?',
          answer:
            'Yes: they are two names for the same puzzle, with the same rules. The Zellige app and its online daily grid present it as glazed tiles.',
        },
        {
          question: 'Do diagonals count?',
          answer: 'Yes. Two cells that touch at a corner are neighbours: they cannot hold the same digit.',
        },
        {
          question: 'How is it different from sudoku?',
          answer:
            'Sudoku requires the digits 1 to 9 in every row, column and box. Tectonic has no row constraint: the blocks, of different sizes, and the neighbour rule carry all the logic.',
        },
        {
          question: 'Where can I play Tectonic for free?',
          answer:
            'In your browser, with the Zellige daily grid (no sign-up, nothing to download), or on iPhone, iPad and Android with the Zellige app. The app is free, funded by ads, and its story mode goes from 5×5 to 12×12.',
        },
      ],
      ctaTitle: 'Your turn',
      ctaBody:
        'A daily grid is waiting in your browser. The Zellige app offers endless grids from 5×5 to 12×12, with notes, explained hints and a dark theme.',
    },
  },
};
