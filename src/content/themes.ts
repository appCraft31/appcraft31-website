/**
 * Univers graphique de chaque produit.
 *
 * Les couleurs viennent du produit lui-même : palette lue dans le code de l'app
 * (`lib/config/palette.dart`, `theme.dart`) quand il est accessible, sinon
 * couleurs dominantes de son icône et de ses captures. Aucune n'est inventée.
 *
 * Un seul fichier plutôt qu'un par app : c'est ici qu'on voit si la grille de
 * l'accueil tient debout, vingt vignettes côte à côte.
 */

import type { AppTheme } from '@/lib/types';

/**
 * Familles typographiques.
 *
 * Les polices sont hébergées par `next/font`, qui leur donne un nom généré :
 * on passe donc par les variables déclarées dans `lib/fonts-universe.ts`.
 * C'est aussi ce qui permet à une page de ne charger que ses deux polices.
 */
const F = {
  techno: 'var(--font-chakra), system-ui, sans-serif',
  technoBody: 'var(--font-rajdhani), system-ui, sans-serif',
  serif: 'var(--font-newsreader), Georgia, serif',
  serifDisplay: 'var(--font-instrument), Georgia, serif',
  grotesk: 'var(--font-space), system-ui, sans-serif',
  rounded: 'var(--font-baloo), system-ui, sans-serif',
  roundedBody: 'var(--font-nunito), system-ui, sans-serif',
  arcade: 'var(--font-press), monospace',
  editorial: 'var(--font-playfair), Georgia, serif',
  mono: 'var(--font-jetbrains), ui-monospace, monospace',
  inter: 'var(--font-inter), Inter, system-ui, sans-serif',
  geometric: 'var(--font-outfit), system-ui, sans-serif',
  wide: 'var(--font-michroma), system-ui, sans-serif',
  condensed: 'var(--font-plexcond), system-ui, sans-serif',
  plexMono: 'var(--font-plexmono), ui-monospace, monospace',
  bungee: 'var(--font-bungee), system-ui, sans-serif',
  rubik: 'var(--font-rubik), system-ui, sans-serif',
  fredoka: 'var(--font-fredoka), system-ui, sans-serif',
  // M PLUS Rounded 1c, puis Jua pour le hangeul : la pile de repli de l'app.
  // Lilita One : la police des titres et des boutons de Perfect Demolition.
  lilita: 'var(--font-lilita), system-ui, sans-serif',
  // Bangers : la police BD de Vroomics, titres et boutons.
  bangers: 'var(--font-bangers), system-ui, sans-serif',
  mplusRounded: 'var(--font-mplusrounded), var(--font-jua), system-ui, sans-serif',
} as const;

