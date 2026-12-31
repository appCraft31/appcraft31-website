/**
 * Registre des produits — source unique des `generateStaticParams` et du sitemap.
 *
 * L'ordre de ce tableau est celui des cartes sur l'accueil : les nouveautés d'abord.
 */

import type { AppData } from './types';
import { playUrls, tintaPlayUrls } from './play';

export const APPS: AppData[] = [
  /* Ghost Hunt — sur Google Play (com.appcraft31.ghosthunt, Unity 6) et, depuis
     le 3 décembre 2026, sur l'App Store (id 6837963323, iPhone et iPad, iOS 15 ;
     vérifié le 4 décembre 2026). Captures de la
     scène du jeu (`GhostHunt.Editor.Captures.Game`, 1080×1920, fr) ; icône
     provisoire, recadrée sur le fantôme de l'accueil du jeu. */
  {
    slug: 'ghosthunt',
    name: 'Ghost Hunt',
    category: 'game',
    status: 'available',
    store: {
      ios: 'https://apps.apple.com/fr/app/ghost-hunt-puzzle-logique/id6837963323',
      android: 'https://play.google.com/store/apps/details?id=com.appcraft31.ghosthunt',
    },
    icon: '/assets/icons/ghosthunt.webp',
    screenshots: [
      { src: '/assets/ghosthunt-screen-partie.webp', alt: 'Le niveau 9 en cours : trois fantômes posés et des croix sur un jardin découpé en parterres pastel, parmi les flèches, avec trois cœurs en haut' },
      { src: '/assets/ghosthunt-screen-coeurs.webp', alt: 'Le niveau 12 avec un seul cœur restant sur trois, les silhouettes des fantômes à trouver et la grille de flèches' },
      { src: '/assets/ghosthunt-screen-niveaux.webp', alt: 'Les 30 niveaux, colorés selon leur difficulté : Facile, Modéré, Difficile et Super dur' },
      { src: '/assets/ghosthunt-screen-accueil.webp', alt: 'L’accueil : le titre Ghost Hunt, un fantôme entre deux citrouilles, les boutons Jouer et Défi du jour' },
    ],
    sdk: { ads: true, purchases: false, analytics: true, network: true, accounts: false },
    privacyUpdated: '2026-12-03',
  },
  /* Fioles & Poisons — sur l'App Store depuis le 9 novembre 2026
     (com.appcraft31.fioleetpoison, jeu Godot 4.7, iPhone seulement :
     `targeted_device_family=0` dans export_presets.cfg). L'export Android
     (com.appcraft31.fioles) existe mais la publicité y est désactivée
     (`general/android/enabled=false`) et aucune fiche Google Play n'est
     branchée. Captures réelles du jeu en français (540×1170, accueil
     1080×2340), prises le 30 octobre 2026. */
  {
    slug: 'fioleetpoison',
    name: 'Fioles & Poisons',
    category: 'game',
    status: 'available',
    store: { ios: 'https://apps.apple.com/fr/app/fioles-poisons-water-sort/id6828982573' },
    icon: '/assets/icons/fioleetpoison.webp',
    screenshots: [
      { src: '/assets/fioleetpoison-screen-apprenti.webp', alt: 'Le niveau 2, L’apprenti : sept fioles sur les étagères du laboratoire, le chaudron au centre et la recette rouge + bleu = violet' },
      { src: '/assets/fioleetpoison-screen-poison.webp', alt: 'Le niveau 13, La cave du maître : une fiole marquée d’une tête de mort contient du poison, à purifier au chaudron avec du vert' },
      { src: '/assets/fioleetpoison-screen-aube.webp', alt: 'Le niveau 30, Le Grand Œuvre : « Aube dans 75 coups », deux fioles jumelles nouées d’un ruban et des couches mystère' },
      { src: '/assets/fioleetpoison-screen-accueil.webp', alt: 'L’accueil : le titre Fioles & Poisons sous la pleine lune, « Le grimoire de l’apprentie sorcière » et le bouton « Jouer · Niveau 4 »' },
    ],
    sdk: { ads: true, purchases: false, analytics: false, network: true, accounts: true },
    privacyUpdated: '2026-11-29',
  },
  /* Vroomics — sur l'App Store depuis le 21 octobre 2026
     (com.appcraft31.vroomics, iPhone en paysage). Android viendra ensuite : l'export existe mais l'app
     AdMob Android n'est pas encore créée (`ANDROID_APP_ID` vide dans
     scripts/ads.gd) et aucune fiche Google Play n'est publique. Captures réelles en paysage
     (`store/app_store/screenshots/raw`, 2868×1320, fr). */
  {
    slug: 'vroomics',
    name: 'Vroomics',
    category: 'game',
    status: 'available',
    store: { ios: 'https://apps.apple.com/fr/app/vroomics-course-spatiale-bd/id6823654069' },
    icon: '/assets/icons/vroomics.webp',
    screenshots: [
      { src: '/assets/vroomics-screen-course.webp', alt: 'En pleine course sur la planète volcanique : « PAF ! », une explosion, 430 km/h au compteur, 5e sur 12, et les boutons BOOST et TIR', landscape: true },
      { src: '/assets/vroomics-screen-coupes.webp', alt: 'L’écran Compétition : Coupe Bronze, Coupe Argent, Coupe Comète et Grand Tour, avec leurs courses et leurs primes', landscape: true },
      { src: '/assets/vroomics-screen-podium.webp', alt: 'Le podium d’arrivée : « DEUXIÈME ! » à la Jungle alien, +470 crédits, duel gagné contre le rival', landscape: true },
      { src: '/assets/vroomics-screen-garage.webp', alt: 'Le garage : le vaisseau Rapière, ses caractéristiques, et les onglets Vaisseaux, Moteur, Ailes, Arme, Peinture et Autocollants', landscape: true },
    ],
    sdk: { ads: true, purchases: false, analytics: true, network: true, accounts: true },
    privacyUpdated: '2026-11-29',
  },
  /* Perfect Demolition — sur l'App Store depuis octobre 2026
     (com.appcraft31.perfectdemolition, iPhone et iPad). Depuis la 2.0
     (23 novembre 2026), c'est le portage Unity d'`AppStore/PerfectDemolition/unity`.
     Fiche Google Play créée le 2 décembre 2026, pas encore publique. */
  {
    slug: 'perfectdemolition',
    name: 'Perfect Demolition',
    category: 'game',
    status: 'available',
    store: {
      ios: 'https://apps.apple.com/fr/app/perfect-demolition-casse-tout/id6819319367',
    },
    icon: '/assets/icons/perfectdemolition.webp',
    // Captures brutes de la 2.0 Unity (`fastlane/screenshots_raw/fr-FR`, 23/11/2026, 1320×2868).
    screenshots: [
      { src: '/assets/perfectdemolition-screen-chateau.webp', alt: 'Le niveau 7, Château : les tours en pierre aux toits bleus s’effondrent sous le marteau, 100 % détruit, défi « Réussis sans explosifs », boutons « COUP DE GRÂCE ! » et « Terminer (+11 par coup restant) » au-dessus des douze outils' },
      { src: '/assets/perfectdemolition-screen-reaction.webp', alt: 'Le niveau 1, La réaction en chaîne : un boulet de démolition fait voler les blocs colorés, « APOCALYPSE ! » et « ENCHAÎNEMENT » à l’écran, 93 % détruit, défi « Réussis en 1 coup ou moins »' },
      { src: '/assets/perfectdemolition-screen-trois-etoiles.webp', alt: 'L’écran de résultat « PERFECT DEMOLITION ! » : trois étoiles, « 98 % détruit », +378 pièces, nouveau trophée « Brique d’or », « COUP PARFAIT ! » aux gains doublés et défi réussi' },
      { src: '/assets/perfectdemolition-screen-defi-du-jour.webp', alt: 'L’accueil : le titre en lettres 3D au-dessus d’un château à démolir, 315 niveaux, le défi du jour Maison en pain d’épices avec une série de 3 jours et le bouton « JOUER · Niveau 7 · Château »' },
    ],
    sdk: { ads: true, purchases: false, analytics: true, network: true, accounts: false },
    privacyUpdated: '2026-12-02',
  },
  /* Capsule Collector — sur l'App Store depuis le 27 octobre 2026 et sur
     Google Play (com.appcraft31.capsulecollector). L'app est déclarée iPhone uniquement (elle ne tourne
     sur iPad qu'en mode compatibilité) : ne pas annoncer l'iPad. Captures
     réelles (`build/store_raw/fr`, 1320×2868). */
  {
    slug: 'capsulecollector',
    name: 'Capsule Collector',
    category: 'game',
    status: 'available',
    store: {
      ios: 'https://apps.apple.com/fr/app/capsule-collector-figurines/id6817094000',
      android: 'https://play.google.com/store/apps/details?id=com.appcraft31.capsulecollector',
    },
    icon: '/assets/icons/capsulecollector.webp',
    screenshots: [
      { src: '/assets/capsulecollector-screen-machine.webp', alt: 'L’accueil : la machine à capsules de la Collection Neko sous l’auvent rayé rouge et blanc, 10 figurines sur 12, et le bouton « Jouer · Niveau 11 »' },
      { src: '/assets/capsulecollector-screen-puzzle.webp', alt: 'Le niveau 11 en cours : des capsules à trier entre les tubes, les mini-machines de chaque couleur en haut, Annuler et Recommencer en bas' },
      { src: '/assets/capsulecollector-screen-ouverture.webp', alt: 'Une capsule ouverte : le Chat astronaute, super rare, marqué « Nouveau ! », avec +40 XP' },
      { src: '/assets/capsulecollector-screen-chambre.webp', alt: 'Ma chambre au décor Bar à sushis : seize figurines exposées, et les boutons Décorer et Remplir' },
    ],
    sdk: { ads: true, purchases: false, analytics: true, network: true, accounts: false },
    privacyUpdated: '2026-11-29',
  },
  /* Elastic Hero — sur l'App Store depuis le 1er octobre 2026
     (com.appcraft31.elastichero). Pas encore de fiche Google Play publique
     (vérifié le 29 novembre 2026) : ajouter le lien `android` le jour venu. Captures réelles du mode capture du jeu
     (`design/store/raw/iphone`, iPhone 16 Pro Max, fr). */
  {
    slug: 'elastichero',
    name: 'Elastic Hero',
    category: 'game',
    status: 'available',
    store: { ios: 'https://apps.apple.com/fr/app/elastic-hero-jeu-de-grimpe/id6816126575' },
    icon: '/assets/icons/elastichero.webp',
    screenshots: [
      { src: '/assets/elastichero-screen-escalade.webp', alt: 'Une partie : le héros en gelée rose suspendu par un bras élastique à une boule en bonbon, entre abeilles, bonbons et barre qui tourne' },
      { src: '/assets/elastichero-screen-gants.webp', alt: 'Un coup de poing élastique assomme une abeille : « BONK ! +50 », pendant le défi Boxeur' },
      { src: '/assets/elastichero-screen-etoile.webp', alt: 'Le bonus étoile en action : « SCORE x2 ! » et un combo x6 en cours' },
      { src: '/assets/elastichero-screen-boutique.webp', alt: 'La boutique : couleurs, chapeaux et traînées à débloquer avec les bonbons gagnés en jouant' },
    ],
    sdk: { ads: true, purchases: false, analytics: true, network: true, accounts: true },
    privacyUpdated: '2026-11-29',
  },
  /* Ding! — sur l'App Store depuis le 30 septembre 2026 (1.0.0 Flutter) et
     sur Google Play sous le nom « Elevator Boss » (2.0.0 Unity depuis le
     27 novembre 2026, com.appcraft31.ding). */
  {
    slug: 'ding',
    name: 'Ding!',
    category: 'game',
    status: 'available',
    store: {
      ios: 'https://apps.apple.com/fr/app/ding-jeu-dascenseur/id6810621313',
      android: 'https://play.google.com/store/apps/details?id=com.appcraft31.ding',
    },
    icon: '/assets/icons/ding.webp',
    ogImage: '/assets/ding-og.jpg',
    screenshots: [
      { src: '/assets/ding-screen-partie.webp', alt: 'Une partie à la Résidence des Tilleuls : la cabine dans sa gaine, les voisins qui attendent à chaque étage' },
      { src: '/assets/ding-screen-accueil.webp', alt: "L'accueil : reprendre la carrière, défi du jour, Atelier et entraînement libre" },
      { src: '/assets/ding-screen-defi-du-jour.webp', alt: 'Le défi du jour présenté par la voisine, avec ses trois médailles' },
      { src: '/assets/ding-screen-atelier.webp', alt: "L'Atelier : équipements, prototypes et finitions de la cabine" },
    ],
    sdk: { ads: true, purchases: false, analytics: true, network: true, accounts: false },
    privacyUpdated: '2026-11-29',
  },
  /* Glowmi — en vente depuis le 9 juin 2026. Depuis la 3.0, le jeu est le
     projet Unity `Multistore/Glowmi/unity`, embarqué sur iOS dans l'app hôte
     d'`AppStore/Glowmi` (3.1.0 sur l'App Store et Google Play au
     29 novembre 2026). Les captures datent de la 2.x (quatre mini-jeux, huit
     aujourd'hui) : à refaire. Sa fiche App Store
     pointait vers appcraft31.vercel.app/glowmi*.html, jamais servies. */
  {
    slug: 'glowmi',
    name: 'Glowmi',
    category: 'game',
    status: 'available',
    store: {
      ios: 'https://apps.apple.com/fr/app/glowmi-animal-virtuel/id6776699294',
      android: 'https://play.google.com/store/apps/details?id=com.appcraft31.glowmi',
    },
    icon: '/assets/icons/glowmi.webp',
    // Captures de la 3.1 Unity (lecteur Mac de `MainScene.BuildMacPlayer`, `-showcase`, 786×1704, fr), 29/11/2026.
    screenshots: [
      { src: '/assets/glowmi-screen-maison.webp', alt: 'La maison : le compagnon « Heureux » coiffé d’un chapeau de paille, l’événement « Plein été — objets limités ! » et les boutons Nourrir, Laver, Dodo et Soigner' },
      { src: '/assets/glowmi-screen-jeux.webp', alt: 'L’écran Jeux : les quêtes du jour et les mini-jeux Séquence, Mémo des paires, Attrape-gourmandises, Tempo, Grimaces et « 1, 2, 3… Glowmi ! »' },
      { src: '/assets/glowmi-screen-glowmi-123.webp', alt: 'Le mini-jeu « 1, 2, 3… Glowmi ! » : « Avance quand il ne regarde pas ! », un petit personnage grimpe le long d’un tronc sous les cerisiers en fleur, chrono de 45 s et trois cœurs' },
      { src: '/assets/glowmi-screen-garde-robe-3.webp', alt: 'La garde-robe : onglets Tenues, Objets, Décor et Auras, et le compagnon essayé avec un nœud, des lunettes, une couronne, un chapeau de magicien ou de sorcière' },
    ],
    sdk: { ads: true, purchases: true, analytics: true, network: true, accounts: true },
    privacyUpdated: '2026-11-29',
  },
  {
    slug: 'zellige',
    name: 'Zellige',
    category: 'game',
    status: 'available',
    store: {
      ios: 'https://apps.apple.com/fr/app/zellige-tectonic-suguru/id6806969470',
      android: 'https://play.google.com/store/apps/details?id=com.appcraft31.zellige',
      web: playUrls('zellige'),
    },
    icon: '/assets/icons/zellige.svg',
    // Captures de la version Unity (`Zellige.Editor.Captures.StoreShots`, fr, iPhone 1320×2868).
    screenshots: [
      { src: '/assets/zellige-screen-accueil.webp', alt: "L'accueil est lui-même une grille de Tectonic : Continuer, Grille du jour et Comment jouer sont des blocs" },
      { src: '/assets/zellige-screen-partie.webp', alt: 'Le niveau 24, une grille 9×9 à moitié remplie, le bloc de la case sélectionnée cerné de bleu' },
      { src: '/assets/zellige-screen-indice.webp', alt: 'Un indice expliqué : « Ce bloc n’a plus qu’une case vide : il lui manque le 4 »' },
      { src: '/assets/zellige-screen-sombre.webp', alt: 'Le niveau 60 en thème sombre, une grande grille 12×12' },
    ],
    sdk: { ads: true, purchases: false, analytics: true, network: true, accounts: true },
    privacyUpdated: '2026-11-29',
  },
  {
    slug: 'pixelcraft',
    name: 'PixelCraft',
    category: 'game',
    status: 'available',
    store: {
      ios: 'https://apps.apple.com/fr/app/pixelcraft-coloriage-pixel/id6805811711',
      android: 'https://play.google.com/store/apps/details?id=com.appcraft31.pixelcraft',
    },
    icon: '/assets/icons/pixelcraft.svg',
    screenshots: [
      { src: '/assets/pixelcraft-screen-coloriage.webp', alt: 'Un renard à moitié colorié, numéros encore visibles' },
      { src: '/assets/pixelcraft-screen-timelapse.webp', alt: 'Le timelapse rejoue la création case par case' },
      { src: '/assets/pixelcraft-screen-libre.webp', alt: 'Le mode libre, en ambiance pastel' },
    ],
    sdk: { ads: true, purchases: false, analytics: true, network: true, accounts: false },
    privacyUpdated: '2026-11-29',
  },
  {
    slug: 'remindo',
    name: 'Remindo',
    category: 'app',
    status: 'available',
    store: {
      ios: 'https://apps.apple.com/fr/app/remindo-pense-b%C3%AAte-widget/id6800648765',
      android: 'https://play.google.com/store/apps/details?id=com.appcraft31.remindo',
    },
    icon: '/assets/icons/remindo.svg',
    screenshots: [
      { src: '/assets/remindo-accueil.webp', alt: "L'accueil de Remindo, avec Cortex" },
      { src: '/assets/remindo-ajout.webp', alt: "L'ajout d'une note en quelques gestes" },
      { src: '/assets/remindo-objectifs.webp', alt: "Le suivi des objectifs chiffrés" },
      { src: '/assets/remindo-widget.webp', alt: "Le widget d'écran d'accueil" },
    ],
    sdk: { ads: false, purchases: true, analytics: false, network: true, accounts: false },
    privacyUpdated: '2026-11-29',
  },
  {
    slug: 'holdfire',
    name: 'Hold Fire',
    category: 'game',
    status: 'available',
    store: {
      ios: 'https://apps.apple.com/fr/app/hold-fire-jeu-de-tourelle/id6801176503',
      android: 'https://play.google.com/store/apps/details?id=com.appcraft31.holdfire',
    },
    icon: '/assets/icons/holdfire.webp',
    // Captures brutes de la 3.0 Unity (`unity/Logs/shots` et `Logs/captures`, 13/11/2026, 1170×2532).
    screenshots: [
      { src: '/assets/holdfire-screen-vague.webp', alt: 'Secteur 1, Les Fourches : l’annonce « VAGUE 6 » pendant qu’un essaim d’ennemis magenta dévale les couloirs vers la base, tourelles cyan sur le couloir central et canon en bas de l’écran' },
      { src: '/assets/holdfire-screen-renforts.webp', alt: 'L’écran « RENFORTS » après la vague 5 : une carte au choix entre « Cadence gatling » (+12 % de cadence), « Prime » (+100 or) et la carte rare « Prototype Tesla »' },
      { src: '/assets/holdfire-screen-construction.webp', alt: 'La phase de construction : la zone de tir tracée autour d’un emplacement et le menu « CONSTRUIRE » qui compare Gatling, Mortier et DCA (DPS, coup, portée, prix)' },
      { src: '/assets/holdfire-screen-accueil.webp', alt: 'L’accueil : le logo néon « HOLD FIRE », le grade Or, la caisse du jour, « Reprendre · vague 12 », puis Arsenal, Hangar, Bestiaire et Réglages' },
    ],
    // Le réseau sert à la publicité et à Firebase (statistiques, plantages) ;
    // le jeu lui-même se joue hors ligne.
    sdk: { ads: true, purchases: false, analytics: true, network: true, accounts: false },
    privacyUpdated: '2026-11-29',
  },
  {
    slug: 'sudoku',
    name: 'Le Sudoku du jour',
    category: 'game',
    status: 'available',
    store: {
      ios: 'https://apps.apple.com/fr/app/le-sudoku-du-jour-irr%C3%A9gulier/id6799910748',
      android: 'https://play.google.com/store/apps/details?id=com.appcraft31.dailysudoku',
    },
    icon: '/assets/icons/sudoku.svg',
    // Captures de la 2.0 Unity (`Tools/unity.sh Sudoku.Editor.CapturesStore.Shots`, fr, iPhone), 29/11/2026.
    screenshots: [
      { src: '/assets/sudoku-screen-partie.webp', alt: 'Le niveau 28, un sudoku classique moyen en cours : chrono 01:35, trois cœurs, une ligne complétée cochée, et les boutons Annuler, Gomme, Notes et Indice' },
      { src: '/assets/sudoku-screen-accueil.webp', alt: 'L’accueil en manchette de journal « Le Sudoku du jour », édition n° 257 : « Jouer le niveau 28 », le défi du jour Sudoku X, les indices, classements, le carnet et les paramètres' },
      { src: '/assets/sudoku-screen-killer-nuit.webp', alt: 'Un sudoku killer en thème sombre « papier de nuit » : cages en pointillés avec leurs sommes et le rappel « Des cages dont les chiffres doivent former une somme »' },
      { src: '/assets/sudoku-screen-victoire.webp', alt: 'Le défi du jour résolu : tampon « Résolu – grille complète », « Édition terminée ! », 1 500 points, nouveau record, et « Revenir demain »' },
    ],
    sdk: { ads: true, purchases: true, analytics: true, network: false, accounts: false },
    privacyUpdated: '2026-11-19',
  },
  {
    slug: 'talon',
    name: 'Talon',
    category: 'game',
    status: 'available',
    store: {
      ios: 'https://apps.apple.com/fr/app/talon-solitaire-spider/id6796341428',
      android: 'https://play.google.com/store/apps/details?id=com.appcraft31.talon',
    },
    icon: '/assets/icons/talon.svg',
    screenshots: [
      { src: '/assets/talon-screen-accueil.webp', alt: "L'accueil de Talon" },
      { src: '/assets/talon-screen-par.webp', alt: "Une partie de Solitaire en cours, avec le par affiché" },
      { src: '/assets/talon-screen-victoire.webp', alt: "Une victoire, huit coups sous le par" },
    ],
    sdk: { ads: true, purchases: true, analytics: true, network: true, accounts: false },
    privacyUpdated: '2026-12-30',
  },
  {
    slug: 'tinta',
    name: 'Tinta',
    category: 'game',
    status: 'available',
    store: {
      ios: 'https://apps.apple.com/fr/app/tinta-couronnes-star-battle/id6787122341',
      // Sur Google Play aussi (vérifié le 4 décembre 2026, Android 8.0+).
      android: 'https://play.google.com/store/apps/details?id=com.appcraft31.tinta',
      // La grille du jour, jouable dans le navigateur (`/jouer/tinta.html`).
      web: tintaPlayUrls(),
    },
    icon: '/assets/icons/tinta.svg',
    screenshots: [],
    sdk: { ads: true, purchases: true, analytics: true, network: true, accounts: true },
    privacyUpdated: '2026-11-26',
  },
  {
    slug: 'binero',
    name: 'Binero',
    category: 'game',
    status: 'available',
    store: {
      ios: 'https://apps.apple.com/fr/app/binero-sudoku-binaire/id6782013644',
      android: 'https://play.google.com/store/apps/details?id=com.appcraft31.binero',
      web: playUrls('binero'),
    },
    icon: '/assets/icons/binero.svg',
    // Captures de la version Unity 2.2 (pilote `ScreenshotDriver`, simulateur iPhone, fr).
    screenshots: [
      { src: '/assets/binero-screen-partie.webp', alt: 'Le niveau 12, une grille 8×8 en cours : des 0 orange et des 1 verts, des cases encore vides' },
      { src: '/assets/binero-screen-defis.webp', alt: 'Trois défis chaque jour : Facile 6×6, Normal 10×10 et Expert 14×14' },
      { src: '/assets/binero-screen-jour.webp', alt: 'La grille du jour en Expert, une 14×14' },
      { src: '/assets/binero-screen-victoire.webp', alt: 'Grille du jour résolue : temps, indices, pièces gagnées et une série de 6 jours' },
    ],
    sdk: { ads: true, purchases: true, analytics: true, network: true, accounts: true },
    privacyUpdated: '2026-11-29',
  },
  {
    slug: 'glyphe',
    name: 'Glyphe',
    category: 'game',
    status: 'available',
    store: { ios: 'https://apps.apple.com/fr/app/glyphe-code-secret-du-jour/id6784743658' },
    icon: '/assets/icons/glyphe.svg',
    screenshots: [],
    sdk: { ads: true, purchases: true, analytics: true, network: true, accounts: true },
    privacyUpdated: '2026-11-29',
  },
  {
    slug: 'zenkuro',
    name: 'Zenkuro',
    category: 'game',
    status: 'available',
    store: {
      ios: 'https://apps.apple.com/fr/app/zenkuro-kakuro-jeu-de-logique/id6787019507',
      android: 'https://play.google.com/store/apps/details?id=com.appcraft31.kakuro',
    },
    icon: '/assets/icons/zenkuro.svg',
    screenshots: [],
    sdk: { ads: true, purchases: true, analytics: true, network: true, accounts: false },
    privacyUpdated: '2026-11-13',
    privacySlug: 'zenkuro-privacy',
    legacySlugs: ['zenkuto'],
    legacyPrivacySlugs: ['zenkuto-privacy'],
  },
  {
    slug: 'contree',
    name: 'Contrée',
    category: 'game',
    status: 'available',
    store: { ios: 'https://apps.apple.com/fr/app/contr%C3%A9e-belote-coinche/id6790448405' },
    icon: '/assets/icons/contree.svg',
    screenshots: [
      { src: '/assets/contree-screen-table.webp', alt: 'Un pli en cours : As, 10 et 8 de pique sur le tapis, la main du joueur avec Valet, 9, As, Roi et Dame de cœur' },
      { src: '/assets/contree-screen-tutoriel.webp', alt: 'Le tutoriel, leçon « Couper » : le 7 de cœur d’atout coupe l’As de trèfle, réponse validée' },
      { src: '/assets/contree-screen-victoire.webp', alt: 'Fin de partie gagnée 1065 à 577 : contrat 120 cœur réussi, +20 pièces' },
    ],
    sdk: { ads: true, purchases: true, analytics: true, network: true, accounts: true },
    privacyUpdated: '2026-11-29',
    // Pas de `free` depuis la 1.3.2 : achats facultatifs « Sans publicité » et
    // packs de pièces (Contree/Store/StoreManager.swift).
    privacySlug: 'contree-privacy',
  },
  {
    slug: 'keeply',
    name: 'Keeply',
    category: 'app',
    status: 'available',
    store: { ios: 'https://apps.apple.com/fr/app/keeply-tri-transfert-photo/id6786308238' },
    icon: '/assets/icons/keeply.svg',
    ogImage: '/assets/keeply-og.png',
    screenshots: [
      { src: '/assets/keeply-screen-missions.webp', alt: "Les missions de tri proposées par Keeply" },
      { src: '/assets/keeply-screen-trier.webp', alt: "Le tri photo par balayage" },
    ],
    sdk: { ads: false, purchases: true, analytics: true, network: true, accounts: false },
    privacyUpdated: '2026-11-29',
  },
  {
    slug: 'combo',
    name: 'SquareLink',
    category: 'game',
    status: 'available',
    store: { ios: 'https://apps.apple.com/fr/app/squarelink-dominos-%C3%A0-4-c%C3%B4t%C3%A9s/id6773255081' },
    icon: '/assets/combo-icon.png',
    // Captures de la 3.0 Unity (tests PlayMode, `unity/Assets/Art/Captures~`, 27/11/2026, 780×1688, fr ; badge de test masqué).
    screenshots: [
      { src: '/assets/combo-screen-voyage-niveau.webp', alt: 'Une partie du mode Voyage, niveau 8 : 700 points, objectif « 1 encastrement parfait », les deux carrés mascottes au-dessus du plateau 7×7, des tuiles à quatre faces numérotées, trois tuiles en main et la pioche de 60' },
      { src: '/assets/combo-screen-duel-rival.webp', alt: 'Le Duel contre le carré vert : « Niveau du Rival — Choisis la force du carré vert », entre Facile, Normal et Difficile' },
      { src: '/assets/combo-screen-bilan-record.webp', alt: 'Le bilan d’une partie Infini en grand plateau : « Partie terminée », score final 30 000, « Nouveau record ! », passage au niveau 9 (+210 XP) et titre « Stratège » débloqué' },
      { src: '/assets/combo-screen-accueil-modes.webp', alt: 'L’accueil de squarelink, « Chaque face compte. » : Défi quotidien, Voyage (3 / 100 niveaux), Infini et Duel « Affronte le carré vert »' },
    ],
    sdk: { ads: true, purchases: true, analytics: true, network: true, accounts: true },
    privacyUpdated: '2026-11-27',
  },
  {
    slug: 'randompix',
    name: 'randompix',
    category: 'game',
    status: 'available',
    store: {
      ios: 'https://apps.apple.com/fr/app/randompix-devine-la-photo/id6773356363',
      android: 'https://play.google.com/store/apps/details?id=com.appcraft31.randompix',
    },
    icon: '/assets/randompix-icon.png',
    // Captures réelles de l'app (`randompix/design/captures`, iPhone 6,9", fr).
    screenshots: [
      { src: '/assets/randompix-screen-manche.webp', alt: "Une manche : la photo d'un chien au milieu d'un salon saccagé, le compte à rebours, et quatre joueurs à désigner" },
      { src: '/assets/randompix-screen-vote.webp', alt: '« Qui de nous ? » : chacun vote pour le joueur le plus susceptible de rater son avion' },
      { src: '/assets/randompix-screen-podium.webp', alt: 'Fin de partie : Léa remporte le podium, les scores des quatre joueurs et le bouton Rejouer' },
    ],
    sdk: { ads: true, purchases: true, analytics: true, network: false, accounts: false },
    privacyUpdated: '2026-11-09',
  },
  {
    slug: 'graviwords',
    name: 'GraviWords',
    category: 'game',
    status: 'available',
    store: {
      ios: 'https://apps.apple.com/fr/app/graviwords-jeu-de-mots-m%C3%AAl%C3%A9s/id6776174390',
      android: 'https://play.google.com/store/apps/details?id=com.appcraft31.graviword',
    },
    icon: '/assets/graviwords-icon.webp',
    // Captures de la 3.0 Unity (build de développement au simulateur, scènes `-screenshotGame/Power/Daily/Menu` de `ScreenshotScene.cs`, 1206×2622, fr), 29/11/2026.
    screenshots: [
      { src: '/assets/graviwords-screen-partie.webp', alt: 'Une partie : le mot ÉTOILE tracé en zigzag à travers les lettres néon, +54 points, 4 820 au score, la jauge d’énergie et le Marteau à 30 %' },
      { src: '/assets/graviwords-screen-bombe.webp', alt: 'Le pouvoir Bombe armé : un cercle rouge vise une zone de la grille, avec la consigne « Touche une zone à faire exploser »' },
      { src: '/assets/graviwords-screen-defi-du-jour.webp', alt: 'La fin du défi n° 23 : « GAME OVER », 8 460 points, « NOUVEAU RECORD ! », 21 mots, combo ×4, le mot le plus long GALAXIE, +239 pièces et une série de 7 jours' },
      { src: '/assets/graviwords-screen-accueil.webp', alt: 'L’accueil rétro de GraviWords : le titre néon devant un soleil couchant, record 12 480, et les boutons Jouer, Défi du jour n° 23, Boutique et Classement' },
    ],
    sdk: { ads: true, purchases: true, analytics: true, network: false, accounts: true },
    privacyUpdated: '2026-11-23',
  },
  {
    slug: 'orbis',
    name: 'Orbis',
    category: 'game',
    status: 'available',
    store: { ios: 'https://apps.apple.com/fr/app/orbis-jeu-de-r%C3%A9flexes/id6763065365' },
    icon: '/assets/orbis-icon.webp',
    // Captures de la 3.0 Unity (`Tools/unity.sh Orbis.Editor.StoreCaptures.Run`, 1320×2868, fr), 29/11/2026.
    screenshots: [
      { src: '/assets/orbis-screen-partie.webp', alt: 'Une partie au niveau 7 : l’arène remplie de planètes bleues, orange, vertes et violettes que traversent des météorites en feu, 65 % sur 75 % visés et 375 830 points' },
      { src: '/assets/orbis-screen-accueil.webp', alt: 'L’accueil : « Orbis — complète ton système », « Coffre offert », « Jouer · niveau 19 », le défi du jour et les modes Survie, L’Étau (nouveau), Rythme et Bombe' },
      { src: '/assets/orbis-screen-carte-du-ciel.webp', alt: 'La carte du ciel : la constellation du Cygne, 8 étoiles allumées sur 10, les niveaux 11 à 20 et « Constellation complète : un coffre d’or offert »' },
      { src: '/assets/orbis-screen-victoire.webp', alt: '« Niveau 2 complet » : trois étoiles, +50 Éclats, et les boutons Suivant, « Doubler mes Éclats » et Carte du ciel' },
    ],
    sdk: { ads: true, purchases: true, analytics: true, network: false, accounts: true },
    privacyUpdated: '2026-11-22',
  },
  {
    slug: 'tengo',
    name: 'tenGO',
    category: 'game',
    status: 'available',
    store: {
      ios: 'https://apps.apple.com/fr/app/ten-go-jeu-de-maths-addition/id6762470649',
      android: 'https://play.google.com/store/apps/details?id=com.appcraft31.tengo',
    },
    icon: '/assets/icons/tengo.svg',
    // Captures de la version Unity 4.0 (`TenGo.Editor.StoreShots`, fr, iPhone 1320×2868).
    screenshots: [
      { src: '/assets/tengo-menu.webp', alt: "L'accueil : Jouer, le défi du jour, et les modes Rush, Duel et Puzzles" },
      { src: '/assets/tengo-chain.webp', alt: 'Une chaîne de bulles reliées dont la somme fait 10 : +200 points' },
      { src: '/assets/tengo-flower.webp', alt: 'Une longue chaîne fait éclore une fleur qui multiplie les points par trois' },
      { src: '/assets/tengo-brain.webp', alt: 'Ton cerveau : coup d’œil, vision, anticipation et le carnet des 41 façons de faire 10' },
    ],
    sdk: { ads: true, purchases: true, analytics: true, network: true, accounts: true },
    privacyUpdated: '2026-11-29',
  },
  {
    slug: 'meliz',
    name: 'Mêliz',
    category: 'game',
    status: 'available',
    store: {
      ios: 'https://apps.apple.com/fr/app/m%C3%AAliz-mots-m%C3%AAl%C3%A9s-labymel/id6767558990',
      android: 'https://play.google.com/store/apps/details?id=com.appcraft31.meliz',
      web: playUrls('meliz'),
    },
    icon: '/assets/meliz-icon.webp',
    // Captures de la 3.0 Unity (`Tools/unity.sh Meliz.Editor.Captures.Store`, fr, iPhone), 29/11/2026.
    screenshots: [
      { src: '/assets/meliz-screen-grille.webp', alt: 'Une grille de mots mêlés sur le thème Animaux : quatre mots trouvés surlignés en couleurs, le mot mystère « Petite boule couverte de piquants (8) » et la liste des mots à trouver' },
      { src: '/assets/meliz-screen-labymel.webp', alt: 'Le mode Labymel : de grosses lettres où les mots trouvés tracent un chemin, l’énigme « Géant vert et jaune d’Amérique du Sud » et les pays à retrouver' },
      { src: '/assets/meliz-screen-defi-du-jour.webp', alt: 'Le défi du jour « Émotions » réussi en 03:48 : 3e sur 17, les pièces à gagner selon le classement, une série de 6 jours et le classement du jour' },
      { src: '/assets/meliz-screen-accueil.webp', alt: 'L’accueil de Mêliz : Continuer, Défi du jour, Mode histoire, Mode libre et Boutique, puis Scores et Classements' },
    ],
    sdk: { ads: true, purchases: true, analytics: true, network: false, accounts: false },
    privacyUpdated: '2026-11-13',
  },
  {
    slug: 'motfleche',
    name: 'Mots Fléchés',
    category: 'game',
    status: 'available',
    store: { ios: 'https://apps.apple.com/fr/app/mots-fl%C3%A9ch%C3%A9s-r%C3%A9tro-crois%C3%A9s/id6762137189' },
    icon: '/assets/mf-icon.webp',
    screenshots: [
      { src: '/assets/mf-menu.webp', alt: "Le menu des Mots Fléchés" },
      { src: '/assets/mf-grille-vide.webp', alt: "Une grille vierge, prête à remplir" },
      { src: '/assets/mf-jeu.webp', alt: "Une grille en cours de résolution" },
      { src: '/assets/mf-jeu-avance.webp', alt: "Une grille presque terminée" },
      { src: '/assets/mf-boutique.webp', alt: "La boutique du jeu" },
    ],
    sdk: { ads: true, purchases: true, analytics: true, network: true, accounts: true },
    privacyUpdated: '2026-12-31',
  },
  {
    slug: 'shizuku',
    name: 'Shizuku',
    category: 'app',
    status: 'available',
    store: { ios: 'https://apps.apple.com/fr/app/shizuku-minuteur-caf%C3%A9-filtre/id6777961527' },
    icon: '/assets/icons/shizuku.svg',
    screenshots: [],
    sdk: { ads: false, purchases: true, analytics: true, network: true, accounts: false },
    privacyUpdated: '2026-12-29',
  },
  {
    slug: 'poddroid',
    name: 'PodDroid',
    category: 'app',
    status: 'available',
    store: { android: 'https://play.google.com/store/apps/details?id=com.appcraft31.poddroid' },
    icon: '/assets/icons/poddroid.svg',
    screenshots: [],
    sdk: { ads: true, purchases: false, analytics: false, network: true, accounts: false },
    privacyUpdated: '2026-11-29',
  },
  {
    slug: 'ecopompe',
    name: 'EcoPompe',
    category: 'app',
    status: 'available',
    store: {
      ios: 'https://apps.apple.com/fr/app/ecopompe-prix-essence-gazole/id6761409265',
      android: 'https://play.google.com/store/apps/details?id=com.appcraft31.ecopompe',
    },
    icon: '/assets/logo_ecopompe.webp',
    screenshots: [
      { src: '/assets/ecopompe-recherche.webp', alt: "La recherche de stations-service" },
      { src: '/assets/ecopompe-moins-cher.webp', alt: "La station la moins chère à proximité" },
      { src: '/assets/ecopompe-detail.webp', alt: "Le détail d'une station et ses prix" },
      { src: '/assets/ecopompe-favoris.webp', alt: "Les stations mises en favoris" },
    ],
    sdk: { ads: false, purchases: true, analytics: false, network: true, accounts: false },
    privacyUpdated: '2026-11-29',
  },
  /*
   * Outil interne du studio, non listé (`unlisted`). Sa page existe parce que
   * l'écran de consentement OAuth de Google réclame une page d'accueil et une
   * politique de confidentialité publiques avant de laisser publier un client
   * demandant le périmètre `admob.readonly`.
   *
   * `ads: false` n'est pas une inattention : l'application *lit* les revenus
   * AdMob d'un compte, elle n'affiche aucune annonce et n'embarque aucune
   * régie. Le mot « AdMob » y est partout, le SDK publicitaire nulle part.
   * Son projet (`~/essaies_dev/Admob`) est d'ailleurs hors du périmètre de
   * `npm run audit:sdk`, qui ne parcourt que `~/StudioProjects`.
   */
  {
    slug: 'admob-companion',
    name: 'AdMob Companion',
    category: 'app',
    status: 'soon',
    store: {},
    icon: '/assets/icons/admob-companion.svg',
    screenshots: [],
    sdk: { ads: false, purchases: false, analytics: false, network: true, accounts: true },
    privacyUpdated: '2026-09-06',
    unlisted: true,
  },
  /* Tréfonds — en développement (com.appcraft31.trefonds, Unity 6), ni annoncé
     ni publié le 31 décembre 2026. Sa page sert d'adresse d'assistance aux fiches
     store. À l'annonce : retirer `unlisted` et `unannounced`. Captures : parties
     automatiques du jeu, 1320×2868. */
  {
    slug: 'trefonds',
    name: 'Tréfonds',
    category: 'game',
    status: 'soon',
    store: {},
    icon: '/assets/icons/trefonds.webp',
    screenshots: [
      { src: '/assets/trefonds-screen-grille.webp', alt: 'Une grille de Shikaku en cours : une opale apparaît sous une dalle brisée, la pioche est à 97 et la profondeur à 90 m' },
      { src: '/assets/trefonds-screen-camp.webp', alt: 'Le camp à 120 m : le contenu du sac, puis le choix entre descente facile, descente difficile et remonter' },
      { src: '/assets/trefonds-screen-fossile.webp', alt: 'La collection, onglet Fossiles : le squelette du ptérosaure exposé dans sa galerie' },
      { src: '/assets/trefonds-screen-forge.webp', alt: 'La forge : la pioche de quartz, 150 points de vie, prête à être forgée' },
      { src: '/assets/trefonds-screen-jour.webp', alt: 'La descente du jour : trouver le crabe fossile à 60 m et le rapporter' },
      { src: '/assets/trefonds-screen-decor.webp', alt: 'Mon camp : la tente, le feu, le gramophone et les autres décors gagnés' },
    ],
    sdk: { ads: true, purchases: false, analytics: false, network: true, accounts: false },
    privacyUpdated: '2026-12-31',
    unlisted: true,
    unannounced: true,
  },
];

