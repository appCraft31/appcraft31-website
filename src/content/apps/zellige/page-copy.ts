import type { AppCopy, Lang } from '@/lib/types';
import { copy as frBase } from './copy.fr';
import { copy as enBase } from './copy.en';
import { copy as ja } from './copy.ja';
import { copy as ko } from './copy.ko';
import { copy as es } from './copy.es';
import { copy as de } from './copy.de';

/**
 * Textes de la page `apps/zellige.html`.
 *
 * Tout ce qui est chiffré ici se lit dans le code du jeu
 * (`~/StudioProjects/Tectonic`) : les paliers et tailles de grille dans
 * `lib/models/difficulty.dart` (5×5 jusqu'au niveau 5, 6×6, 7×8, 9×9, 10×10,
 * puis 12×12 à partir du niveau 60, sans fin), la grille du jour 12×12 dans
 * `Difficulty.daily`, les 3 classements et 12 succès Game Center dans
 * `lib/core/game_center_ids.dart`, les 21 locales dans `lib/l10n/`. Le
 * `pubspec.yaml` lie `google_mobile_ads` (interstitiel toutes les deux
 * grilles, vidéo récompensée pour des pièces) et `firebase_analytics`, aucun
 * achat intégré : la page ne promet donc ni « sans publicité » ni boutique.
 *
 * Relu le 29 novembre 2026 sur la 2.0.2 Unity (`Multistore/Zellige/unity`) :
 * paliers identiques (`Core/Models/Difficulty.cs`), mais la grille du jour est
 * une 9×9 de palier moyen (`Difficulty.Daily`, déjà le cas en Flutter 1.3.0 :
 * l'ancien « 12×12 experte » était faux). Classements Game Center et Play Jeux
 * (`GamesService.cs`), rattrapage d'un jour manqué (`StreakCalendar.cs`),
 * lecteur d'écran VoiceOver et TalkBack (`App/Services/A11y.cs`), 23 locales
 * dans `Resources/strings.json` (21 langues). Statistiques Firebase non
 * anonymes (identifiant d'installation) : le mot « anonymes » est retiré.
 *
 * La FAQ (fr et en) est ajoutée ici plutôt que dans `copy.fr.ts` et
 * `copy.en.ts` (3 décembre 2026). Faits vérifiés dans `Multistore/Zellige/unity` :
 * iPhone et iPad (`targetDevice: 2`), interstitiel toutes les 2 grilles
 * (`AdUnits.ShowEveryNLevels`, `Core/Services/InterstitialSchedule.cs`),
 * 50 pièces par vidéo (`Progress.RewardedAdCoins`), aucun paquet
 * `com.unity.purchasing` dans `Packages/manifest.json`, grille du jour 9×9
 * engendrée sur l'appareil (`Difficulty.Daily`, `Core/Engine/PuzzleGenerator.cs`).
 */
