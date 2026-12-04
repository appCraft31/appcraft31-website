/**
 * Faits vérifiés qu'on ne peut pas déduire du registre ni de la fiche store :
 * le genre en clair, le jeu hors ligne, l'inscription, le nombre de langues.
 *
 * La fiche technique des pages produit (`AppFacts`) affiche d'abord ce qui se
 * déduit sans risque — plateformes et publicité du registre (lui-même contrôlé
 * par `check:claims` contre l'audit du code), version, iOS minimum et
 * classification relevés sur l'App Store. Ce fichier ne complète que les
 * produits dont chaque ligne a été vérifiée dans le code de l'app (le chemin
 * est noté) ; un produit absent n'affiche tout simplement pas ces lignes.
 *
 * Ne rien ajouter « de mémoire » : une case vide vaut mieux qu'une case fausse.
 */

import type { Lang } from '@/lib/types';

type Text = Partial<Record<Lang, string>> & { fr: string; en: string };

export interface VerifiedFacts {
  /** Le genre, tel qu'un joueur le chercherait. */
  genre: Text;
  /**
   * `full` : tout se joue sans réseau. `partial` : le jeu se joue sans réseau,
   * mais `offlineExcept` liste ce qui demande une connexion.
   */
  offline?: 'full' | 'partial';
  offlineExcept?: Text;
  /** `none` : aucun compte. `optional` : un compte facultatif existe. */
  signup?: 'none' | 'optional';
  /** Nombre de langues de l'app elle-même (pas de sa fiche store). */
  languages?: number;
  /** Où ces faits ont été vérifiés. */
  verifiedIn: string;
}

export const APP_FACTS: Record<string, VerifiedFacts> = {
  binero: {
    genre: {
      fr: 'Takuzu (Binairo, sudoku binaire), jeu de logique',
      en: 'Takuzu (Binairo, binary sudoku) logic puzzle',
      ja: 'タクズ（ビナイロ、バイナリー数独）論理パズル',
      ko: '타쿠주(비나이로, 이진 스도쿠) 논리 퍼즐',
      es: 'Takuzu (Binairo, sudoku binario), juego de lógica',
      de: 'Takuzu (Binairo, binäres Sudoku), Logikrätsel',
    },
    offline: 'partial',
    offlineExcept: {
      fr: 'sauf le classement du jour',
      en: 'except the daily leaderboard',
      ja: '今日のランキングを除く',
      ko: '오늘의 순위표 제외',
      es: 'salvo la clasificación del día',
      de: 'außer der Tagesrangliste',
    },
    signup: 'none',
    languages: 8,
    verifiedIn:
      'binero/binero_Unity : grilles générées sur l’appareil, classement du jour par compte anonyme Unity (Scripts/App/Services/DailyBoard.cs) ; 8 langues = fiche App Store',
  },
  zellige: {
    genre: {
      fr: 'Tectonic (Suguru), jeu de logique',
      en: 'Tectonic (Suguru) logic puzzle',
      ja: 'テクトニック（スグル）論理パズル',
      ko: '텍토닉(스구루) 논리 퍼즐',
      es: 'Tectonic (Suguru), juego de lógica',
      de: 'Tectonic (Suguru), Logikrätsel',
    },
    offline: 'partial',
    offlineExcept: {
      fr: 'sauf les classements et les succès',
      en: 'except leaderboards and achievements',
      ja: 'ランキングと実績を除く',
      ko: '순위표와 업적 제외',
      es: 'salvo clasificaciones y logros',
      de: 'außer Ranglisten und Erfolgen',
    },
    signup: 'none',
    languages: 21,
    verifiedIn:
      'Multistore/Zellige/unity : grilles engendrées localement, 21 codes de langue dans Assets/Zellige, Game Center / Google Play Jeux pour classements et succès ; 21 langues (zh-Hans et zh-Hant comptés à part, la fiche App Store en liste 20)',
  },
  tengo: {
    genre: {
      fr: 'Jeu de calcul mental et puzzle de chiffres',
      en: 'Mental math and number puzzle game',
      ja: '暗算・数字パズルゲーム',
      ko: '암산 숫자 퍼즐 게임',
      es: 'Juego de cálculo mental y rompecabezas numérico',
      de: 'Kopfrechen- und Zahlenrätselspiel',
    },
    offline: 'partial',
    offlineExcept: {
      fr: 'sauf les duels et les classements',
      en: 'except duels and leaderboards',
      ja: '対戦とランキングを除く',
      ko: '대전과 순위표 제외',
      es: 'salvo duelos y clasificaciones',
      de: 'außer Duellen und Ranglisten',
    },
    signup: 'none',
    languages: 10,
    verifiedIn:
      'Multistore/tenGO/unity : grilles et défi du jour calculés sur l’appareil, duels par session anonyme Firebase (Scripts/Services/Native/FirestoreDuelBackend.cs) ; 10 langues = fiche App Store',
  },
};