export const THEMES: Record<string, AppTheme> = {
  /* ── Ghost Hunt : `Assets/GhostHunt/Scripts/App/Palette.cs` — nuit prune
     #302D49 (`Background`), boutons #46435F (`Button`), crème #FFF8EF
     (`Text`), or #FFD88A (`Gold`) du titre, menthe #94D4BE (`Mint`) du bouton
     Jouer, lilas #B9A6E3 (`Selection`). Nunito partout, comme dans le jeu. ── */
  ghosthunt: {
    palette: {
      ink: '#FFF8EF',
      paper: '#302D49',
      surface: '#46435F',
      accent: '#FFD88A',
      accentAlt: '#94D4BE',
      glow: 'rgba(255, 216, 138, 0.26)',
      line: '#B9A6E3',
    },
    fonts: { display: F.roundedBody, body: F.roundedBody },
    backdrop: 'starfield',
    shape: { radius: 24, border: 'soft' },
    motion: 'calm',
    layout: ['hero-split', 'stat-band', 'how-it-plays', 'gallery-device', 'features', 'faq', 'privacy', 'cta'],
  },
  /* ── Fioles & Poisons : la palette de scripts/ui_style.gd — violet nuit
     #1C0A33 de l'écran de lancement (`boot_splash/bg_color` de
     project.godot), contour violet très foncé #2B0F45 (`OUTLINE`), crème
     #FFF7E6 (`CREAM`), or #FFD640 (`GOLD`) des titres et des étoiles,
     violet #8A40D1 des boutons, élixir #FFC733 en halo. Lilita One pour les
     titres et Fredoka pour le texte, comme dans le jeu (`assets/fonts`) ;
     le ciel étoilé reprend la nuit du laboratoire et sa pleine lune. ── */
  fioleetpoison: {
    palette: {
      ink: '#FFF7E6',
      paper: '#1C0A33',
      surface: '#2B0F45',
      accent: '#FFD640',
      accentAlt: '#8A40D1',
      glow: 'rgba(255, 199, 51, 0.30)',
      line: '#8A40D1',
    },
    fonts: { display: F.lilita, body: F.fredoka },
    backdrop: 'starfield',
    shape: { radius: 24, border: 'soft' },
    motion: 'medium',
    layout: ['hero-split', 'stat-band', 'how-it-plays', 'gallery-device', 'features', 'privacy', 'faq', 'cta'],
  },
  /* ── Vroomics : la palette BD du jeu — violet nuit #12002E du ciel de la
     Mégapole néon (`Catalog.PLANETS.neon.sky_top`), crème #FFFDF2 de
     l'encre claire, jaune #FFD23F du bouton COMPÉTITION et du logo, rose
     #FF5FA2 de MULTIJOUEUR, cyan #5EE6FF de MODE LIBRE (scripts/main.gd),
     orange #FF8A3D des flammes. Bangers pour les titres, comme dans le jeu ;
     la grille néon évoque la piste anti-gravité. ── */
  vroomics: {
    palette: {
      ink: '#FFFDF2',
      paper: '#12002E',
      surface: '#22104A',
      accent: '#FFD23F',
      accentAlt: '#FF5FA2',
      glow: 'rgba(255, 95, 162, 0.34)',
      line: '#5EE6FF',
    },
    fonts: { display: F.bangers, body: F.rubik },
    backdrop: 'neon-grid',
    shape: { radius: 6, border: 'hard' },
    motion: 'high',
    layout: ['hero-full', 'stat-band', 'how-it-plays', 'gallery-device', 'features', 'privacy', 'faq', 'cta'],
  },
  /* ── Perfect Demolition : la palette de scripts/ui.gd — marine #1F2A44 pour
     le texte et les contours, crème #FFF8EA des cartes, orange #FF8A3D des
     boutons, jaune #FFD23F de « DEMOLITION » et des étoiles, bleu ciel
     #3FA9F5 du chantier et de l'écran de lancement. Lilita One pour les
     titres, Nunito pour le texte, comme dans le jeu ; les bulles évoquent
     les éclats qui volent. ── */
  perfectdemolition: {
    palette: {
      ink: '#1F2A44',
      paper: '#FFF8EA',
      surface: '#FFFFFF',
      accent: '#FF8A3D',
      accentAlt: '#FFD23F',
      // L'orange des boutons assombri : lisible en petit sur la crème.
      accentText: '#C2541A',
      glow: 'rgba(255, 138, 61, 0.28)',
      line: '#3FA9F5',
    },
    fonts: { display: F.lilita, body: F.roundedBody },
    backdrop: 'soft-bubbles',
    shape: { radius: 24, border: 'soft' },
    motion: 'high',
    layout: ['hero-split', 'stat-band', 'how-it-plays', 'gallery-device', 'features', 'privacy', 'faq', 'cta'],
  },
  /* ── Capsule Collector : la palette « jouet en plastique » de
     lib/core/theme.dart — crème #FFF6E8, encre chocolat #3B2F2F, rouge capsule
     #F0605D (couleur de base du thème), jaune #F7B733 des capsules ; cadres
     blancs comme les cartes du jeu, et les pois translucides de son fond en
     bulles. M PLUS Rounded 1c et Jua, comme dans `pubspec.yaml`. ── */
  capsulecollector: {
    palette: {
      ink: '#3B2F2F',
      paper: '#FFF6E8',
      surface: '#FFFFFF',
      accent: '#F0605D',
      accentAlt: '#F7B733',
      // Le rouge capsule assombri d'un cran : lisible en petit sur la crème.
      accentText: '#C43E3B',
      glow: 'rgba(240, 96, 93, 0.26)',
    },
    fonts: { display: F.mplusRounded, body: F.mplusRounded },
    backdrop: 'soft-bubbles',
    shape: { radius: 22, border: 'soft' },
    motion: 'medium',
    layout: ['hero-split', 'stat-band', 'how-it-plays', 'gallery-device', 'features', 'privacy', 'faq', 'cta'],
  },

  /* ── Elastic Hero : les menus du jeu (lib/ui/menu_style.dart) — nuit violette
     #140F33 → #2E1B66, titre or → orange → rose — et le « Jelly Pop » de la
     partie (lib/game/theme/jelly_palette.dart) : héros rose #FF4F86, bonbon
     or, mur violet. Bungee, Rubik et Fredoka, comme dans `pubspec.yaml`. ── */
  elastichero: {
    palette: {
      ink: '#FFFFFF',
      paper: '#140F33',
      surface: '#2E1B66',
      accent: '#FF4F86',
      accentAlt: '#FFD23F',
      // Le rose du héros éclairci d'un cran : lisible en petit sur la nuit.
      accentText: '#FF7AA3',
      glow: 'rgba(255, 79, 134, 0.30)',
      line: '#8E6CFF',
    },
    fonts: { display: F.bungee, body: F.rubik, numeric: F.fredoka },
    backdrop: 'soft-bubbles',
    shape: { radius: 22, border: 'soft' },
    motion: 'high',
    layout: ['hero-split', 'stat-band', 'how-it-plays', 'gallery-device', 'features', 'privacy', 'faq', 'cta'],
  },

  /* ── Ding! : la palette de lib/config/palette.dart — sarcelle de nuit, texte
     crème, laiton des portes Art déco, vert de la patience ──────────────── */
  ding: {
    palette: {
      ink: '#FFEFD1',
      paper: '#061E25',
      surface: '#10383F',
      accent: '#E8BE70',
      accentAlt: '#6BD68F',
      glow: 'rgba(232, 190, 112, 0.28)',
    },
    fonts: { display: F.editorial, body: F.inter },
    backdrop: 'blueprint',
    shape: { radius: 14, border: 'soft' },
    motion: 'medium',
    layout: ['hero-split', 'stat-band', 'how-it-plays', 'gallery-device', 'features', 'privacy', 'faq', 'cta'],
  },

  /* ── Glowmi : le rose et le violet de l'app (SettingsView, ShareCard), la
     police arrondie du système transposée en Baloo, les bulles de ses écrans ── */
  glowmi: {
    palette: {
      ink: '#3A2B44',
      paper: '#FFF1F7',
      surface: '#FFFFFF',
      accent: '#FA739E',
      accentAlt: '#C773F2',
      accentText: '#C93A68',
      glow: 'rgba(250, 115, 158, 0.32)',
    },
    fonts: { display: F.rounded, body: F.roundedBody },
    backdrop: 'soft-bubbles',
    shape: { radius: 24, border: 'soft' },
    motion: 'calm',
    layout: ['hero-offset', 'stat-band', 'how-it-plays', 'gallery-stack', 'features', 'privacy', 'faq', 'cta'],
  },

  /* ── Tectonic en faïence : la palette claire de lib/ui/theme/tectonic_theme.dart ── */
  zellige: {
    palette: {
      ink: '#1E2F44',
      paper: '#F1EDE6',
      surface: '#FBF9F5',
      accent: '#1B4A7A',
      accentAlt: '#F2C97D',
      glow: 'rgba(27, 74, 122, 0.16)',
    },
    // Outfit, la géométrique de l'app : la faïence n'a pas de rondeurs.
    fonts: { display: F.geometric, body: F.geometric },
    backdrop: 'paper-ink',
    shape: { radius: 6, border: 'soft' },
    motion: 'calm',
    layout: ['hero-split', 'rules', 'stat-band', 'gallery-stack', 'features', 'privacy', 'faq', 'cta'],
  },
  /* ── Coloriage pixel : la palette « Candy Pop » de lib/theme/candy_theme.dart ── */
  pixelcraft: {
    palette: {
      ink: '#3B2A4A',
      paper: '#FFF6F2',
      surface: '#FFFFFF',
      accent: '#FF5C8A',
      accentAlt: '#FFB703',
      glow: 'rgba(255, 92, 138, 0.28)',
    },
    fonts: { display: F.rounded, body: F.roundedBody },
    // Les bulles reprennent celles que l'app pose derrière ses écrans.
    backdrop: 'soft-bubbles',
    shape: { radius: 22, border: 'soft' },
    motion: 'calm',
    layout: ['hero-offset', 'stat-band', 'how-it-plays', 'gallery-stack', 'features', 'privacy', 'faq', 'cta'],
  },
  /* ── Tower defense « Signal magenta » : lib/config/palette.dart et
     lib/ui/theme/chrome.dart. Noir violet, magenta pour la signature (et la
     menace, en jeu), cyan réservé à la défense, violet pour le système. ──── */
  holdfire: {
    palette: {
      ink: '#EDF4FF',
      paper: '#05040A',
      surface: '#0C0815',
      accent: '#FF2DAA',
      // Le rose laser, plus clair : lisible en petit sur le noir, là où le
      // magenta plein vibre.
      accentText: '#FF5CD6',
      // Cyan : la défense. Rare dans le jeu, rare sur la page.
      accentAlt: '#20E3FF',
      glow: 'rgba(255, 45, 170, 0.24)',
      // La grille et les filets sont le « système » du jeu : violets.
      line: '#7C3CFF',
    },
    fonts: { display: F.wide, body: F.condensed, numeric: F.plexMono },
    backdrop: 'neon-grid',
    // Plaques arrondies et pilules : le jeu n'a aucun coin coupé.
    shape: { radius: 16, border: 'soft' },
    motion: 'medium',
    layout: ['hero-full', 'stat-band', 'how-it-plays', 'gallery-tilt', 'diagram', 'privacy', 'faq', 'cta'],
  },

  /* ── Sudoku : papier crème et encre, palette de theme.dart ─────────────── */
  sudoku: {
    palette: {
      ink: '#241F18',
      paper: '#E9E0CD',
      surface: '#F7F2E6',
      accent: '#2A4780',
      accentAlt: '#9E3323',
      glow: 'rgba(42, 71, 128, 0.14)',
    },
    fonts: { display: F.serif, body: F.serif },
    backdrop: 'paper-ink',
    shape: { radius: 2, border: 'soft' },
    motion: 'calm',
    layout: ['hero-offset', 'rules', 'stat-band', 'features', 'gallery-stack', 'privacy', 'faq', 'cta'],
  },

  /* ── tenGO : bulles pastel sur beige, l'icône donne le ton ─────────────── */
  tengo: {
    palette: {
      ink: '#1D1D1F',
      paper: '#F2EEE4',
      surface: '#FFFFFF',
      accent: '#F5A8B8',
      accentAlt: '#7FBEF0',
      accentText: '#D4667F',
      glow: 'rgba(245, 168, 184, 0.4)',
    },
    fonts: { display: F.rounded, body: F.inter },
    backdrop: 'soft-bubbles',
    shape: { radius: 26, border: 'organic' },
    motion: 'medium',
    layout: ['hero-split', 'how-it-plays', 'stat-band', 'gallery-device', 'privacy', 'faq', 'cta'],
  },

  remindo: {
    palette: {
      ink: '#1B1730',
      paper: '#F6F4FF',
      surface: '#FFFFFF',
      accent: '#8E7CF0',
      accentAlt: '#FFB3C7',
      glow: 'rgba(142, 124, 240, 0.32)',
    },
    fonts: { display: F.rounded, body: F.roundedBody },
    backdrop: 'zen',
    shape: { radius: 24, border: 'organic' },
    motion: 'calm',
    layout: ['hero-split', 'features', 'gallery-device', 'privacy', 'faq', 'cta'],
  },

  talon: {
    palette: {
      ink: '#14261C',
      paper: '#FAF8F2',
      surface: '#E6E2D6',
      accent: '#1C5238',
      accentAlt: '#C0392B',
      glow: 'rgba(28, 82, 56, 0.2)',
    },
    fonts: { display: F.serifDisplay, body: F.inter },
    backdrop: 'card-felt',
    shape: { radius: 10, border: 'soft' },
    motion: 'calm',
    layout: ['hero-offset', 'how-it-plays', 'stat-band', 'gallery-stack', 'privacy', 'faq', 'cta'],
  },

  tinta: {
    palette: {
      ink: '#2B2118',
      paper: '#FFFDF8',
      surface: '#F6F1E7',
      accent: '#E07A5F',
      accentAlt: '#3D7068',
      accentText: '#C0512F',
      glow: 'rgba(224, 122, 95, 0.26)',
    },
    fonts: { display: F.editorial, body: F.inter },
    backdrop: 'paper-ink',
    shape: { radius: 8, border: 'soft' },
    motion: 'calm',
    layout: ['hero-offset', 'rules', 'gallery-tilt', 'privacy', 'faq', 'cta'],
  },

  binero: {
    palette: {
      ink: '#1D1D1F',
      paper: '#FFFFFF',
      surface: '#F4F7F5',
      accent: '#6FC59B',
      accentAlt: '#1D1D1F',
      accentText: '#2E8560',
      glow: 'rgba(111, 197, 155, 0.3)',
    },
    fonts: { display: F.grotesk, body: F.inter },
    backdrop: 'blueprint',
    shape: { radius: 6, border: 'hard' },
    motion: 'medium',
    layout: ['hero-split', 'rules', 'stat-band', 'gallery-stack', 'privacy', 'faq', 'cta'],
  },

  glyphe: {
    palette: {
      ink: '#F0ECDD',
      paper: '#15162A',
      surface: '#20224A',
      accent: '#E7B84B',
      accentAlt: '#6C7BD1',
      glow: 'rgba(231, 184, 75, 0.28)',
    },
    fonts: { display: F.serifDisplay, body: F.inter },
    backdrop: 'starfield',
    shape: { radius: 6, border: 'soft' },
    motion: 'medium',
    layout: ['hero-full', 'rules', 'stat-band', 'gallery-tilt', 'privacy', 'faq', 'cta'],
  },

  zenkuro: {
    palette: {
      ink: '#2C3327',
      paper: '#F6F1E5',
      surface: '#EAE1D0',
      accent: '#5E8154',
      accentAlt: '#C08A4A',
      glow: 'rgba(94, 129, 84, 0.22)',
    },
    fonts: { display: F.serif, body: F.inter },
    backdrop: 'paper-ink',
    shape: { radius: 4, border: 'soft' },
    motion: 'calm',
    layout: ['hero-offset', 'rules', 'stat-band', 'gallery-stack', 'privacy', 'faq', 'cta'],
  },

  contree: {
    palette: {
      ink: '#F2ECE3',
      paper: '#131C25',
      surface: '#1C2A38',
      accent: '#FF5A4D',
      accentAlt: '#F2C14E',
      glow: 'rgba(255, 90, 77, 0.3)',
    },
    fonts: { display: F.serifDisplay, body: F.inter },
    backdrop: 'card-felt',
    shape: { radius: 12, border: 'soft' },
    motion: 'medium',
    layout: ['hero-full', 'how-it-plays', 'stat-band', 'gallery-tilt', 'privacy', 'faq', 'cta'],
  },

  keeply: {
    palette: {
      ink: '#221E1A',
      paper: '#F4F1EA',
      surface: '#FFFFFF',
      accent: '#D6452B',
      accentAlt: '#4A7C7E',
      glow: 'rgba(214, 69, 43, 0.24)',
    },
    fonts: { display: F.serifDisplay, body: F.grotesk },
    backdrop: 'blueprint',
    shape: { radius: 14, border: 'soft' },
    motion: 'medium',
    layout: ['hero-split', 'how-it-plays', 'stat-band', 'gallery-device', 'privacy', 'faq', 'cta'],
  },

  combo: {
    palette: {
      ink: '#2B2433',
      paper: '#FFFCF7',
      surface: '#F7F3EE',
      accent: '#C9B8E0',
      accentAlt: '#F4C2C2',
      accentText: '#8A6FB8',
      glow: 'rgba(201, 184, 224, 0.4)',
    },
    fonts: { display: F.rounded, body: F.inter },
    backdrop: 'soft-bubbles',
    shape: { radius: 20, border: 'organic' },
    motion: 'medium',
    layout: ['hero-split', 'how-it-plays', 'gallery-device', 'privacy', 'faq', 'cta'],
  },

  randompix: {
    palette: {
      ink: '#2A1B22',
      paper: '#FDF3E2',
      surface: '#FFD7E1',
      accent: '#FA6781',
      accentAlt: '#FFC94D',
      accentText: '#D63E5C',
      glow: 'rgba(250, 103, 129, 0.34)',
    },
    fonts: { display: F.rounded, body: F.roundedBody },
    backdrop: 'soft-bubbles',
    shape: { radius: 22, border: 'organic' },
    motion: 'high',
    layout: ['hero-full', 'how-it-plays', 'stat-band', 'gallery-tilt', 'privacy', 'faq', 'cta'],
  },

  graviwords: {
    palette: {
      ink: '#E8ECFF',
      paper: '#07070F',
      surface: '#12142B',
      accent: '#3B7BFF',
      accentAlt: '#FFD23B',
      glow: 'rgba(59, 123, 255, 0.34)',
    },
    fonts: { display: F.arcade, body: F.inter },
    backdrop: 'neon-grid',
    shape: { radius: 0, border: 'hard' },
    motion: 'high',
    layout: ['hero-full', 'how-it-plays', 'stat-band', 'gallery-tilt', 'privacy', 'faq', 'cta'],
  },

  orbis: {
    palette: {
      ink: '#E8EEEA',
      paper: '#07101A',
      surface: '#1C2B40',
      accent: '#76D6A8',
      accentAlt: '#EBD08E',
      glow: 'rgba(118, 214, 168, 0.3)',
    },
    fonts: { display: F.grotesk, body: F.inter },
    backdrop: 'starfield',
    shape: { radius: 999, border: 'none' },
    motion: 'high',
    layout: ['hero-full', 'how-it-plays', 'stat-band', 'gallery-tilt', 'privacy', 'faq', 'cta'],
  },

  meliz: {
    palette: {
      ink: '#33262B',
      paper: '#FFF8F0',
      surface: '#FFFFFF',
      accent: '#FFB5C5',
      accentAlt: '#0D9488',
      accentText: '#D96A85',
      glow: 'rgba(255, 181, 197, 0.4)',
    },
    fonts: { display: F.rounded, body: F.roundedBody },
    backdrop: 'soft-bubbles',
    shape: { radius: 24, border: 'organic' },
    motion: 'calm',
    layout: ['hero-split', 'how-it-plays', 'stat-band', 'gallery-device', 'privacy', 'faq', 'cta'],
  },

  motfleche: {
    palette: {
      ink: '#2A2419',
      paper: '#F5EFE0',
      surface: '#FFFFFF',
      accent: '#C4A97D',
      accentAlt: '#8C3B2E',
      accentText: '#8A6E3C',
      glow: 'rgba(196, 169, 125, 0.3)',
    },
    fonts: { display: F.editorial, body: F.inter },
    backdrop: 'paper-ink',
    shape: { radius: 4, border: 'soft' },
    motion: 'calm',
    layout: ['hero-offset', 'rules', 'stat-band', 'gallery-stack', 'privacy', 'faq', 'cta'],
  },

  shizuku: {
    palette: {
      ink: '#F2E7DC',
      paper: '#1A1614',
      surface: '#322C23',
      accent: '#C97B4A',
      accentAlt: '#7A9A7E',
      glow: 'rgba(201, 123, 74, 0.28)',
    },
    fonts: { display: F.serif, body: F.inter },
    backdrop: 'zen',
    shape: { radius: 16, border: 'none' },
    motion: 'calm',
    layout: ['hero-full', 'how-it-plays', 'features', 'gallery-device', 'privacy', 'faq', 'cta'],
  },

  poddroid: {
    palette: {
      ink: '#ECE8F7',
      paper: '#0E0A1C',
      surface: '#1E1636',
      accent: '#7C5CD9',
      accentAlt: '#6FE2D2',
      glow: 'rgba(124, 92, 217, 0.34)',
    },
    fonts: { display: F.grotesk, body: F.inter },
    backdrop: 'waveform',
    shape: { radius: 18, border: 'soft' },
    motion: 'medium',
    layout: ['hero-split', 'features', 'stat-band', 'gallery-device', 'privacy', 'faq', 'cta'],
  },

  ecopompe: {
    palette: {
      ink: '#15181D',
      paper: '#F2F7FC',
      surface: '#FFFFFF',
      accent: '#2E8BE0',
      accentAlt: '#4CC38A',
      glow: 'rgba(46, 139, 224, 0.28)',
    },
    fonts: { display: F.grotesk, body: F.mono },
    backdrop: 'road',
    shape: { radius: 14, border: 'soft' },
    motion: 'medium',
    layout: ['hero-split', 'features', 'stat-band', 'gallery-device', 'privacy', 'faq', 'cta'],
  },

  /* ── Tableau de bord AdMob : la palette de ui/theme/Theme.kt, telle quelle ─ */
  'admob-companion': {
    palette: {
      // Les quatre premières valeurs sont `LightColors` : onBackground,
      // background, surface, primary. L'ambre est le `tertiary` de l'app,
      // réservé aux accents — sur le web comme dans l'application.
      ink: '#1A1C1E',
      paper: '#F7F8FA',
      surface: '#FFFFFF',
      accent: '#3B6FB6',
      accentAlt: '#B45309',
      glow: 'rgba(59, 111, 182, 0.22)',
    },
    // Material 3 sans police embarquée : une grotesque pour les titres, une
    // linéale très lisible pour le corps — l'app ne prétend pas à autre chose.
    fonts: { display: F.grotesk, body: F.inter },
    // La grille du plan : c'est un tableau de bord, pas une affiche.
    backdrop: 'blueprint',
    shape: { radius: 12, border: 'soft' },
    motion: 'calm',
    layout: ['hero-split', 'stat-band', 'features', 'how-it-plays', 'privacy', 'cta'],
  },

  /* ── Tréfonds : `Palette.Of(0)` de `Scripts/App/Paint.cs` — dalle #F6EAD8
     (`tile`), ardoise #2E3A42 (`ground`), corail #CF5468 (`hole`), sable
     #D9AE84 (`tray`) ; `accentText` est `holeInner`. ── */
  trefonds: {
    palette: {
      ink: '#2E3A42',
      paper: '#F6EAD8',
      surface: '#ECDBC2',
      accent: '#CF5468',
      accentAlt: '#D9AE84',
      accentText: '#9E3049',
      glow: 'rgba(207, 84, 104, 0.22)',
    },
    fonts: { display: F.serif, body: F.inter },
    backdrop: 'paper-ink',
    shape: { radius: 14, border: 'organic' },
    motion: 'calm',
    layout: ['hero-split', 'how-it-plays', 'gallery-device', 'features', 'stat-band', 'privacy', 'faq', 'cta'],
  },
};

export function getTheme(slug: string): AppTheme {
  const theme = THEMES[slug];
  if (!theme) throw new Error(`Aucun univers défini pour « ${slug} » dans src/content/themes.ts`);
  return theme;
}
