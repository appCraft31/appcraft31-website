/**
 * Guides Takuzu (Binero) : règles et techniques, grilles à imprimer.
 *
 * Les exemples sont de vraies positions de 6 cases de large ; leur cohérence
 * (pas de triplet, pas plus de trois 0 ou trois 1 par ligne, déductions
 * forcées) est contrôlée par `scripts/check-guides.mjs`. Les faits sur
 * l'app (tailles 6×6 à 14×14, trois défis par jour, grille 10×10 en ligne)
 * sont ceux de `content/apps/binero/page-copy.ts` et du jeu web.
 */

import type { Guide } from '@/lib/guides';

export const TAKUZU_RULES: Guide = {
  id: 'takuzu-rules',
  app: 'binero',
  kind: 'article',
  slugs: { fr: 'regles-du-takuzu', en: 'takuzu-rules' },
  updated: '2026-12-11',
  related: ['takuzu-printable', 'tectonic-rules'],
  copy: {
    fr: {
      title: 'Règles du Takuzu : 3 règles et 5 techniques illustrées',
      description:
        'Les règles du Takuzu (Binairo, sudoku binaire) expliquées simplement, puis cinq techniques de résolution avec des exemples de grilles : paires, écart, comptage, dernier chiffre et lignes uniques.',
      kicker: 'Guide · Takuzu',
      short: 'Règles du Takuzu',
      h1: 'Règles du Takuzu et techniques de résolution',
      intro:
        'Le Takuzu se joue sur une grille carrée de taille paire, à remplir de 0 et de 1. Il porte plusieurs noms — Binairo, Binero, sudoku binaire, Tic-Tac-Logic, 0h h1 — mais les règles sont toujours les mêmes, et une bonne grille a une solution unique : on ne devine jamais, on déduit.',
      sections: [
        {
          title: 'Les trois règles',
          blocks: [
            {
              kind: 'list',
              items: [
                'Jamais trois chiffres identiques à la suite : pas de 000 ni de 111, ni en ligne ni en colonne.',
                'Autant de 0 que de 1 sur chaque ligne et sur chaque colonne : trois de chaque dans une 6×6, cinq dans une 10×10.',
                'Toutes les lignes sont différentes entre elles, et toutes les colonnes aussi.',
              ],
            },
            {
              kind: 'p',
              text: 'C’est tout. Les cinq techniques ci-dessous découlent directement de ces trois règles : chacune est illustrée par une ligne de grille 6×6, la case déduite étant mise en valeur.',
            },
          ],
        },
        {
          title: '1. Les paires : un double appelle l’autre chiffre',
          blocks: [
            {
              kind: 'p',
              text: 'Deux chiffres identiques côte à côte sont forcément encadrés par l’autre chiffre, sinon on formerait un triplet. Repérez d’abord tous les 00 et les 11 de la grille : c’est la technique la plus rentable.',
            },
            { kind: 'takuzu', rows: ['.1001.'], deduced: [1, 4], caption: 'La paire 00 impose un 1 de chaque côté.' },
          ],
        },
        {
          title: '2. L’écart : entre deux chiffres pareils',
          blocks: [
            {
              kind: 'p',
              text: 'Quand deux chiffres identiques sont séparés par une seule case vide, cette case prend l’autre chiffre : sinon, les trois cases formeraient un triplet.',
            },
            { kind: 'takuzu', rows: ['010...'], deduced: [1], caption: '0 · 0 : la case du milieu ne peut être qu’un 1.' },
          ],
        },
        {
          title: '3. Le comptage : la ligne a son compte',
          blocks: [
            {
              kind: 'p',
              text: 'Dès qu’une ligne ou une colonne contient la moitié de ses 0, toutes ses cases vides sont des 1 — et inversement. Dans une 6×6, trois 0 suffisent.',
            },
            { kind: 'takuzu', rows: ['011010'], deduced: [1, 4], caption: 'Trois 0 sont déjà placés : les deux cases restantes sont des 1.' },
          ],
        },
        {
          title: '4. Le dernier chiffre : où ne peut-il pas aller ?',
          blocks: [
            {
              kind: 'p',
              text: 'S’il ne reste qu’un 0 à placer dans une ligne, essayez-le mentalement dans chaque case vide. S’il laisse trois 1 côte à côte quelque part, il ne va pas là. Cette technique débloque la plupart des grilles moyennes.',
            },
            {
              kind: 'takuzu',
              rows: ['01..10'],
              deduced: [1],
              caption: 'Il manque un 0 et deux 1. Un 0 en deuxième case donnerait 0 0 1 1 1 0 : la deuxième case est donc un 1.',
            },
          ],
        },
        {
          title: '5. Les lignes uniques : ne pas recopier une voisine',
          blocks: [
            {
              kind: 'p',
              text: 'Quand une ligne n’a plus que deux cases vides, un 0 et un 1 à placer, et qu’une ligne déjà complète lui ressemble partout ailleurs, la disposition qui la recopierait est interdite. Il ne reste que l’autre. La même chose vaut pour les colonnes ; c’est la technique des grilles difficiles.',
            },
            {
              kind: 'takuzu',
              rows: ['011010', '010011'],
              deduced: [8, 11],
              caption: 'Mettre 1 puis 0 dans la seconde ligne recopierait la première : c’est donc 0 puis 1.',
            },
          ],
        },
        {
          title: 'Par où commencer une grille ?',
          blocks: [
            {
              kind: 'list',
              items: [
                'Balayez toute la grille à la recherche de paires et d’écarts, lignes puis colonnes, et recommencez tant que ça avance.',
                'Comptez ensuite les lignes et colonnes les plus remplies.',
                'Quand plus rien ne bouge, passez au dernier chiffre, puis aux lignes uniques.',
                'Chaque case posée en débloque souvent d’autres dans sa colonne : revenez-y aussitôt.',
              ],
            },
          ],
        },
        {
          title: 'D’où vient le jeu ?',
          blocks: [
            {
              kind: 'p',
              text: "Le jeu a deux origines, apparues à peu près en même temps. Sous le nom de Binairo, il a été créé par les Belges Peter De Schepper et Frank Coussement, qui l’ont publié pour la première fois à l’été 2009 dans le plus grand quotidien de Belgique. De son côté, l’Italien Adolfo Zanellati a inventé le Tohu wa Vohu, sur le même principe. Takuzu, Binero ou sudoku binaire sont d’autres noms donnés depuis au même casse-tête.",
              sources: [
                { label: 'PeterFrank, « Binairo »', url: 'https://peterfrank.be/Puzzles/frmBinairo.aspx' },
                { label: 'Wikipedia, « Takuzu »', url: 'https://en.wikipedia.org/wiki/Takuzu' },
              ],
            },
          ],
        },
      ],
      faq: [
        {
          question: 'Takuzu, Binairo, Binero, sudoku binaire : quelle différence ?',
          answer:
            'Aucune sur le fond : ce sont plusieurs noms du même casse-tête de 0 et de 1, avec les trois mêmes règles. Certains éditeurs remplacent les chiffres par des couleurs ou par des X et des O.',
        },
        {
          question: 'Faut-il parfois deviner ?',
          answer:
            'Non, pas dans une grille bien construite : elle a une solution unique, que les règles suffisent à trouver. Les grilles de Binero, de l’app comme de cette page, sont vérifiées par un solveur avant d’être proposées.',
        },
        {
          question: 'Quelle taille de grille pour débuter ?',
          answer:
            'La 6×6 : trois 0 et trois 1 par ligne, les paires et les écarts suffisent presque toujours. La 10×10 demande le comptage et le dernier chiffre ; la 14×14 sollicite les lignes uniques.',
        },
        {
          question: 'Où jouer au Takuzu gratuitement ?',
          answer:
            'Dans le navigateur, avec la grille du jour de Binero (10×10, sans inscription ni téléchargement), ou sur iPhone, iPad et Android avec l’app Binero, gratuite et financée par la publicité.',
        },
      ],
      ctaTitle: 'Mettez ces techniques en pratique',
      ctaBody:
        'La grille du jour vous attend dans le navigateur, gratuite et sans inscription. L’app Binero ajoute des niveaux sans fin du 6×6 au 14×14 et trois défis par jour.',
    },
    en: {
      title: 'Takuzu rules: 3 rules and 5 solving techniques, with examples',
      description:
        'The rules of Takuzu (Binairo, binary sudoku) in plain words, then five solving techniques with example grids: pairs, gaps, counting, the last digit and unique lines.',
      kicker: 'Guide · Takuzu',
      short: 'Takuzu rules',
      h1: 'Takuzu rules and solving techniques',
      intro:
        'Takuzu is played on a square grid with an even size, filled with 0s and 1s. It goes by several names (Binairo, Binero, binary sudoku, Tic-Tac-Logic, 0h h1), but the rules are always the same, and a good grid has a single solution that you can reach by deduction alone, without guessing.',
      sections: [
        {
          title: 'The three rules',
          blocks: [
            {
              kind: 'list',
              items: [
                'Never three identical digits in a row: no 000 and no 111, across or down.',
                'As many 0s as 1s in every row and every column: three of each in a 6×6, five in a 10×10.',
                'All rows are different from each other, and so are all columns.',
              ],
            },
            {
              kind: 'p',
              text: 'The five techniques below follow directly from these three rules. Each one is shown on a row of a 6×6 grid, with the deduced cell highlighted.',
            },
          ],
        },
        {
          title: '1. Pairs: a double calls for the other digit',
          blocks: [
            {
              kind: 'p',
              text: 'Two identical digits side by side must be flanked by the other digit, or they would make a triple. Look for every 00 and 11 in the grid first, because this technique pays off more often than any other.',
            },
            { kind: 'takuzu', rows: ['.1001.'], deduced: [1, 4], caption: 'The 00 pair forces a 1 on each side.' },
          ],
        },
        {
          title: '2. Gaps: between two matching digits',
          blocks: [
            {
              kind: 'p',
              text: 'When two identical digits are one empty cell apart, that cell takes the other digit; otherwise the three cells would form a triple.',
            },
            { kind: 'takuzu', rows: ['010...'], deduced: [1], caption: '0 · 0: the middle cell can only be a 1.' },
          ],
        },
        {
          title: '3. Counting: the row is full',
          blocks: [
            {
              kind: 'p',
              text: 'As soon as a row or column holds half of its 0s, every empty cell in it is a 1, and the other way round. In a 6×6, three 0s are enough.',
            },
            { kind: 'takuzu', rows: ['011010'], deduced: [1, 4], caption: 'Three 0s are already placed: the two remaining cells are 1s.' },
          ],
        },
        {
          title: '4. The last digit: where can it not go?',
          blocks: [
            {
              kind: 'p',
              text: 'If a row has only one 0 left to place, try it in each empty cell in your head. If it leaves three 1s side by side anywhere, it does not go there. This technique unlocks most medium grids.',
            },
            {
              kind: 'takuzu',
              rows: ['01..10'],
              deduced: [1],
              caption: 'One 0 and two 1s are missing. A 0 in the second cell would give 0 0 1 1 1 0, so the second cell is a 1.',
            },
          ],
        },
        {
          title: '5. Unique lines: do not copy a neighbour',
          blocks: [
            {
              kind: 'p',
              text: 'When a row has only two empty cells left, one 0 and one 1 to place, and a completed row matches it everywhere else, the arrangement that would copy it is ruled out. Only the other one remains. The same goes for columns. Hard grids usually need this technique.',
            },
            {
              kind: 'takuzu',
              rows: ['011010', '010011'],
              deduced: [8, 11],
              caption: 'Putting 1 then 0 in the second row would copy the first one, so it is 0 then 1.',
            },
          ],
        },
        {
          title: 'Where to start a grid',
          blocks: [
            {
              kind: 'list',
              items: [
                'Sweep the whole grid for pairs and gaps, rows then columns, and repeat while it keeps moving.',
                'Then count the fullest rows and columns.',
                'When nothing moves any more, turn to the last digit, then to unique lines.',
                'Each new digit often unlocks others in its column: go back there straight away.',
              ],
            },
          ],
        },
        {
          title: 'Where the puzzle comes from',
          blocks: [
            {
              kind: 'p',
              text: "The puzzle has two origins from around the same time. As Binairo, it was created by Belgians Peter De Schepper and Frank Coussement, who first published it in the summer of 2009 in Belgium’s largest newspaper. Separately, the Italian Adolfo Zanellati invented Tohu wa Vohu on the same principle. Takuzu, Binero and binary sudoku are other names the same puzzle has gone by since.",
              sources: [
                { label: 'PeterFrank, “Binairo”', url: 'https://peterfrank.be/Puzzles/frmBinairo.aspx' },
                { label: 'Wikipedia, “Takuzu”', url: 'https://en.wikipedia.org/wiki/Takuzu' },
              ],
            },
          ],
        },
      ],
      faq: [
        {
          question: 'Takuzu, Binairo, Binero, binary sudoku: what is the difference?',
          answer:
            'None in substance: they are several names for the same 0-and-1 puzzle, with the same three rules. Some publishers swap the digits for colours or for Xs and Os.',
        },
        {
          question: 'Do you ever need to guess?',
          answer:
            'No, not in a well-built grid: it has a single solution that the rules are enough to find. Binero grids, in the app and on this site, are checked by a solver before they are offered.',
        },
        {
          question: 'Which grid size should beginners pick?',
          answer:
            'The 6×6: three 0s and three 1s per row, and pairs and gaps are almost always enough. The 10×10 calls for counting and the last digit; the 14×14 brings in unique lines.',
        },
        {
          question: 'Where can I play Takuzu for free?',
          answer:
            'In your browser, with the Binero daily grid (10×10, no sign-up, nothing to download), or on iPhone, iPad and Android with the Binero app, which is free and funded by ads.',
        },
      ],
      ctaTitle: 'Put these techniques into practice',
      ctaBody:
        'Today’s grid is waiting in your browser, free and with no sign-up. The Binero app adds endless levels from 6×6 to 14×14 and three daily challenges.',
    },
  },
};

