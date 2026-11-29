import type { AppCopy, Lang } from '@/lib/types';
import { copy as fr } from './copy.fr';
import { copy as en } from './copy.en';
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
 */
export const pageCopy: Partial<Record<Lang, AppCopy>> = { fr, en, ja, ko, es, de };
