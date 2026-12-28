import type { AppCopy } from '@/lib/types';

export const copy: AppCopy = {
  tagline: 'Tectonic & Suguru on glazed tiles',

  headline: {
    lead: 'Three rules, no arithmetic,',
    highlight: 'never any guessing.',
  },

  intro:
    "The puzzle is called Tectonic in France and Suguru elsewhere: a grid cut into irregular blocks, digits to place, and nothing but reasoning to place them. Zellige draws it as glazed tiles (Delft blue, terracotta, sage, ochre) separated by grout lines that show exactly where each block ends. Every grid is generated on your phone and then verified to have a unique solution. Its difficulty is rated by the reasoning it requires rather than by the number of empty cells.",

  stats: [
    { value: '5×5 → 12×12', label: 'grid sizes' },
    { value: '5', label: 'difficulty tiers' },
    { value: '1', label: 'daily grid, the same for everyone' },
    { value: '21', label: 'languages' },
  ],

  sections: [
    {
      id: 'rules',
      kicker: 'The rules',
      title: 'Three rules, not one more',
      items: [
        {
          title: 'A block of N cells holds 1 to N',
          body: 'A three-cell block holds 1, 2 and 3, once each. A single-cell block is always a 1, which already gives you a place to start.',
        },
        {
          title: 'Neighbours never share a digit',
          body: 'Diagonals included: every cell has up to eight neighbours, and none may repeat its digit. Neither Sudoku nor Binero has this rule, and it is what makes the game interesting.',
        },
        {
          title: 'The solution is unique',
          body: 'Every grid goes through the solver before it reaches you, so you never have to guess. If you are stuck, there is a deduction you have not found yet.',
        },
      ],
    },
    {
      id: 'gallery-stack',
      title: 'Inside the game',
    },
    {
      id: 'features',
      kicker: 'What you play',
      title: 'From the first grid to the daily grid',
      items: [
        {
          title: 'A progression that follows you',
          body: 'Five 5×5 grids to find your feet, then 6×6, 7×8, 9×9, 10×10, and from level 60 onwards endless 12×12 grids. The share of given digits eases down gently, and adjusts to how you have been doing lately.',
        },
        {
          title: 'The daily grid',
          body: 'A 9×9 that takes about ten minutes, the same for everyone, every day. Finish it to extend your streak, catch up on a missed grid from the calendar, and compare your time on the daily leaderboard, in Game Center or Google Play Games.',
        },
        {
          title: 'Notes, undo, hints',
          body: 'Pencil in your hypotheses, undo a move without losing them, and have conflicts pointed out, or turn that help off in the settings. A hint reveals one cell, paid with coins earned by playing or by watching a video.',
        },
        {
          title: 'Drawn by hand',
          body: 'Every icon is traced by hand, and every cell is a tile set in its grout. The dark theme is drawn separately: in it, the grout becomes the shadow between the tiles. The whole grid reads with VoiceOver or TalkBack, and a mistake is never signalled by colour alone.',
        },
      ],
    },
    {
      id: 'privacy',
      kicker: 'Privacy',
      title: 'No account, grids made on the spot',
      body: 'Zellige asks for no account and no sign-up: progress, coins, streak and settings stay on the device, and grids are generated locally. The game is free thanks to advertising (Google AdMob: an interstitial every two grids, plus videos you choose to watch), it sends usage statistics to Firebase Analytics, and Game Center or Google Play Games are used only for leaderboards and achievements. The weekly league uses an anonymous Unity session, which you can delete in the settings. Everything is spelled out in the privacy policy.',
    },
  ],

  cta: {
    title: 'Available on the App Store and Google Play',
    body: 'Zellige is out now. Have a look at our other logic games too, all playable offline.',
  },

  meta: {
    title: 'Zellige — Tectonic & Suguru grids with a single solution',
    description:
      'A Tectonic (Suguru) game on glazed tiles: grids generated on your device and verified to have a single solution, from 5×5 to 12×12, a daily grid, notes, undo and a dark theme. No account, in 21 languages.',
  },

  chips: [],
};