export const TAKUZU_PRINTABLE: Guide = {
  id: 'takuzu-printable',
  app: 'binero',
  kind: 'printable',
  slugs: { fr: 'takuzu-a-imprimer', en: 'printable-takuzu' },
  updated: '2026-12-11',
  related: ['takuzu-rules', 'tectonic-rules'],
  copy: {
    fr: {
      title: 'Takuzu à imprimer gratuitement : grilles 6×6 à 14×14 avec solutions',
      description:
        'Imprimez des grilles de Takuzu (Binairo) gratuites, du 6×6 au 14×14, chacune à solution unique, avec leurs solutions sur une page à part. Générez-en de nouvelles à volonté.',
      kicker: 'Grilles à imprimer · Takuzu',
      short: 'Takuzu à imprimer',
      h1: 'Takuzu à imprimer, avec les solutions',
      intro:
        'Voici des grilles de Takuzu prêtes à imprimer, fabriquées par le même moteur que l’app Binero : chacune a une solution unique, vérifiée par un solveur. Choisissez la taille et le nombre de grilles, générez une nouvelle série si vous le souhaitez, puis imprimez — les solutions sortent sur une page séparée.',
      sections: [
        {
          title: 'Rappel des règles',
          blocks: [
            {
              kind: 'list',
              items: [
                'Remplissez chaque case vide avec un 0 ou un 1.',
                'Jamais trois chiffres identiques à la suite, ni en ligne ni en colonne.',
                'Autant de 0 que de 1 dans chaque ligne et chaque colonne.',
                'Pas deux lignes identiques, pas deux colonnes identiques.',
              ],
            },
          ],
        },
        {
          title: 'Quelle taille choisir ?',
          blocks: [
            {
              kind: 'list',
              items: [
                '6×6 et 8×8 : pour découvrir le jeu ; les paires et les écarts suffisent souvent.',
                '10×10 : le format de la grille du jour de Binero ; le comptage devient indispensable.',
                '12×12 et 14×14 : les grilles longues, qui demandent les techniques avancées.',
              ],
            },
          ],
        },
        {
          title: 'D’où vient le jeu ?',
          blocks: [
            {
              kind: 'p',
              text: "Le jeu a deux origines, apparues à peu près en même temps. Sous le nom de Binairo, il a été créé par les Belges Peter De Schepper et Frank Coussement, qui l’ont publié pour la première fois à l’été 2009 dans le plus grand quotidien de Belgique. De son côté, l’Italien Adolfo Zanellati a inventé le Tohu wa Vohu, sur le même principe. Takuzu, Binero ou sudoku binaire sont d’autres noms donnés depuis au même casse-tête.",
              sources: [
                { label: 'PeterFrank, « Binairo »', url: 'https://peterfrank.be/Puzzles/frmBinairo.aspx' },
                { label: 'Wikipedia, « Takuzu »', url: 'https://en.wikipedia.org/wiki/Takuzu' },
              ],
            },
          ],
        },
      ],
      ctaTitle: 'Envie d’une grille sans papier ?',
      ctaBody:
        'La grille du jour se joue dans le navigateur, gratuitement. L’app Binero propose des niveaux sans fin, avec indices et annulation.',
    },
    en: {
      title: 'Free printable Takuzu puzzles: 6×6 to 14×14 grids with answers',
      description:
        'Print free Takuzu (Binairo) puzzles, from 6×6 to 14×14, each with a single solution, with the answers on a separate page. Generate new ones whenever you like.',
      kicker: 'Printable puzzles · Takuzu',
      short: 'Printable Takuzu',
      h1: 'Printable Takuzu puzzles, with answers',
      intro:
        'Here are Takuzu grids ready to print, made by the same engine as the Binero app: each one has a single solution, checked by a solver. Pick the size and the number of grids, generate a new set if you like, then print. The answers come out on a separate page.',
      sections: [
        {
          title: 'The rules in brief',
          blocks: [
            {
              kind: 'list',
              items: [
                'Fill every empty cell with a 0 or a 1.',
                'Never three identical digits in a row, across or down.',
                'As many 0s as 1s in every row and every column.',
                'No two identical rows, no two identical columns.',
              ],
            },
          ],
        },
        {
          title: 'Which size to choose',
          blocks: [
            {
              kind: 'list',
              items: [
                '6×6 and 8×8: to learn the game; pairs and gaps are often enough.',
                '10×10: the size of the Binero daily grid; counting becomes essential.',
                '12×12 and 14×14: long grids that call for the advanced techniques.',
              ],
            },
          ],
        },
        {
          title: 'Where the puzzle comes from',
          blocks: [
            {
              kind: 'p',
              text: "The puzzle has two origins from around the same time. As Binairo, it was created by Belgians Peter De Schepper and Frank Coussement, who first published it in the summer of 2009 in Belgium’s largest newspaper. Separately, the Italian Adolfo Zanellati invented Tohu wa Vohu on the same principle. Takuzu, Binero and binary sudoku are other names the same puzzle has gone by since.",
              sources: [
                { label: 'PeterFrank, “Binairo”', url: 'https://peterfrank.be/Puzzles/frmBinairo.aspx' },
                { label: 'Wikipedia, “Takuzu”', url: 'https://en.wikipedia.org/wiki/Takuzu' },
              ],
            },
          ],
        },
      ],
      ctaTitle: 'Rather play without paper?',
      ctaBody:
        'The daily grid plays in your browser, for free. The Binero app offers endless levels, with hints and undo.',
    },
  },
};
