/**
 * Version en ligne et date de dernière mise à jour sur l'App Store, relevées
 * par `npm run update:versions` (voir `scripts/update-store-versions.mjs`).
 *
 * Signal de fraîcheur pour les moteurs (`softwareVersion`, `dateModified`) et
 * pour le visiteur. Une app absente du relevé (Android seul, pas encore
 * publiée) n'affiche rien plutôt qu'une valeur devinée.
 */

import versions from '@/content/store-versions.json';
import { LANG_META, type Lang } from './types';

export interface StoreVersion {
  version: string;
  /** Date ISO (AAAA-MM-JJ) de la version en ligne. */
  updated: string;
  /** Nom de l'app sur sa fiche App Store. */
  storeName?: string;
  /** Prix de téléchargement, dans la devise de la vitrine française. */
  price?: number | null;
  /**
   * Langues annoncées par la fiche. Peu fiable pour les jeux Unity et Godot,
   * qui n'en déclarent souvent qu'une : ne pas l'afficher comme un fait.
   */
  languages?: string[];
  minimumOs?: string | null;
  /** Conçue aussi pour l'iPad (`iosUniversal`), pas seulement compatible. */
  ipad?: boolean;
  contentRating?: string | null;
}

const VERSIONS: Record<string, StoreVersion> = versions;

export function storeVersion(slug: string): StoreVersion | undefined {
  return VERSIONS[slug];
}

/** « 1 décembre 2026 », « December 1, 2026 »… dans la langue de la page. */
export function formatUpdated(lang: Lang, iso: string): string {
  return new Intl.DateTimeFormat(LANG_META[lang].htmlLang, {
    dateStyle: 'long',
    timeZone: 'UTC',
  }).format(new Date(`${iso}T00:00:00Z`));
}