const fr: AppCopy = {
  ...frBase,
  sections: [
    ...frBase.sections,
    { id: 'faq', kicker: 'Questions fréquentes', title: 'Zellige, en pratique' },
  ],
  faq: [
    {
      question: 'Qu’est-ce que Zellige ?',
      answer:
        'Zellige est un jeu de Tectonic, aussi appelé Suguru, pour iPhone, iPad et Android, édité par AppCraft31, studio indépendant de Toulouse. La grille est découpée en blocs irréguliers : un bloc de N cases contient les chiffres de 1 à N, et deux cases voisines, diagonales comprises, ne portent jamais le même chiffre. Chaque grille est engendrée sur l’appareil puis vérifiée par un solveur : sa solution est unique et se trouve sans jamais deviner. La progression part de cinq grilles 5×5 d’initiation et mène, à partir du niveau 60, à des 12×12 sans fin ; une grille du jour en 9×9, la même pour tous, entretient une série et un classement sur Game Center ou Google Play Jeux. Le jeu s’habille de carreaux de faïence, propose un thème sombre et se lit entièrement avec VoiceOver ou TalkBack. Zellige est gratuit, financé par la publicité, se joue sans compte et existe en 21 langues.',
    },
    {
      question: 'Zellige est-il gratuit ?',
      answer:
        'Oui. Zellige est gratuit, sans achat intégré, et financé par la publicité : une annonce plein écran s’affiche au plus toutes les deux grilles terminées. Des vidéos facultatives rapportent des pièces, qui servent à révéler une case quand vous bloquez.',
    },
    {
      question: 'Quelle différence entre Tectonic et Suguru ?',
      answer:
        'Aucune : Tectonic est le nom courant en France, Suguru celui qu’on emploie ailleurs, pour le même casse-tête de blocs et de chiffres. C’est ce jeu que propose Zellige, avec les mêmes règles.',
    },
    {
      question: 'Peut-on jouer à Zellige hors ligne ?',
      answer:
        'Oui. Zellige engendre ses grilles sur l’appareil, grille du jour comprise, et se joue sans connexion. Seuls les classements et les succès passent par Game Center ou Google Play Jeux.',
    },
    {
      question: 'Faut-il créer un compte pour jouer à Zellige ?',
      answer:
        'Non, Zellige ne demande ni compte ni inscription : progression, pièces, série et réglages restent sur l’appareil. Game Center ou Google Play Jeux ne servent qu’aux classements et aux succès.',
    },
    {
      question: 'Sur quels appareils peut-on jouer à Zellige ?',
      answer:
        'Zellige est disponible sur iPhone et iPad (App Store) et sur Android (Google Play). Une version se joue aussi directement dans le navigateur, sur appcraft31.app, sans téléchargement ni inscription.',
    },
  ],
};

const en: AppCopy = {
  ...enBase,
  sections: [...enBase.sections, { id: 'faq', kicker: 'FAQ', title: 'Zellige, in practice' }],
  faq: [
    {
      question: 'What is Zellige?',
      answer:
        'Zellige is a Tectonic puzzle game, also known as Suguru, for iPhone, iPad and Android, published by AppCraft31, an independent studio based in Toulouse, France. The grid is split into irregular blocks: a block of N cells holds the digits 1 to N, and two neighbouring cells, diagonals included, never carry the same digit. Every grid is generated on the device and then checked by a solver: its solution is unique and can be found without ever guessing. The progression starts with five 5×5 warm-up grids and leads, from level 60, to endless 12×12 grids; a 9×9 daily grid, the same for everyone, keeps a streak going and feeds a leaderboard on Game Center or Google Play Games. The game is dressed in glazed tiles, offers a dark theme and can be read entirely with VoiceOver or TalkBack. Zellige is free, funded by advertising, needs no account and comes in 21 languages.',
    },
    {
      question: 'Is Zellige free?',
      answer:
        'Yes. Zellige is free, with no in-app purchases, and funded by advertising: a full-screen ad appears at most once every two completed grids. Optional videos earn coins, which you spend to reveal a cell when you are stuck.',
    },
    {
      question: 'What is the difference between Tectonic and Suguru?',
      answer:
        'None: Tectonic is the usual name in France, Suguru the one used elsewhere, for the same puzzle of blocks and digits. That is the game Zellige offers, with the same rules.',
    },
    {
      question: 'Can I play Zellige offline?',
      answer:
        'Yes. Zellige generates its grids on the device, the daily grid included, and plays with no connection. Only leaderboards and achievements go through Game Center or Google Play Games.',
    },
    {
      question: 'Do I need an account to play Zellige?',
      answer:
        'No, Zellige needs no account and no sign-up: progress, coins, streak and settings stay on the device. Game Center or Google Play Games are only used for leaderboards and achievements.',
    },
    {
      question: 'Which devices can I play Zellige on?',
      answer:
        'Zellige is available on iPhone and iPad (App Store) and on Android (Google Play). A version can also be played right in your browser, on appcraft31.app, with no download or sign-up.',
    },
  ],
};

export const pageCopy: Partial<Record<Lang, AppCopy>> = { fr, en, ja, ko, es, de };
