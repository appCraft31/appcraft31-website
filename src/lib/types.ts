/**
 * Types du système d'univers.
 *
 * Chaque app est décrite une seule fois : `lib/apps.ts` porte les faits
 * (vérifiables dans le code de l'app), `content/themes.ts` son univers
 * graphique, `content/apps/<slug>/page-copy.ts` ses textes, et
 * `content/privacy-facts.ts` ce qu'elle fait des données.
 */

export type Lang = 'fr' | 'en' | 'ja' | 'ko' | 'es' | 'de';

export const LANGS: readonly Lang[] = ['fr', 'en', 'ja', 'ko', 'es', 'de'] as const;

/**
 * Langue des adresses sans préfixe (`/`, `/apps/<slug>.html`…) : l'anglais
 * depuis le 04/12/2026. Le français est servi sous `/fr/…`.
 */
export const DEFAULT_LANG: Lang = 'en';

/**
 * Langue de référence du contenu : le français est rédigé en premier et sert
 * de repli quand une traduction manque. À ne pas confondre avec DEFAULT_LANG.
 */
export const SOURCE_LANG: Lang = 'fr';

export const LANG_META: Record<
  Lang,
  { label: string; flag: string; htmlLang: string; ogLocale: string }
> = {
  fr: { label: 'Français', flag: '🇫🇷', htmlLang: 'fr', ogLocale: 'fr_FR' },
  en: { label: 'English', flag: '🇬🇧', htmlLang: 'en', ogLocale: 'en_US' },
  ja: { label: '日本語', flag: '🇯🇵', htmlLang: 'ja', ogLocale: 'ja_JP' },
  ko: { label: '한국어', flag: '🇰🇷', htmlLang: 'ko', ogLocale: 'ko_KR' },
  es: { label: 'Español', flag: '🇪🇸', htmlLang: 'es', ogLocale: 'es_ES' },
  de: { label: 'Deutsch', flag: '🇩🇪', htmlLang: 'de', ogLocale: 'de_DE' },
};

export type Category = 'app' | 'game';
export type Status = 'available' | 'soon';

/** Moteurs de fond disponibles dans `src/components/backdrops/`. */
export type Backdrop =
  | 'neon-grid'
  | 'starfield'
  | 'paper-ink'
  | 'soft-bubbles'
  | 'card-felt'
  | 'waveform'
  | 'blueprint'
  | 'road'
  | 'zen';

/** Intensité du mouvement, toujours annulée par `prefers-reduced-motion`. */
export type Motion = 'calm' | 'medium' | 'high';

export type BorderStyle = 'hard' | 'soft' | 'organic' | 'none';

export interface Palette {
  /** Couleur du texte principal sur `paper`. */
  ink: string;
  /** Fond de page. */
  paper: string;
  /** Fond des blocs posés sur `paper`. */
  surface: string;
  accent: string;
  accentAlt: string;
  /**
   * Variante de l'accent réservée au texte, quand l'accent du produit est trop
   * clair pour être lu sur son propre fond (un rose pastel sur beige, un vert
   * menthe sur blanc). Sans elle, `accent` sert aussi au texte.
   */
  accentText?: string;
  /** Halo/lueur, en rgba pour pouvoir être superposée. */
  glow: string;
  /**
   * Couleur des structures du décor (grille, filets), quand l'app la
   * distingue de son accent : un violet « système » sous un magenta
   * « signature ». Sans elle, le décor prend l'accent.
   */
  line?: string;
}

export interface AppTheme {
  palette: Palette;
  /** Piles CSS référençant les variables de `lib/fonts-universe.ts`. */
  fonts: {
    display: string;
    body: string;
    /**
     * Police des chiffres (tableau de score), quand l'app en a une à part.
     * Sans elle, les chiffres prennent la police de titre.
     */
    numeric?: string;
  };
  backdrop: Backdrop;
  shape: { radius: number; border: BorderStyle };
  motion: Motion;
  /** Ordre des blocs de la page marketing. */
  layout: SectionId[];
}

export type SectionId =
  | 'hero-full'
  | 'hero-split'
  | 'hero-offset'
  | 'stat-band'
  | 'how-it-plays'
  | 'features'
  | 'gallery-tilt'
  | 'gallery-stack'
  | 'gallery-device'
  /* Schéma annoté : pour un jeu sans captures, montrer sa scène expliquée. */
  | 'diagram'
  | 'rules'
  | 'privacy'
  /* Questions fréquentes : rendues en clair et reprises en `FAQPage`. */
  | 'faq'
  | 'cta';

export interface StoreLinks {
  ios?: string;
  android?: string;
  /**
   * Version jouable dans le navigateur, s'il y en a une : une adresse unique
   * (le jeu gère sa langue) ou une adresse par langue.
   */
  web?: string | Record<Lang, string>;
}

