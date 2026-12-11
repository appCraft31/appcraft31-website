/**
 * Guides : règles, techniques et grilles à imprimer des jeux de logique du
 * studio. Ils répondent à ce qu'on cherche vraiment avant de télécharger un
 * jeu (« règles du takuzu », « takuzu à imprimer », « suguru règles ») et
 * renvoient vers la grille jouable en ligne et vers l'app.
 *
 * Chaque guide n'existe que dans les langues où il est rédigé (fr et en pour
 * l'instant) : pas de page de repli, donc pas de doublon à canonicaliser. Le
 * chemin se traduit — `/guides/takuzu-rules.html`, `/fr/guides/regles-du-takuzu.html`
 * — et `hreflang` relie les deux.
 */

import { TAKUZU_PRINTABLE, TAKUZU_RULES } from '@/content/guides/takuzu';
import { TECTONIC_RULES } from '@/content/guides/tectonic';
import { DEFAULT_LANG, LANGS, type Lang } from './types';
import { localizedUrl } from './i18n';

export type GuideLang = 'fr' | 'en';
export const GUIDE_LANGS: GuideLang[] = ['fr', 'en'];

/**
 * Exemples dessinés dans le texte : de vraies positions, rendues en HTML
 * (lisibles sans JavaScript) et contrôlées par `scripts/check-guides.mjs`.
 */
/** Une source citée : un lien vers une référence extérieure, vérifiée. */
export interface GuideSource {
  label: string;
  url: string;
}

export type GuideBlock =
  | {
      kind: 'p';
      text: string;
      /** Références qui étayent le paragraphe, affichées à sa suite. */
      sources?: GuideSource[];
    }
  | { kind: 'list'; items: string[] }
  | {
      kind: 'takuzu';
      /** Une chaîne par ligne : `0`, `1` ou `.` (case vide). */
      rows: string[];
      /** Index (ligne × largeur + colonne) des cases déduites, mises en valeur. */
      deduced: number[];
      caption: string;
    }
  | {
      kind: 'tectonic';
      /** Une chaîne par ligne : chiffre ou `.`. */
      rows: string[];
      /** Même forme : une lettre par bloc. */
      regions: string[];
      deduced: number[];
      caption: string;
    };

export interface GuideSection {
  title: string;
  blocks: GuideBlock[];
}

export interface GuideCopy {
  /** `<title>`, sans le suffixe du site. */
  title: string;
  description: string;
  kicker: string;
  /** Libellé court, pour le pied de page. */
  short: string;
  h1: string;
  intro: string;
  sections: GuideSection[];
  faq?: { question: string; answer: string }[];
  ctaTitle: string;
  ctaBody: string;
}

export interface Guide {
  id: string;
  /** L'app dont le guide parle (slug du registre). */
  app: string;
  kind: 'article' | 'printable';
  slugs: Record<GuideLang, string>;
  /** Date de dernière révision, ISO. */
  updated: string;
  copy: Partial<Record<GuideLang, GuideCopy>>;
  /** Guides liés, affichés en pied de page. */
  related: string[];
}

export const GUIDES: Guide[] = [TAKUZU_RULES, TAKUZU_PRINTABLE, TECTONIC_RULES];

export function getGuide(id: string): Guide | undefined {
  return GUIDES.find((guide) => guide.id === id);
}

export function guideBySlug(lang: GuideLang, slug: string): Guide | undefined {
  return GUIDES.find((guide) => guide.slugs[lang] === slug && guide.copy[lang]);
}

export function guidePath(guide: Guide, lang: GuideLang): string {
  return `/guides/${guide.slugs[lang]}.html`;
}

export function guideUrl(guide: Guide, lang: GuideLang): string {
  return localizedUrl(lang, guidePath(guide, lang));
}

export function guideLangs(guide: Guide): GuideLang[] {
  return GUIDE_LANGS.filter((lang) => guide.copy[lang]);
}

/**
 * Adresses du sélecteur de langue : la version du guide quand elle existe,
 * l'accueil de la langue sinon (jamais un lien mort).
 */
export function guideLangUrls(guide: Guide): Record<Lang, string> {
  return Object.fromEntries(
    LANGS.map((lang) => [
      lang,
      (lang === 'fr' || lang === 'en') && guide.copy[lang]
        ? guideUrl(guide, lang)
        : localizedUrl(lang, '/'),
    ]),
  ) as Record<Lang, string>;
}

/** Table `hreflang` d'un guide. */
export function guideAlternates(guide: Guide): Record<string, string> {
  const out: Record<string, string> = {};
  for (const lang of guideLangs(guide)) out[lang] = guideUrl(guide, lang);
  const fallback = guide.copy[DEFAULT_LANG as GuideLang] ? (DEFAULT_LANG as GuideLang) : guideLangs(guide)[0];
  out['x-default'] = guideUrl(guide, fallback);
  return out;
}