/** Les pages de présentation à engendrer. */
export const APP_SLUGS = APPS.filter((a) => !a.privacyOnly).flatMap((a) => [a.slug, ...(a.legacySlugs ?? [])]);

/**
 * Les produits qui se montrent : accueil, pied de page, sitemap.
 *
 * `APPS` reste la liste complète — c'est elle qui engendre les pages, y
 * compris celles des outils internes. Toute liste destinée à un lecteur passe
 * par ici, sans quoi un outil interne réapparaîtrait dans le portfolio.
 */
export const VISIBLE_APPS = APPS.filter((a) => !a.unlisted);

export function getApp(slug: string): AppData | undefined {
  return APPS.find((a) => a.slug === slug || a.legacySlugs?.includes(slug));
}

/**
 * Nom de fichier de la politique. Deux pages historiques s'écartent de la
 * convention et sont figées : leurs URLs figurent dans des fiches store validées.
 */
export function privacyFileSlug(app: AppData): string {
  return app.privacySlug ?? app.slug;
}

/** Retrouve une app depuis le nom de fichier de sa politique. */
export function getAppByPrivacySlug(fileSlug: string): AppData | undefined {
  return APPS.find(
    (a) => privacyFileSlug(a) === fileSlug || a.legacyPrivacySlugs?.includes(fileSlug),
  );
}

/** Tous les noms de fichiers de politiques, y compris les exceptions et les anciennes URL. */
export const PRIVACY_SLUGS = APPS.flatMap((a) => [
  privacyFileSlug(a),
  ...(a.legacyPrivacySlugs ?? []),
]);

export function privacyPath(app: AppData): string {
  return `/privacy/${privacyFileSlug(app)}.html`;
}

/** Chemin de la page marketing (URL de support et URL marketing des fiches store). */
export function appPath(app: AppData): string {
  return `/apps/${app.slug}.html`;
}