export interface Screenshot {
  src: string;
  /** Description de ce que montre la capture, pour l'attribut alt. */
  alt: string;
  /**
   * Capture prise en paysage (jeu tenu à l'horizontale, comme Vroomics).
   * Sans ce drapeau, la capture est cadrée comme un portrait de téléphone.
   */
  landscape?: boolean;
}

/** Un chiffre vérifié dans le code de l'app (niveaux, modes, thèmes…). */
export interface Stat {
  value: string;
  label: string;
}

export interface AppData {
  slug: string;
  /** Nom affiché, tel que `CFBundleDisplayName`. */
  name: string;
  category: Category;
  status: Status;
  store: StoreLinks;
  /**
   * Store unique visé par une app pas encore publiée. Sans lui, le message
   * d'attente annonce « l'App Store et Google Play » ; une app réservée à
   * l'iPhone ne doit pas promettre une version Android.
   */
  soonOn?: 'ios' | 'android';
  /**
   * Second store annoncé pour une app déjà publiée sur l'autre : un court
   * « Bientôt sur Google Play » s'affiche sous le badge existant. À retirer
   * dès que le lien `store` correspondant est ajouté.
   */
  soonAlso?: 'ios' | 'android';
  icon: string;
  /** Image de partage (Open Graph), quand l'app en a une dessinée. */
  ogImage?: string;
  screenshots: Screenshot[];
  /** SDK réellement liés — source de vérité de la politique de confidentialité. */
  sdk: {
    ads: boolean;
    purchases: boolean;
    analytics: boolean;
    network: boolean;
    accounts: boolean;
  };
  /** Date de dernière mise à jour de la politique, format ISO. */
  privacyUpdated: string;
  /**
   * Téléchargement gratuit, sans achat intégré — vérifié dans le code de
   * l'app et sur sa fiche store. Seul cas où le JSON-LD déclare une `offers`
   * (prix 0) : un prix nul est un fait, pas une estimation.
   */
  free?: boolean;
  /**
   * Produit non listé : ses deux pages sont bien engendrées et servies, mais
   * il n'apparaît ni sur l'accueil, ni dans le pied de page, ni dans le
   * sitemap, et ses pages portent un `noindex`.
   *
   * Sert aux outils internes du studio, qui ont besoin d'URL publiques —
   * l'écran de consentement OAuth de Google exige une page d'accueil et une
   * politique de confidentialité accessibles — sans pour autant avoir leur
   * place dans le portfolio.
   */
  unlisted?: boolean;
  /**
   * Produit destiné aux stores, mais pas encore annoncé. Va avec `unlisted` :
   * la page reste hors de l'accueil et des moteurs, et affiche « Bientôt » au
   * lieu de « Outil interne ». Sert d'adresse d'assistance pendant la
   * préparation des fiches. À retirer, avec `unlisted`, le jour de l'annonce.
   */
  unannounced?: boolean;
  /**
   * Jeu pas encore annoncé : seule sa politique est servie, dans les six
   * langues. AdMob exige son adresse avant la sortie, pour le message de
   * consentement. Va toujours avec `unlisted` ; à retirer, avec lui, quand la
   * page de présentation est écrite.
   */
  privacyOnly?: boolean;
  /**
   * Nom de fichier de la politique quand il s'écarte du slug.
   * Deux pages sont dans ce cas (`contree-privacy`, `zenkuro-privacy`) : leurs
   * URLs figurent dans des fiches store validées et ne doivent pas bouger.
   */
  privacySlug?: string;
  /**
   * Anciens slugs marketing dont l'URL doit rester servie.
   * Le slug de Zenkuro portait une coquille (`zenkuto`) ; elle est corrigee,
   * mais `apps/zenkuto.html` figure dans une fiche App Store validee et
   * continue donc d'etre generee, avec un canonique vers la nouvelle adresse.
   */
  legacySlugs?: string[];
  /** Idem pour le nom de fichier de la politique de confidentialite. */
  legacyPrivacySlugs?: string[];
}

export interface AppCopy {
  tagline: string;
  /** Accroche du hero, en deux temps : la seconde partie est mise en valeur. */
  headline: { lead: string; highlight: string };
  intro: string;
  stats: Stat[];
  sections: CopySection[];
  cta: { title: string; body: string };
  /** Description courte pour la carte de l'accueil et les métadonnées. */
  meta: { title: string; description: string };
  chips: string[];
  /**
   * Questions fréquentes, affichées par le bloc `faq` et reprises mot pour
   * mot dans le `FAQPage` du JSON-LD : Google exige que les deux concordent.
   */
  faq?: { question: string; answer: string }[];
  /** Compléments schema.org, dans la langue de la page. */
  schema?: {
    /** Autres noms sous lesquels on cherche l'app (nom store, synonymes). */
    alternateName?: string[];
    featureList?: string[];
  };
}

export interface CopySection {
  id: SectionId;
  kicker?: string;
  title: string;
  body?: string;
  items?: { title: string; body: string }[];
}
