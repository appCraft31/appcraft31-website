/**
 * Faits de confidentialité des 20 produits.
 *
 * Sources, dans cet ordre : le code de l'app (`~/StudioProjects/…`, résumé par
 * `npm run audit:sdk` dans `sdk-audit.json`), puis la politique de l'ancien
 * site quand elle est confirmée par le code. En cas de désaccord, c'est le code
 * qui gagne — deux divergences ont été trouvées et corrigées ainsi :
 *
 * - **Glyphe** : l'ancienne politique affirmait « nous ne diffusons aucune
 *   publicité » ; `MonetizationConfig.swift` déclare des unités AdMob de
 *   production et un achat « Glyphe+ » qui retire la pub.
 * - **Le Sudoku du jour** : l'ancienne politique ne mentionnait pas la
 *   publicité ; `pubspec.yaml` dépend de `google_mobile_ads` et
 *   `in_app_purchase`, et `lib/state/ads.dart` s'en sert.
 */

import type { PrivacyFacts } from '@/lib/privacy-types';

/** Date de la révision qui a suivi l'audit. */
const REVIEWED = '2026-08-16';

/** Cas le plus courant du catalogue : un jeu gratuit financé par AdMob. */
const adFunded = (removedBy?: string): PrivacyFacts['ads'] => ({
  network: 'Google AdMob',
  formats: ['banner', 'interstitial', 'rewarded'],
  ump: true,
  att: true,
  removedBy,
});

export const PRIVACY_FACTS: Record<string, PrivacyFacts> = {
  // Ghost Hunt — lu dans ~/StudioProjects/En_developpement/GhostHunt le
  // 22 novembre 2026. `AdMobRewardedAds.cs` : vidéo récompensée seulement, UMP
  // puis ATT, formulaire rouvrable depuis les Réglages quand UMP l'exige
  // (`ShowPrivacyOptionsForm`, d'où `umpReopen: true`), aucune
  // restriction de contenu (`familyContent: false`). Le message RGPD du compte
  // n'a pas de « Refuser » au premier écran : le refus passe par « Gérer les
  // options ». Unity Ads (médiation AdMob, enchères) est décrit dans
  // `ads.notes` et non dans `mediation` : ce champ affirme que le choix du
  // joueur est relayé avec chaque demande d'annonce. `UnityAdsConsent.cs` le
  // transmet avant l'initialisation et à chaque changement, là où le RGPD
  // s'applique ; sa réception par Unity n'a pas été observée.
  // `GameAnalytics.cs` (build 1.0 (2)) : question au premier lancement, SDK
  // non initialisé avant l'accord, retrait dans les Réglages avec
  // `RequestDataDeletion` (`optOut: true`), identifiant d'installation
  // (`anonymous: false`). Au retrait, le SDK envoie d'abord ce qui était en
  // attente (`DeactivateWithFlush`), puis la demande d'effacement.
  // `submitAnalytics: 1` : le moteur Unity peut envoyer des informations
  // techniques quel que soit ce choix, d'où la note de la rubrique locale.
  // Sauvegarde : `progress.json` dans persistentDataPath, que la sauvegarde
  // iCloud ou Google de l'appareil peut copier (d'où `cloudSync`).
  // 10 décembre 2026 : médiation AdMob → Liftoff Monetize (SDK VungleAds) ajoutée
  // à l'app, pour la mise à jour à venir : la note Unity Ads de `ads.notes` devient
  // la note commune Unity Ads + Liftoff Monetize (formulation de Capsule Collector).
  ghosthunt: {
    platforms: ['iOS', 'Android'],
    cloudSync: true,
    localData: [
      {
        fr: 'niveaux débloqués et réussis, étoiles, niveaux sans faute et meilleurs temps',
        en: 'unlocked and completed levels, stars, flawless levels and best times',
      },
      {
        fr: 'parties en cours : grille, cœurs restants, temps et indices utilisés',
        en: 'games in progress: board, remaining hearts, time and hints used',
      },
      {
        fr: "réserve d'indices, date du dernier défi du jour réussi et nombre de défis réussis",
        en: 'hint balance, date of the last completed daily challenge and number of challenges completed',
      },
      {
        fr: 'réglages : son, musique, vibrations, croix automatiques, langue et choix des statistiques',
        en: 'settings: sound, music, vibrations, automatic crosses, language and statistics choice',
      },
    ],
    notes: [
      {
        fr: "Ce fichier de sauvegarde peut être copié par la sauvegarde de votre appareil (iCloud ou compte Google), si elle est activée. Cette copie se gère dans les réglages de sauvegarde de l'appareil. Si vous acceptez les statistiques, certains résultats de jeu sont par ailleurs envoyés, comme décrit dans la rubrique « Mesure d’audience ».",
        en: 'This save file may be copied by your device’s backup (iCloud or Google account), if enabled. That copy is managed in the device’s backup settings. If you accept statistics, some gameplay results are also sent, as described in the analytics section.',
      },
      {
        fr: "Le jeu est construit avec le moteur Unity qui, indépendamment de votre choix sur les statistiques de jeu, peut transmettre à Unity Technologies des informations techniques sur l'appareil et l'application (modèle, système, identifiant d'installation, adresse IP). Leur traitement est décrit dans la politique d'Unity : https://unity.com/legal/game-player-and-app-user-privacy-policy",
        en: 'The game is built with the Unity engine which, independently of your choice about gameplay statistics, may send Unity Technologies technical information about the device and the app (model, operating system, installation identifier, IP address). Its processing is described in Unity’s policy: https://unity.com/legal/game-player-and-app-user-privacy-policy',
      },
    ],
    ads: {
      network: 'Google AdMob',
      formats: ['interstitial', 'rewarded'],
      ump: true,
      att: true,
      umpReopen: true,
      familyContent: false,
      notes: [
        {
          fr: "La vidéo est toujours facultative : elle ne se lance que si vous touchez son bouton, et rapporte un indice. Une publicité plein écran passe aussi après certaines grilles réussies, à partir de la troisième. Le jeu n'affiche pas de bannière.",
          en: 'The video is always optional: it only starts if you tap its button, and earns one hint. A full-screen ad also appears after some completed grids, from the third one on. The game shows no banners.',
        },
        {
          fr: "Dans l'écran de consentement, le refus et la personnalisation se font depuis « Gérer les options ».",
          en: 'In the consent form, you refuse or customise through “Manage options”.',
        },
        {
          fr: "Le bouton « Choix publicitaires » des Réglages rouvre cet écran. Il apparaît là où Google exige qu'un tel accès soit proposé.",
          en: 'The “Ad privacy choices” button in Settings reopens this form. It appears where Google requires that such access be offered.',
        },
        {
          fr: "Là où le RGPD s'applique, le jeu transmet à Unity Ads le choix fait pour cette régie dans l'écran de consentement, avant son démarrage et après chaque changement.",
          en: 'Where the GDPR applies, the game passes the choice you made for Unity Ads in the consent form on to that network, before it starts and after every change.',
        },
        {
          fr: "Le jeu intègre aussi, par la médiation AdMob, les SDK Unity Ads (Unity Technologies) et Liftoff Monetize (Vungle). Pour les enchères et les annonces qu'ils diffusent, ils peuvent traiter l'adresse IP, des informations sur l'appareil, des identifiants publicitaires ou liés à l'application et les interactions avec les annonces. Leurs politiques, où vous pouvez aussi exercer vos droits : https://unity.com/legal/game-player-and-app-user-privacy-policy et https://liftoff.ai/privacy-policy/",
          en: "Through AdMob mediation, the game also includes the Unity Ads (Unity Technologies) and Liftoff Monetize (Vungle) SDKs. For auctions and the ads they serve, they may process IP address, device information, advertising or app-related identifiers and interactions with ads. Their policies, under which you can also exercise your rights: https://unity.com/legal/game-player-and-app-user-privacy-policy and https://liftoff.ai/privacy-policy/",
        },
      ],
    },
    purchases: [],
    analytics: {
      vendors: ['Unity Analytics'],
      optOut: true,
      anonymous: false,
      purpose: {
        fr: "mesurer la fréquentation et améliorer le jeu : sessions, informations sur l'appareil et l'application, pays, identifiant propre à l'installation, niveaux commencés, réussis ou perdus (numéro, défi du jour ou non, étoiles, durée, indices), indices utilisés et vidéos récompensées. Cette collecte n'a lieu que si vous l'acceptez : la question est posée au premier lancement, rien n'est collecté à ce titre avant votre accord, et refuser ne change rien au jeu. Le bouton « Statistiques » des Réglages permet de changer d'avis. Retirer votre accord arrête la collecte, après envoi des événements déjà enregistrés avec votre accord, et demande à Unity d'effacer ces données ; cette demande nécessite une connexion. Unity Technologies traite ces données (https://unity.com/legal/game-player-and-app-user-privacy-policy)",
        en: 'measure usage and improve the game: sessions, device and app information, country, an installation identifier, levels started, completed or lost (number, whether it is the daily challenge, stars, duration, hints), hints used and rewarded videos. Collection only takes place if you accept it: you are asked at first launch, nothing is collected for this purpose before you agree, and declining does not change the game. The “Statistics” button in Settings lets you change your mind. Withdrawing your consent stops collection, once events already recorded with your consent have been sent, and asks Unity to erase this data; that request needs a connection. Unity Technologies processes this data (https://unity.com/legal/game-player-and-app-user-privacy-policy)',
      },
    },
    network: {
      purpose: {
        fr: "charger les vidéos publicitaires et l'écran de consentement (Google, Unity Ads, Liftoff Monetize), envoyer les statistiques de jeu si vous les acceptez (Unity Analytics) et transmettre les éventuelles informations techniques du moteur Unity. Le jeu lui-même se joue hors ligne, et le studio n'exploite aucun serveur pour lui",
        en: 'loading video ads and the consent form (Google, Unity Ads, Liftoff Monetize), sending gameplay statistics if you accept them (Unity Analytics) and sending any technical information from the Unity engine. The game itself plays offline, and the studio runs no server for it',
      },
    },
    accounts: null,
    forChildren: false,
    updated: '2026-12-10',
  },
  // Vroomics — lu dans ~/essaies_dev/kart (Godot 4.7) le 18 octobre 2026.
  // `scripts/ads.gd` : greffon godot-admob v7 (`addons/AdmobPlugin`),
  // interstitiel et vidéo récompensée « ×2 CRÉDITS » ; formulaire UMP au
  // lancement puis, sur iOS, demande ATT (`request_tracking_authorization`,
  // texte dans addons/AdmobPlugin/ios_export.cfg) ; bouton « MES CHOIX » de
  // PARAMÈTRES → PUBLICITÉS qui rouvre le formulaire là où il est requis
  // (`edit_consent`) ; `max_ad_content_rating = PG`, pas de traitement
  // « enfants » (d'où `familyContent: false`) ; aucune médiation. Pas encore
  // d'app AdMob Android (`ANDROID_APP_ID` vide). `scripts/online.gd` :
  // Unity Gaming Services en REST — authentification anonyme, classements
  // `chrono_<planète>` (temps + métadonnées nom de pilote et coque), fantôme
  // du meilleur tour en Cloud Save public (`ghost_<planète>`), Lobby et Relay
  // pour les courses en direct (`scripts/net.gd`, UDP via un serveur Relay,
  // région europe-west4). `scripts/analytics.gd` : Unity Analytics par l'API
  // REST « Collect », sans SDK — identifiant aléatoire (UUID) propre à
  // l'installation, file d'attente `user://analytics_queue.json`, événements
  // gameStarted, raceStarted / raceFinished / raceAbandoned, cupFinished,
  // adWatched, garagePurchase, levelUp. Là où le consentement est requis
  // (`Ads.consent_required` : EEE, Royaume-Uni, Suisse), rien ne part sans le
  // OUI de la question du premier lancement ; ailleurs, actif par défaut.
  // PARAMÈTRES → STATISTIQUES coupe l'envoi et envoie `ddnaForgetMe`
  // (effacement chez Unity sous 7 jours), d'où `optOut: true`. Seules les
  // versions publiées envoient. `scripts/save_data.gd` : `user://save.json`.
  // Aucun achat intégré, aucun compte à créer.
  //
  // Relu le 29 novembre 2026 pour la 1.1 en ligne (build iOS 6, App Store le
  // 5 novembre 2026), dans ~/StudioProjects/Archives/Vroomics/godot (archive
  // de la 1.1, tag `archive/godot-1.1` du dépôt AppStore/vroomics, dont la
  // racine est désormais la 2.0 Unity, non publiée). Ajouts de la 1.1 :
  // COURSE EN LIGNE publique à jetons (`Catalog.MP_*`, `SaveData.tokens`,
  // `tokens_day`, `mp_wins` dans scripts/save_data.gd), classement des
  // victoires `multi_victoires` (`Online.submit_win`), vidéo récompensée
  // « +6 JETONS » (scripts/main.gd), accord statistiques demandé aussi en
  // Chine continentale (`Analytics.china()`, en-têtes PIPL), demande de note
  // native de l'App Store (scripts/review.gd, rien n'est envoyé au studio).
  // Plateformes : iOS seulement — l'export Android n'a pas d'app AdMob et
  // aucune fiche Google Play n'est publiée.
  // 30 décembre 2026, relu dans le code Unity 2.0 (Multistore/vroomics) avant la
  // sortie Android. Liftoff Monetize retiré du texte : branche
  // `feat/liftoff-mediation` jamais fusionnée, absent de la 1.1 comme de la 2.0.
  // Services/Ads.cs : ATT avant UMP sur iPhone, pas d'UMP si le suivi est refusé.
  // Services/Analytics.cs : SDK Unity Analytics, plus de question au lancement
  // sur iPhone. `submitAnalytics: 1` : infos techniques envoyées par le moteur.
  // La 1.1 Godot reste en ligne sur iOS : le texte distingue les versions.
  // Données publicitaires alignées sur « Sécurité des données » (Play Console).
  // L'app AdMob Android n'existe pas encore : la version Android n'affiche pour
  // l'instant aucune annonce.
  vroomics: {
    platforms: ['iOS', 'Android'],
    localData: [
      {
        fr: 'crédits, vaisseaux et pièces possédés, niveau de chaque pièce, peintures et autocollants',
        en: 'credits, ships and parts owned, the level of each part, paint jobs and stickers',
        ja: 'クレジット、所有している機体とパーツ、各パーツのレベル、ペイントとステッカー',
        ko: '크레딧, 보유한 우주선과 부품, 각 부품의 레벨, 페인트와 스티커',
        es: 'créditos, naves y piezas que posees, nivel de cada pieza, pinturas y pegatinas',
        de: 'Credits, Schiffe und Teile in deinem Besitz, Stufe jedes Teils, Lackierungen und Sticker',
      },
      {
        fr: 'meilleurs temps, médailles du contre-la-montre, résultats des coupes, étoiles, expérience et progression face aux rivaux',
        en: 'best times, time trial medals, cup results, stars, experience and progress against rivals',
        ja: 'ベストタイム、タイムアタックのメダル、カップの成績、星、経験値、ライバルとの対戦状況',
        ko: '최고 기록, 타임 어택 메달, 컵 성적, 별, 경험치, 라이벌과의 진행 상황',
        es: 'mejores tiempos, medallas de contrarreloj, resultados de las copas, estrellas, experiencia y progreso frente a los rivales',
        de: 'Bestzeiten, Zeitfahr-Medaillen, Pokalergebnisse, Sterne, Erfahrung und Fortschritt gegen die Rivalen',
      },
      {
        fr: 'jetons des courses en ligne, date des jetons offerts du jour et nombre de victoires en ligne',
        en: 'online race tokens, the date of the day’s free tokens and your number of online wins',
        ja: 'オンラインレースのトークン、その日の無料トークンを受け取った日付、オンラインでの勝利数',
        ko: '온라인 레이스 토큰, 오늘의 무료 토큰을 받은 날짜, 온라인 승리 횟수',
        es: 'fichas de las carreras en línea, fecha de las fichas gratuitas del día y número de victorias en línea',
        de: 'Chips für Online-Rennen, das Datum der täglichen Gratis-Chips und die Zahl deiner Online-Siege',
      },
      {
        fr: 'réglages (langue, vibrations)',
        en: 'settings (language, vibrations)',
        ja: '設定（言語、振動）',
        ko: '설정(언어, 진동)',
        es: 'ajustes (idioma, vibraciones)',
        de: 'Einstellungen (Sprache, Vibration)',
      },
    ],
    ads: {
      network: 'Google AdMob',
      formats: ['interstitial', 'rewarded'],
      ump: true,
      att: true,
      familyContent: false,
      // Médiation AdMob : `[Mediation] enabled_networks=["unity"]` dans
      // `addons/AdmobPlugin/*_export.cfg` embarque le SDK Unity Ads et son
      // adaptateur Google ; Unity Ads enchérit sur les deux blocs.
      mediation: [
        { name: 'Unity Ads', privacyUrl: 'https://unity.com/legal/game-player-and-app-user-privacy-policy' },
      ],
      // `_after_consent()` de scripts/ads.gd : là où le RGPD s'applique,
      // Unity reçoit `set_has_gdpr_consent(false)`, quel que soit le choix.
      mediationNoConsent: true,
      notes: [
        {
          fr: "Pour diffuser les annonces, en mesurer l'audience et prévenir la fraude, les SDK de Google et de Unity Ads peuvent aussi traiter l'adresse IP, dont se déduit une position approximative (jamais votre position précise), vos interactions avec le jeu et les annonces, ainsi que des informations techniques : plantages, diagnostics et performances. Vroomics ne demande jamais l'autorisation d'accéder à votre position.",
          en: "To serve ads, measure them and prevent fraud, the Google and Unity Ads SDKs may also process the IP address, from which an approximate location is inferred (never your precise location), your interactions with the game and the ads, and technical information: crashes, diagnostics and performance. Vroomics never asks for permission to access your location.",
          ja: "広告の配信、効果の測定、不正行為の防止のために、GoogleとUnity AdsのSDKは、IPアドレス（そこからおおよその位置が推定されます。正確な位置情報ではありません）、ゲームや広告の操作、クラッシュ・診断・パフォーマンスなどの技術情報も処理することがあります。Vroomicsが位置情報へのアクセス許可を求めることはありません。",
          ko: "광고를 게재하고 성과를 측정하며 부정행위를 막기 위해 Google과 Unity Ads의 SDK는 IP 주소(이를 통해 대략적인 위치가 추정되며, 정확한 위치는 아닙니다), 게임 및 광고와의 상호작용, 그리고 비정상 종료, 진단, 성능 같은 기술 정보도 처리할 수 있습니다. Vroomics는 위치 접근 권한을 절대 요청하지 않습니다.",
          es: "Para mostrar los anuncios, medir su audiencia y prevenir el fraude, los SDK de Google y de Unity Ads también pueden tratar la dirección IP, de la que se deduce una ubicación aproximada (nunca tu ubicación precisa), tus interacciones con el juego y los anuncios, e información técnica: fallos, diagnósticos y rendimiento. Vroomics nunca pide permiso para acceder a tu ubicación.",
          de: "Um Werbung auszuliefern, ihre Reichweite zu messen und Betrug zu verhindern, können die SDKs von Google und Unity Ads auch die IP-Adresse verarbeiten, aus der sich ein ungefährer Standort ableiten lässt (nie dein genauer Standort), außerdem deine Interaktionen mit dem Spiel und den Anzeigen sowie technische Informationen: Abstürze, Diagnosen und Leistung. Vroomics fragt nie nach der Berechtigung, auf deinen Standort zuzugreifen.",
        },
      ],
    },
    purchases: [],
    // La phrase type ajoute « Vroomics remonte Unity Analytics, pour … » : la
    // finalité doit s'y raccorder (ja : avant « ために », ko : avant « 위해 »).
    // Identifiant, consentement et effacement sont détaillés dans `notes`.
    analytics: {
      vendors: ['Unity Analytics'],
      optOut: true,
      purpose: {
        fr: "améliorer le jeu grâce à des statistiques d'usage anonymes : démarrage du jeu, courses lancées, terminées ou abandonnées (mode, planète, vaisseau, place, temps), coupes terminées, publicités vues, achats au garage avec les crédits du jeu et passages de niveau, accompagnés de la plateforme, de la version du jeu et de la langue de l'appareil. Ces statistiques ne servent jamais à la publicité",
        en: 'improve the game with anonymous usage statistics: game launches, races started, finished or abandoned (mode, planet, ship, position, time), cups completed, ads watched, garage purchases made with in-game credits and level-ups, along with the platform, the game version and the device language. These statistics are never used for advertising',
        ja: 'ゲームの起動、レースの開始・完走・途中棄権（モード、惑星、機体、順位、タイム）、カップの完了、広告の視聴、ゲーム内クレジットによるガレージでの購入、レベルアップといった匿名の利用統計を、プラットフォーム、ゲームのバージョン、端末の言語とあわせて集め、広告には一切使わずにゲームの改善だけに役立てる',
        ko: '게임 실행, 레이스 시작·완주·중도 포기(모드, 행성, 우주선, 순위, 기록), 컵 완료, 광고 시청, 게임 내 크레딧으로 한 차고 구매, 레벨 업 같은 익명 사용 통계를 플랫폼, 게임 버전, 기기 언어와 함께 모아 광고에는 전혀 쓰지 않고 게임을 개선하는 데에만 활용하기',
        es: 'mejorar el juego con estadísticas de uso anónimas: inicio del juego, carreras empezadas, terminadas o abandonadas (modo, planeta, nave, posición, tiempo), copas completadas, anuncios vistos, compras en el garaje con los créditos del juego y subidas de nivel, junto con la plataforma, la versión del juego y el idioma del dispositivo. Estas estadísticas nunca se usan con fines publicitarios',
        de: 'das Spiel anhand anonymer Nutzungsstatistiken zu verbessern: Spielstart, begonnene, beendete oder abgebrochene Rennen (Modus, Planet, Schiff, Platzierung, Zeit), abgeschlossene Pokale, angesehene Werbung, Käufe in der Garage mit den Credits des Spiels und Stufenaufstiege, jeweils mit Plattform, Spielversion und Gerätesprache. Diese Statistiken werden nie für Werbung genutzt',
      },
    },
    network: {
      purpose: {
        fr: "le chargement des publicités (Google et, par la médiation, Unity Ads) et de leur écran de consentement, l'envoi des statistiques d'usage anonymes (Unity Analytics), ainsi que les classements mondiaux, les fantômes partagés et les courses en ligne (Unity Gaming Services). Aucun autre serveur n'est contacté. Les courses en solo se jouent hors ligne : sans connexion, seuls les classements, les fantômes des autres joueurs et le multijoueur sont indisponibles",
        en: 'loading ads (Google and, through mediation, Unity Ads) and their consent form, sending anonymous usage statistics (Unity Analytics), and for the global leaderboards, shared ghosts and online races (Unity Gaming Services). No other server is contacted. Solo races can be played offline: without a connection, only the leaderboards, other players’ ghosts and multiplayer are unavailable',
        ja: '広告（Google、およびメディエーション経由のUnity Ads）とその同意画面の読み込み、匿名の利用統計の送信（Unity Analytics）、そして世界ランキング、共有ゴースト、オンラインレース（Unity Gaming Services）。それ以外のサーバーには接続しません。ソロのレースはオフラインでも遊べ、接続がないときに使えないのはランキング、ほかのプレイヤーのゴースト、マルチプレイだけです',
        ko: '광고(Google 및 미디에이션을 통한 Unity Ads)와 동의 화면 불러오기, 익명 사용 통계 전송(Unity Analytics), 그리고 세계 순위표, 공유 고스트, 온라인 레이스(Unity Gaming Services). 그 밖의 서버에는 접속하지 않습니다. 솔로 레이스는 오프라인으로도 할 수 있으며, 연결이 없으면 순위표, 다른 플레이어의 고스트, 멀티플레이만 이용할 수 없습니다',
        es: 'cargar los anuncios (Google y, mediante la mediación, Unity Ads) y su pantalla de consentimiento, enviar las estadísticas de uso anónimas (Unity Analytics), así como las clasificaciones mundiales, los fantasmas compartidos y las carreras online (Unity Gaming Services). No se contacta con ningún otro servidor. Las carreras en solitario se juegan sin conexión: sin red solo dejan de estar disponibles las clasificaciones, los fantasmas de otros jugadores y el multijugador',
        de: 'das Laden der Werbung (Google und, über die Mediation, Unity Ads) und ihres Einwilligungsformulars, das Senden anonymer Nutzungsstatistiken (Unity Analytics) sowie für die weltweiten Bestenlisten, geteilten Geister und Online-Rennen (Unity Gaming Services). Kein anderer Server wird kontaktiert. Solo-Rennen laufen offline: Ohne Verbindung sind nur die Bestenlisten, die Geister anderer Spieler und der Mehrspielermodus nicht verfügbar',
      },
    },
    accounts: {
      service: 'Unity Gaming Services',
      what: 'les classements, les fantômes et les courses en ligne',
      bodyTitle: 'service',
      body: [
        {
          fr: "Vroomics ne vous demande ni compte, ni adresse e-mail, ni numéro de téléphone. Pour les classements mondiaux du contre-la-montre, le partage des fantômes et les courses en ligne, le jeu ouvre une session anonyme auprès de Unity Gaming Services, un service de Unity Technologies : un identifiant de joueur créé automatiquement, sans lien avec votre identité. L'appareil garde le jeton de cette session pour vous reconnaître d'une partie à l'autre.",
          en: 'Vroomics never asks for an account, an email address or a phone number. For the global time trial leaderboards, shared ghosts and online races, the game opens an anonymous session with Unity Gaming Services, a Unity Technologies service: a player identifier created automatically, with no link to your identity. The device keeps this session’s token so you are recognised from one race to the next.',
          ja: 'Vroomicsがアカウント、メールアドレス、電話番号を求めることはありません。タイムアタックの世界ランキング、ゴーストの共有、オンラインレースのために、ゲームはUnity Technologiesのサービス、Unity Gaming Servicesで匿名のセッションを開きます。自動で作られるプレイヤーIDで、あなたの身元とは結びついていません。端末はこのセッションのトークンを保存し、レースをまたいであなたを識別します。',
          ko: 'Vroomics는 계정, 이메일 주소, 전화번호를 요구하지 않습니다. 타임 어택 세계 순위표, 고스트 공유, 온라인 레이스를 위해 게임은 Unity Technologies의 서비스인 Unity Gaming Services에 익명 세션을 엽니다. 자동으로 만들어지는 플레이어 식별자로, 당신의 신원과 연결되어 있지 않습니다. 기기는 레이스가 바뀌어도 당신을 알아볼 수 있도록 이 세션의 토큰을 보관합니다.',
          es: 'Vroomics nunca te pide una cuenta, una dirección de correo ni un número de teléfono. Para las clasificaciones mundiales de contrarreloj, el intercambio de fantasmas y las carreras online, el juego abre una sesión anónima en Unity Gaming Services, un servicio de Unity Technologies: un identificador de jugador creado automáticamente, sin relación con tu identidad. El dispositivo guarda el token de esa sesión para reconocerte de una carrera a otra.',
          de: 'Vroomics verlangt weder ein Konto noch eine E-Mail-Adresse oder Telefonnummer. Für die weltweiten Zeitfahr-Bestenlisten, das Teilen von Geistern und die Online-Rennen eröffnet das Spiel eine anonyme Sitzung bei Unity Gaming Services, einem Dienst von Unity Technologies: eine automatisch erzeugte Spieler-ID ohne Bezug zu deiner Identität. Das Gerät speichert das Token dieser Sitzung, damit du von Rennen zu Rennen wiedererkannt wirst.',
        },
        {
          fr: "Sont transmis à Unity et visibles des autres joueurs : le nom de pilote que vous choisissez (par défaut « PILOTE-xxxx », 14 caractères au plus), votre vaisseau et vos meilleurs temps, dans les classements ; le fantôme de votre meilleur tour (la trajectoire de votre vaisseau), que les autres joueurs peuvent défier. Pendant une course en ligne, les joueurs du salon reçoivent votre nom de pilote et l'apparence de votre vaisseau, et votre adresse IP est utilisée par Unity Relay et Unity Lobby le temps de relayer la partie entre les joueurs.",
          en: 'Sent to Unity and visible to other players: the pilot name you choose (“PILOTE-xxxx” by default, 14 characters at most), your ship and your best times, in the leaderboards; the ghost of your best lap (your ship’s trajectory), which other players can race against. During an online race, the players in the lobby receive your pilot name and your ship’s appearance, and your IP address is used by Unity Relay and Unity Lobby for as long as it takes to relay the race between players.',
          ja: 'Unityに送られ、ほかのプレイヤーに表示されるのは、ランキングでのあなたが選んだパイロット名（初期設定は「PILOTE-xxxx」、14文字まで）、機体、ベストタイム、そしてほかのプレイヤーが挑戦できるベストラップのゴースト（機体の走行軌跡）です。オンラインレース中は、ルームのプレイヤーにパイロット名と機体の外観が送られ、プレイヤー間でレースを中継するあいだだけ、Unity RelayとUnity LobbyがあなたのIPアドレスを使用します。',
          ko: 'Unity로 전송되어 다른 플레이어에게 보이는 것은 순위표의 직접 고른 파일럿 이름(기본값 «PILOTE-xxxx», 최대 14자), 우주선, 최고 기록, 그리고 다른 플레이어가 도전할 수 있는 최고 랩의 고스트(우주선의 주행 궤적)입니다. 온라인 레이스 중에는 방에 있는 플레이어에게 파일럿 이름과 우주선의 외관이 전달되며, 플레이어 사이에 레이스를 중계하는 동안에만 Unity Relay와 Unity Lobby가 IP 주소를 사용합니다.',
          es: 'Se envían a Unity y son visibles para los demás jugadores: el nombre de piloto que eliges («PILOTE-xxxx» por defecto, 14 caracteres como máximo), tu nave y tus mejores tiempos, en las clasificaciones; el fantasma de tu mejor vuelta (la trayectoria de tu nave), que otros jugadores pueden desafiar. Durante una carrera online, los jugadores de la sala reciben tu nombre de piloto y el aspecto de tu nave, y Unity Relay y Unity Lobby usan tu dirección IP mientras dura el relevo de la partida entre los jugadores.',
          de: 'An Unity übermittelt und für andere Spieler sichtbar sind: der von dir gewählte Pilotenname (standardmäßig „PILOTE-xxxx“, höchstens 14 Zeichen), dein Schiff und deine Bestzeiten in den Bestenlisten; der Geist deiner besten Runde (die Flugbahn deines Schiffs), gegen den andere Spieler antreten können. Während eines Online-Rennens erhalten die Spieler der Lobby deinen Pilotennamen und das Aussehen deines Schiffs, und Unity Relay und Unity Lobby verwenden deine IP-Adresse, solange das Rennen zwischen den Spielern weitergeleitet wird.',
        },
        {
          fr: "Les courses ouvertes à tous (COURSE EN LIGNE) vous font courir contre des joueurs que vous ne connaissez pas, sans code. Chaque victoire y est envoyée à Unity et compte dans le classement mondial du multijoueur, où votre nom de pilote apparaît avec votre nombre de victoires. Les salons entre amis n'y comptent pas.",
          en: 'Races open to everyone (ONLINE RACE) put you up against players you do not know, without a code. Each win there is sent to Unity and counts towards the global multiplayer leaderboard, where your pilot name appears with your number of wins. Lobbies between friends do not count.',
          ja: '誰でも参加できるレース（オンラインレース）では、コードなしで知らないプレイヤーと競います。そこでの勝利はそのたびにUnityに送られ、マルチプレイの世界ランキングに数えられます。ランキングにはあなたのパイロット名と勝利数が表示されます。フレンドとのルームは数えられません。',
          ko: '누구나 참가할 수 있는 레이스(온라인 레이스)에서는 코드 없이 모르는 플레이어와 겨룹니다. 그곳에서의 승리는 매번 Unity로 전송되어 멀티플레이 세계 순위표에 반영되며, 순위표에는 파일럿 이름과 승리 횟수가 표시됩니다. 친구끼리의 방은 반영되지 않습니다.',
          es: 'Las carreras abiertas a todos (CARRERA EN LÍNEA) te enfrentan, sin código, a jugadores que no conoces. Cada victoria en ellas se envía a Unity y cuenta para la clasificación mundial del multijugador, donde aparece tu nombre de piloto con tu número de victorias. Las salas entre amigos no cuentan.',
          de: 'In den offenen Rennen (ONLINE-RENNEN) trittst du ohne Code gegen Spieler an, die du nicht kennst. Jeder Sieg dort wird an Unity gesendet und zählt für die weltweite Mehrspieler-Rangliste, in der dein Pilotenname mit deiner Zahl an Siegen erscheint. Lobbys unter Freunden zählen nicht.',
        },
        {
          fr: "Ces données servent uniquement au fonctionnement du jeu et sont traitées par Unity Technologies pour le compte du studio (politique de Unity : https://unity.com/legal/game-player-and-app-user-privacy-policy). Pour faire supprimer vos données en ligne (nom de pilote, temps, fantômes), écrivez-nous en indiquant votre nom de pilote : elles seront effacées sous 30 jours.",
          en: 'This data is used solely to run the game and is processed by Unity Technologies on the studio’s behalf (Unity’s policy: https://unity.com/legal/game-player-and-app-user-privacy-policy). To have your online data deleted (pilot name, times, ghosts), write to us with your pilot name: it will be erased within 30 days.',
          ja: 'これらのデータはゲームの動作のためだけに使われ、スタジオに代わってUnity Technologiesが処理します（Unityのポリシー：https://unity.com/legal/game-player-and-app-user-privacy-policy）。オンラインのデータ（パイロット名、タイム、ゴースト）の削除を希望する場合は、パイロット名を添えてご連絡ください。30日以内に削除します。',
          ko: '이 데이터는 게임 운영에만 사용되며, 스튜디오를 대신해 Unity Technologies가 처리합니다(Unity 정책: https://unity.com/legal/game-player-and-app-user-privacy-policy). 온라인 데이터(파일럿 이름, 기록, 고스트) 삭제를 원하시면 파일럿 이름을 적어 연락해 주세요. 30일 이내에 삭제됩니다.',
          es: 'Estos datos solo sirven para el funcionamiento del juego y los trata Unity Technologies por cuenta del estudio (política de Unity: https://unity.com/legal/game-player-and-app-user-privacy-policy). Para que borremos tus datos en línea (nombre de piloto, tiempos, fantasmas), escríbenos indicando tu nombre de piloto: se eliminarán en un plazo de 30 días.',
          de: 'Diese Daten dienen ausschließlich dem Betrieb des Spiels und werden von Unity Technologies im Auftrag des Studios verarbeitet (Datenschutzrichtlinie von Unity: https://unity.com/legal/game-player-and-app-user-privacy-policy). Wenn deine Online-Daten (Pilotenname, Zeiten, Geister) gelöscht werden sollen, schreib uns mit deinem Pilotennamen: Sie werden innerhalb von 30 Tagen gelöscht.',
        },
      ],
    },
    // URL de suppression déclarée dans la Play Console (« Sécurité des données ») :
    // cette page. La rubrique doit rester visible et nommer l'app et l'éditeur.
    extraSections: [
      {
        id: 'suppression',
        title: {
          fr: "Supprimer vos données",
          en: "Deleting your data",
          ja: "データの削除",
          ko: "데이터 삭제",
          es: "Eliminar tus datos",
          de: "Deine Daten löschen",
        },
        body: [
          {
            fr: "Pour faire supprimer vos données en ligne de Vroomics (AppCraft31), écrivez à appcraft31@gmail.com avec pour objet « Suppression Vroomics », en indiquant votre nom de pilote tel qu'il apparaît dans le jeu et, si possible, l'un de vos temps, pour vous retrouver sans erreur. Nous supprimons sous 30 jours votre nom de pilote, vos temps, vos fantômes, vos victoires en ligne et votre identifiant de joueur anonyme chez Unity Gaming Services. Nous n'en gardons aucune copie.",
            en: "To have your Vroomics (AppCraft31) online data deleted, write to appcraft31@gmail.com with the subject “Vroomics deletion”, giving your pilot name as it appears in the game and, if possible, one of your times, so we can find you without error. Within 30 days we delete your pilot name, times, ghosts, online wins and anonymous player identifier at Unity Gaming Services. We keep no copy of it.",
            ja: "Vroomics（AppCraft31）のオンラインデータの削除を希望する場合は、件名を「Vroomics 削除」として appcraft31@gmail.com までご連絡ください。ゲームに表示されるパイロット名と、確実に特定できるよう、可能であればご自身のタイムを一つお書きください。30日以内に、Unity Gaming Services上のパイロット名、タイム、ゴースト、オンラインでの勝利数、匿名のプレイヤーIDを削除します。当スタジオに控えは残しません。",
            ko: "Vroomics(AppCraft31)의 온라인 데이터를 삭제하려면 제목을 «Vroomics 삭제»로 하여 appcraft31@gmail.com 으로 메일을 보내 주세요. 게임에 표시되는 파일럿 이름과, 정확히 찾을 수 있도록 가능하면 본인의 기록 하나를 적어 주세요. 30일 이내에 Unity Gaming Services에 있는 파일럿 이름, 기록, 고스트, 온라인 승리 횟수, 익명 플레이어 식별자를 삭제합니다. 저희는 사본을 보관하지 않습니다.",
            es: "Para eliminar tus datos en línea de Vroomics (AppCraft31), escribe a appcraft31@gmail.com con el asunto «Eliminación Vroomics», indicando tu nombre de piloto tal como aparece en el juego y, si es posible, uno de tus tiempos, para encontrarte sin error. En un plazo de 30 días eliminamos tu nombre de piloto, tus tiempos, tus fantasmas, tus victorias en línea y tu identificador de jugador anónimo en Unity Gaming Services. No guardamos ninguna copia.",
            de: "Um deine Online-Daten von Vroomics (AppCraft31) löschen zu lassen, schreib an appcraft31@gmail.com mit dem Betreff „Vroomics Löschung“ und nenne deinen Pilotennamen, wie er im Spiel erscheint, sowie möglichst eine deiner Zeiten, damit wir dich eindeutig finden. Innerhalb von 30 Tagen löschen wir deinen Pilotennamen, deine Zeiten, deine Geister, deine Online-Siege und deine anonyme Spielerkennung bei Unity Gaming Services. Wir behalten keine Kopie.",
          },
          {
            fr: "Les autres données s'effacent sans nous écrire :",
            en: "The other data can be erased without writing to us:",
            ja: "その他のデータは、ご連絡なしで削除できます。",
            ko: "그 밖의 데이터는 메일을 보내지 않고도 삭제할 수 있습니다.",
            es: "Los demás datos se borran sin necesidad de escribirnos:",
            de: "Die übrigen Daten lassen sich löschen, ohne uns zu schreiben:",
          },
        ],
        items: [
          {
            fr: "statistiques d'usage : PARAMÈTRES → STATISTIQUES, sur NON ; Unity efface celles déjà envoyées sous 7 jours. À faire avant de désinstaller le jeu",
            en: "usage statistics: SETTINGS → STATISTICS, set to NO; Unity erases those already sent within 7 days. Do this before uninstalling the game",
            ja: "利用統計：「設定」→「統計」をオフにすると、送信済みの統計はUnityが7日以内に削除します。ゲームを削除する前に行ってください",
            ko: "사용 통계: «설정» → «통계»를 끄면 이미 보낸 통계를 Unity가 7일 이내에 삭제합니다. 게임을 삭제하기 전에 진행하세요",
            es: "estadísticas de uso: AJUSTES → ESTADÍSTICAS, en NO; Unity borra las ya enviadas en un plazo de 7 días. Hazlo antes de desinstalar el juego",
            de: "Nutzungsstatistiken: OPTIONEN → STATISTIKEN auf NEIN; Unity löscht die bereits gesendeten innerhalb von 7 Tagen. Bitte vor der Deinstallation des Spiels erledigen",
          },
          {
            fr: "progression et réglages gardés sur l'appareil : désinstallez le jeu. Une copie peut subsister dans la sauvegarde iCloud ou Google de votre appareil, que vous gérez dans ses réglages",
            en: "progress and settings kept on the device: uninstall the game. A copy may remain in your device’s iCloud or Google backup, which you manage in its settings",
            ja: "端末に保存された進行状況と設定：ゲームを削除してください。端末のiCloudまたはGoogleのバックアップにコピーが残ることがあり、端末の設定で管理できます",
            ko: "기기에 저장된 진행 상황과 설정: 게임을 삭제하세요. 기기의 iCloud 또는 Google 백업에 사본이 남을 수 있으며, 기기 설정에서 관리할 수 있습니다",
            es: "progreso y ajustes guardados en el dispositivo: desinstala el juego. Puede quedar una copia en la copia de seguridad de iCloud o Google de tu dispositivo, que gestionas en sus ajustes",
            de: "auf dem Gerät gespeicherter Fortschritt und Einstellungen: Deinstalliere das Spiel. Eine Kopie kann im iCloud- oder Google-Backup deines Geräts verbleiben, das du in dessen Einstellungen verwaltest",
          },
          {
            fr: "données publicitaires : elles sont détenues par Google et Unity Ads, auprès de qui la demande se fait directement (voir « Vos droits »)",
            en: "advertising data: it is held by Google and Unity Ads, to whom the request is made directly (see “Your rights”)",
            ja: "広告データ：GoogleとUnity Adsが保有しているため、各社に直接ご請求ください（下記の権利に関する項目を参照）",
            ko: "광고 데이터: Google과 Unity Ads가 보유하고 있으므로 해당 회사에 직접 요청해야 합니다(아래 권리 항목 참조)",
            es: "datos publicitarios: los conservan Google y Unity Ads, a quienes se dirige la solicitud directamente (véase el apartado sobre tus derechos)",
            de: "Werbedaten: Sie liegen bei Google und Unity Ads, an die du dich direkt wendest (siehe den Abschnitt zu deinen Rechten)",
          },
        ],
      },
    ],
    rightsUninstallDetail: {
      fr: "Désinstaller le jeu efface les données gardées sur votre appareil, mais pas vos données en ligne (nom de pilote, temps, fantômes, victoires) : pour celles-ci, suivez la rubrique « Supprimer vos données ».",
      en: "Uninstalling the game erases the data kept on your device, but not your online data (pilot name, times, ghosts, wins): for that, follow the “Deleting your data” section.",
      ja: "ゲームを削除すると端末に保存されたデータは消えますが、オンラインデータ（パイロット名、タイム、ゴースト、勝利数）は消えません。オンラインデータについては「データの削除」の項目をご覧ください。",
      ko: "게임을 삭제하면 기기에 저장된 데이터는 지워지지만 온라인 데이터(파일럿 이름, 기록, 고스트, 승리 횟수)는 지워지지 않습니다. 온라인 데이터는 «데이터 삭제» 항목을 따라 주세요.",
      es: "Desinstalar el juego borra los datos guardados en tu dispositivo, pero no tus datos en línea (nombre de piloto, tiempos, fantasmas, victorias): para estos, sigue el apartado «Eliminar tus datos».",
      de: "Das Deinstallieren des Spiels löscht die auf deinem Gerät gespeicherten Daten, nicht aber deine Online-Daten (Pilotenname, Zeiten, Geister, Siege): Folge dafür dem Abschnitt „Deine Daten löschen“.",
    },
    forChildren: false,
    updated: '2026-12-30',
    notes: [
      {
        fr: "Pour les services en ligne, l'appareil garde aussi le jeton de session, l'identifiant de joueur anonyme et votre nom de pilote : ceux-là, comme les meilleurs temps du contre-la-montre et le fantôme de votre meilleur tour, sont envoyés à Unity Gaming Services, comme décrit à la rubrique « Comptes et services de jeu ». Vroomics n'a accès ni à vos contacts, ni à vos photos, ni au micro, ni à la caméra, ni à votre position précise, et nous ne vendons pas vos données.",
        en: 'For the online services, the device also keeps the session token, the anonymous player identifier and your pilot name: these, like your time trial best times and the ghost of your best lap, are sent to Unity Gaming Services, as described under “Accounts and game services”. Vroomics has no access to your contacts, photos, microphone, camera or precise location, and we do not sell your data.',
        ja: 'オンラインサービスのために、端末はセッショントークン、匿名のプレイヤーID、パイロット名も保存します。これらは、タイムアタックのベストタイムやベストラップのゴーストと同じく、「アカウントとゲームサービス」の項で説明するとおりUnity Gaming Servicesに送られます。Vroomicsは連絡先、写真、マイク、カメラ、正確な位置情報にアクセスせず、私たちがあなたのデータを販売することもありません。',
        ko: '온라인 서비스를 위해 기기는 세션 토큰, 익명 플레이어 식별자, 파일럿 이름도 보관합니다. 이것들은 타임 어택 최고 기록, 최고 랩의 고스트와 마찬가지로 «계정과 게임 서비스» 항목에서 설명하듯 Unity Gaming Services로 전송됩니다. Vroomics는 연락처, 사진, 마이크, 카메라, 정확한 위치에 접근하지 않으며, 저희는 당신의 데이터를 판매하지 않습니다.',
        es: 'Para los servicios en línea, el dispositivo guarda también el token de sesión, el identificador de jugador anónimo y tu nombre de piloto: estos datos, igual que tus mejores tiempos de contrarreloj y el fantasma de tu mejor vuelta, se envían a Unity Gaming Services, como se describe en el apartado «Cuentas y servicios de juego». Vroomics no tiene acceso a tus contactos, fotos, micrófono, cámara ni a tu ubicación precisa, y no vendemos tus datos.',
        de: 'Für die Online-Dienste speichert das Gerät außerdem das Sitzungstoken, die anonyme Spieler-ID und deinen Pilotennamen: Diese werden, wie deine Zeitfahr-Bestzeiten und der Geist deiner besten Runde, an Unity Gaming Services gesendet, wie im Abschnitt „Konten und Spieldienste“ beschrieben. Vroomics hat keinen Zugriff auf deine Kontakte, Fotos, dein Mikrofon, deine Kamera oder deinen genauen Standort, und wir verkaufen deine Daten nicht.',
      },
      {
        fr: "Les statistiques envoyées à Unity Analytics (Unity Technologies) passent par son API web dans la version 1.1, et par son SDK intégré au jeu à partir de la version 2.0. Elles sont liées à un identifiant aléatoire propre à l'installation, sans lien avec votre identité ni avec l'identifiant publicitaire ; Unity en déduit le pays à partir de l'adresse IP. Dans l'Espace économique européen, au Royaume-Uni, en Suisse et sur un appareil réglé sur la Chine continentale, rien n'est envoyé sans votre accord : il est demandé au premier lancement par une question OUI / NON ou, sur iPhone à partir de la version 2.0, l'envoi reste coupé tant que vous ne l'activez pas vous-même dans PARAMÈTRES → STATISTIQUES. Ailleurs, l'envoi peut être actif par défaut. Vous pouvez le couper à tout moment dans PARAMÈTRES → STATISTIQUES : le jeu demande alors à Unity d'effacer les statistiques déjà envoyées, ce qui est fait sous 7 jours. L'appareil garde cet identifiant, votre choix et les statistiques pas encore envoyées. À partir de la version 2.0, le moteur Unity peut aussi transmettre à Unity des informations techniques sur l'appareil (modèle, système).",
        en: "The statistics sent to Unity Analytics (Unity Technologies) go through its web API in version 1.1, and through its SDK built into the game from version 2.0. They are tied to a random identifier specific to the installation, with no link to your identity or to the advertising identifier; Unity infers the country from the IP address. In the European Economic Area, the United Kingdom, Switzerland and on devices set to mainland China, nothing is sent without your agreement: it is asked at first launch with a yes-or-no question or, on iPhone from version 2.0, sending stays off until you turn it on yourself under SETTINGS → STATISTICS. Elsewhere, sending may be on by default. You can turn it off at any time under SETTINGS → STATISTICS: the game then asks Unity to erase the statistics already sent, which is done within 7 days. The device keeps this identifier, your choice and any statistics not yet sent. From version 2.0, the Unity engine may also send Unity technical information about the device (model, system).",
        ja: "Unity Analytics（Unity Technologies）への統計は、バージョン1.1ではそのWeb APIを通じて、バージョン2.0以降ではゲームに組み込まれたSDKを通じて送られます。統計はインストールごとのランダムなIDに結びつけられ、あなたの身元や広告IDとは関係ありません。UnityはIPアドレスから国を推定します。欧州経済領域、イギリス、スイス、および中国本土に設定された端末では、同意がなければ何も送信しません。同意は初回起動時に「はい／いいえ」で確認します。iPhoneのバージョン2.0以降では、「設定」→「統計」で自分で有効にするまで送信は停止したままです。それ以外の地域では、送信が初期設定で有効な場合があります。「設定」→「統計」からいつでも停止でき、そのときゲームはUnityに送信済みの統計の削除を依頼し、7日以内に削除されます。端末はこのID、あなたの選択、まだ送信していない統計を保存します。バージョン2.0以降では、Unityエンジンが端末の技術情報（機種、システム）をUnityに送ることもあります。",
        ko: "Unity Analytics(Unity Technologies)로 보내는 통계는 버전 1.1에서는 웹 API를 통해, 버전 2.0부터는 게임에 포함된 SDK를 통해 전송됩니다. 통계는 설치별 무작위 식별자에 연결되며, 신원이나 광고 식별자와는 관련이 없습니다. Unity는 IP 주소로 국가를 추정합니다. 유럽경제지역, 영국, 스위스 및 중국 본토로 설정된 기기에서는 동의 없이는 아무것도 전송하지 않습니다. 동의는 첫 실행 시 예/아니요 질문으로 확인하며, iPhone 버전 2.0부터는 «설정» → «통계»에서 직접 켜기 전까지 전송이 꺼져 있습니다. 그 밖의 지역에서는 전송이 기본으로 켜져 있을 수 있습니다. «설정» → «통계»에서 언제든지 끌 수 있으며, 그러면 게임이 Unity에 이미 보낸 통계의 삭제를 요청하고 7일 이내에 삭제됩니다. 기기는 이 식별자, 선택 내용, 아직 보내지 않은 통계를 보관합니다. 버전 2.0부터는 Unity 엔진이 기기의 기술 정보(모델, 시스템)를 Unity에 보낼 수도 있습니다.",
        es: "Las estadísticas enviadas a Unity Analytics (Unity Technologies) pasan por su API web en la versión 1.1, y por su SDK integrado en el juego a partir de la versión 2.0. Están vinculadas a un identificador aleatorio propio de la instalación, sin relación con tu identidad ni con el identificador publicitario; Unity deduce el país a partir de la dirección IP. En el Espacio Económico Europeo, el Reino Unido, Suiza y en los dispositivos configurados para China continental, no se envía nada sin tu consentimiento: se pide en el primer inicio con una pregunta SÍ / NO o, en iPhone a partir de la versión 2.0, el envío permanece desactivado hasta que lo actives tú en AJUSTES → ESTADÍSTICAS. En el resto del mundo, el envío puede estar activado por defecto. Puedes desactivarlo en cualquier momento en AJUSTES → ESTADÍSTICAS: el juego pide entonces a Unity que borre las estadísticas ya enviadas, lo que se hace en un plazo de 7 días. El dispositivo guarda ese identificador, tu elección y las estadísticas aún no enviadas. A partir de la versión 2.0, el motor Unity también puede transmitir a Unity información técnica del dispositivo (modelo, sistema).",
        de: "Die an Unity Analytics (Unity Technologies) gesendeten Statistiken laufen in Version 1.1 über dessen Web-API und ab Version 2.0 über das ins Spiel eingebaute SDK. Sie sind mit einer zufälligen Kennung der jeweiligen Installation verknüpft, ohne Bezug zu deiner Identität oder zur Werbe-ID; Unity leitet das Land aus der IP-Adresse ab. Im Europäischen Wirtschaftsraum, im Vereinigten Königreich, in der Schweiz und auf Geräten, die auf das chinesische Festland eingestellt sind, wird nichts ohne deine Zustimmung gesendet: Sie wird beim ersten Start mit einer JA/NEIN-Frage eingeholt; auf dem iPhone bleibt das Senden ab Version 2.0 ausgeschaltet, bis du es selbst unter OPTIONEN → STATISTIKEN einschaltest. Anderswo kann das Senden standardmäßig aktiv sein. Du kannst es jederzeit unter OPTIONEN → STATISTIKEN abschalten: Das Spiel bittet Unity dann, die bereits gesendeten Statistiken zu löschen, was innerhalb von 7 Tagen geschieht. Das Gerät speichert diese Kennung, deine Wahl und noch nicht gesendete Statistiken. Ab Version 2.0 kann die Unity-Engine außerdem technische Informationen über das Gerät (Modell, System) an Unity übermitteln.",
      },
      {
        fr: "Vroomics est gratuit grâce à la publicité, sans aucun achat intégré. L'interstitiel ne s'affiche qu'en quittant l'écran d'arrivée : jamais avant la troisième course de la session, jamais entre deux courses d'une coupe, au plus une fois toutes les trois courses et au moins deux minutes et demie après le précédent. Les vidéos récompensées (« ×2 CRÉDITS » à l'arrivée, « +6 JETONS » à l'écran MULTIJOUEUR) ne se lancent que si vous appuyez vous-même sur leur bouton.",
        en: 'Vroomics is free thanks to advertising, with no in-app purchases at all. The interstitial only appears when you leave the finish screen: never before the third race of the session, never between two races of a cup, at most once every three races and at least two and a half minutes after the previous one. The rewarded videos (“×2 CREDITS” at the finish, “+6 TOKENS” on the MULTIPLAYER screen) only start if you tap their button yourself.',
        ja: 'Vroomicsは広告によって無料で、アプリ内課金は一切ありません。インタースティシャル広告はゴール画面を閉じるときにだけ表示されます。セッションの3レース目より前や、カップのレースとレースのあいだには表示されず、3レースに1回まで、前回から2分30秒以上あけて表示されます。リワード動画（ゴール時の「クレジット2倍」、マルチプレイ画面の「+6トークン」）は、あなた自身がボタンを押したときだけ始まります。',
        ko: 'Vroomics는 광고 덕분에 무료이며, 인앱 구매는 전혀 없습니다. 전면 광고는 결승 화면을 나갈 때만 나타납니다. 세션의 세 번째 레이스 이전이나 컵의 레이스 사이에는 나오지 않고, 세 레이스에 한 번까지이며, 이전 광고로부터 최소 2분 30초가 지나야 합니다. 보상형 영상(결승 때의 «크레딧 2배», 멀티플레이 화면의 «+6 토큰»)은 직접 버튼을 눌렀을 때만 시작됩니다.',
        es: 'Vroomics es gratuito gracias a la publicidad, sin ninguna compra integrada. El anuncio intersticial solo aparece al salir de la pantalla de llegada: nunca antes de la tercera carrera de la sesión, nunca entre dos carreras de una copa, como mucho una vez cada tres carreras y al menos dos minutos y medio después del anterior. Los vídeos con recompensa («×2 CRÉDITOS» en la meta, «+6 FICHAS» en la pantalla MULTIJUGADOR) solo se inician si tú mismo pulsas su botón.',
        de: 'Vroomics ist dank Werbung kostenlos und hat keinerlei In-App-Käufe. Die Vollbildwerbung erscheint nur beim Verlassen des Zielbildschirms: nie vor dem dritten Rennen der Sitzung, nie zwischen zwei Rennen eines Pokals, höchstens einmal alle drei Rennen und mindestens zweieinhalb Minuten nach der vorherigen. Die Belohnungsvideos („×2 CREDITS“ im Ziel, „+6 CHIPS“ im MULTIPLAYER-Bildschirm) starten nur, wenn du selbst auf ihre Schaltfläche tippst.',
      },
      {
        fr: "Sur iPhone, la demande de suivi (ATT) et, là où il est requis, l'écran de consentement publicitaire (UMP) sont présentés au lancement. À partir de la version 2.0, la demande de suivi vient en premier : si vous la refusez, aucune autre question publicitaire n'est posée et les annonces ne sont pas personnalisées. Refuser ne bloque jamais le jeu. Sur Android, cette demande de suivi n'existe pas : seul l'écran de consentement s'affiche, là où il est requis, et l'identifiant publicitaire se réinitialise ou se supprime dans les paramètres Google de l'appareil, rubrique Annonces. Quand un choix a été enregistré par ce formulaire, le bouton MES CHOIX de PARAMÈTRES → PUBLICITÉS le rouvre. Sur iPhone, l'autorisation de suivi se retire aussi dans Réglages → Confidentialité et sécurité → Suivi.",
        en: "On iPhone, the tracking request (ATT) and, where required, the advertising consent form (UMP) are shown at launch. From version 2.0, the tracking request comes first: if you decline it, no other advertising question is asked and ads are not personalised. Declining never blocks the game. On Android, this tracking request does not exist: only the consent form is shown, where required, and the advertising identifier can be reset or deleted in the device’s Google settings, under Ads. When a choice has been recorded through this form, the MY CHOICES button under SETTINGS → ADS reopens it. On iPhone, tracking permission can also be withdrawn in Settings → Privacy & Security → Tracking.",
        ja: "iPhoneでは、起動時にトラッキングの許可（ATT）と、必要な地域では広告の同意画面（UMP）が表示されます。バージョン2.0以降はトラッキングの許可が先に表示され、拒否した場合は広告に関するほかの質問は表示されず、広告はパーソナライズされません。拒否してもゲームが遊べなくなることはありません。Androidにはこのトラッキングの許可はなく、必要な地域で同意画面だけが表示されます。広告IDは端末のGoogle設定の「広告」からリセットまたは削除できます。この画面で選択が保存されている場合は、「設定」→「広告」の「同意設定」ボタンから開き直せます。iPhoneでは、「設定」→「プライバシーとセキュリティ」→「トラッキング」から許可を取り消すこともできます。",
        ko: "iPhone에서는 실행 시 추적 허용 요청(ATT)과, 필요한 지역에서는 광고 동의 화면(UMP)이 표시됩니다. 버전 2.0부터는 추적 허용 요청이 먼저 표시되며, 거부하면 광고에 관한 다른 질문은 나오지 않고 광고도 맞춤화되지 않습니다. 거부해도 게임이 막히지 않습니다. Android에는 이 추적 허용 요청이 없으며, 필요한 지역에서 동의 화면만 표시됩니다. 광고 ID는 기기의 Google 설정에 있는 «광고» 항목에서 재설정하거나 삭제할 수 있습니다. 이 화면에서 선택한 내용이 저장되어 있으면 «설정» → «광고»의 «내 선택» 버튼으로 다시 열 수 있습니다. iPhone에서는 설정 → 개인정보 보호 및 보안 → 추적에서 추적 허용을 철회할 수도 있습니다.",
        es: "En iPhone, la solicitud de seguimiento (ATT) y, donde es obligatoria, la pantalla de consentimiento publicitario (UMP) se muestran al iniciar. A partir de la versión 2.0, la solicitud de seguimiento aparece primero: si la rechazas, no se hace ninguna otra pregunta publicitaria y los anuncios no se personalizan. Rechazar nunca bloquea el juego. En Android esta solicitud no existe: solo se muestra la pantalla de consentimiento, donde es obligatoria, y el identificador publicitario se restablece o se elimina en los ajustes de Google del dispositivo, apartado Anuncios. Cuando se ha guardado una elección con ese formulario, el botón MIS OPCIONES de AJUSTES → ANUNCIOS vuelve a abrirlo. En iPhone, el permiso de seguimiento también se retira en Ajustes → Privacidad y seguridad → Rastreo.",
        de: "Auf dem iPhone erscheinen beim Start die Tracking-Anfrage (ATT) und, wo erforderlich, das Werbe-Einwilligungsformular (UMP). Ab Version 2.0 kommt die Tracking-Anfrage zuerst: Lehnst du sie ab, wird keine weitere Frage zur Werbung gestellt und die Werbung wird nicht personalisiert. Eine Ablehnung blockiert das Spiel nie. Auf Android gibt es diese Tracking-Anfrage nicht: Es erscheint nur das Einwilligungsformular, wo es erforderlich ist, und die Werbe-ID lässt sich in den Google-Einstellungen des Geräts unter „Werbung“ zurücksetzen oder löschen. Wurde über dieses Formular eine Wahl gespeichert, öffnet die Schaltfläche MEINE WAHL unter OPTIONEN → WERBUNG es erneut. Auf dem iPhone lässt sich die Tracking-Erlaubnis auch unter Einstellungen → Datenschutz & Sicherheit → Tracking widerrufen.",
      },
    ],
  },
  // Fioles & Poisons 1.0 (build 3, App Store depuis le 9 novembre 2026) —
  // relu le 29 novembre 2026 dans ~/StudioProjects/Multistore/FioleEtPoisons
  // (Godot 4.7 ; dossier sans dépôt git, fichiers du 2 novembre, iOS
  // `short_version="1.0"`, `version="3"` dans export_presets.cfg).
  // `scripts/ads.gd` : greffon Poing Studios AdMob, interstitiel entre deux
  // niveaux (jamais avant trois niveaux réussis — `best_stars.size()` dans
  // scripts/main.gd —, 120 s d'écart) et vidéo récompensée qui rend un
  // antidote ; formulaire UMP après l'écran de lancement, puis la question
  // ATT, posée par le greffon `addons/att` (`ATTrackingManager
  // requestTrackingAuthorization`), d'où `att: true` ; bouton « Confidentialité
  // des pubs » des paramètres (`scripts/home.gd`) qui appelle
  // `show_privacy_options_form` là où il est requis, d'où `umpReopen` par
  // défaut ; aucune restriction de contenu (`familyContent: false`). Médiation
  // Unity Ads et Liftoff (`[admob]` de project.godot). Publicité sur iOS
  // seulement (`general/android/enabled=false`). `scripts/game_center.gd` :
  // Game Center (greffon `addons/gamecenter`, `entitlements/game_center=true`),
  // connexion après les questions de confidentialité, classements
  // `fioles_level` et `fioles_stars`, succès. Sauvegardes : `user://save.cfg`
  // (scripts/main.gd) et `user://settings.cfg` (scripts/settings.gd). Aucun
  // achat intégré, aucune mesure d'audience, aucun autre serveur.
  fioleetpoison: {
    platforms: ['iOS'],
    localData: [
      {
        fr: 'dernier niveau débloqué et étoiles obtenues à chaque niveau',
        en: 'last unlocked level and the stars earned in each level',
      },
      {
        fr: 'tutoriel terminé ou non',
        en: 'whether the tutorial has been completed',
      },
      {
        fr: 'réglages (vibrations)',
        en: 'settings (vibrations)',
      },
    ],
    ads: {
      network: 'Google AdMob',
      formats: ['interstitial', 'rewarded'],
      ump: true,
      att: true,
      familyContent: false,
      mediation: [
        { name: 'Unity Ads', privacyUrl: 'https://unity.com/legal/game-player-and-app-user-privacy-policy' },
        { name: 'Liftoff Monetize (VungleAdsSDK)', privacyUrl: 'https://liftoff.ai/privacy-policy/' },
      ],
    },
    purchases: [],
    analytics: null,
    network: {
      purpose: {
        fr: "le chargement des publicités (Google et, par la médiation, Unity Ads et Liftoff Monetize) et de leur écran de consentement, ainsi que les classements et succès Game Center si vous y êtes connecté. Aucun autre serveur n'est contacté, et le jeu se joue entièrement hors ligne",
        en: 'loading ads (Google and, through mediation, Unity Ads and Liftoff Monetize) and their consent form, and Game Center leaderboards and achievements if you are signed in. No other server is contacted, and the game can be played entirely offline',
      },
    },
    accounts: {
      service: 'Game Center',
      what: 'deux classements (niveau atteint et total d’étoiles) et les succès',
    },
    forChildren: false,
    updated: '2026-11-29',
    notes: [
      {
        fr: "Fioles & Poisons est gratuit grâce à la publicité, sans aucun achat intégré. L'interstitiel ne s'affiche qu'en passant d'un niveau au suivant : jamais avant d'avoir réussi trois niveaux, et au moins deux minutes après une autre annonce. Le son du jeu est coupé pendant les annonces. La vidéo récompensée, qui rend un antidote quand vous n'en avez plus, ne se lance que si vous appuyez vous-même sur son bouton.",
        en: 'Fioles & Poisons is free thanks to advertising, with no in-app purchases at all. The interstitial only appears when you move from one level to the next: never before you have cleared three levels, and at least two minutes after another ad. The game’s sound is muted during ads. The rewarded video, which gives you an antidote when you have run out, only starts if you tap its button yourself.',
      },
      {
        fr: "Au premier lancement, une fois l'écran d'ouverture passé, viennent l'écran de consentement publicitaire (UMP) là où il est requis, puis la demande de suivi d'iOS (ATT), et enfin la connexion à Game Center. Refuser ne bloque jamais le jeu. Là où le consentement est requis, le bouton « Confidentialité des pubs » des paramètres rouvre ce formulaire. Le bouton de remise à zéro des paramètres efface toute la progression enregistrée sur l'appareil.",
        en: 'At first launch, once the opening screen is over, come the advertising consent form (UMP) where it is required, then the iOS tracking request (ATT), and finally the Game Center sign-in. Declining never blocks the game. Where consent is required, the “Ad privacy options” button in the settings reopens this form. The reset button in the settings erases all the progress saved on the device.',
      },
    ],
  },
  // Perfect Demolition 2.0 (App Store, 23 novembre 2026, build 2026112301) —
  // relu le 29 novembre 2026 dans ~/StudioProjects/AppStore/PerfectDemolition/unity
  // (portage Unity 6000.6.8f1 ; la 1.x Godot de la racine du dépôt n'est plus
  // celle qui est en ligne). Dans Assets/PerfectDemolition/Scripts :
  // `App/Ads.cs` (Google Mobile Ads 11.6, médiation Liftoff 5.7.10 et Unity
  // Ads 3.22 dans Packages/manifest.json ; interstitiel en quittant l'écran de
  // résultat, jamais avant trois niveaux différents joués, 120 s d'écart ;
  // vidéos récompensées ; UMP avant toute demande ; publicité sur iOS
  // seulement, symbole `PD_ADMOB` pour `iPhone` dans ProjectSettings). Aucun
  // appel ATT dans le code (`Editor/IosPostprocess.cs` ne fait que déclarer
  // NSUserTrackingUsageDescription et lier AppTrackingTransparency), d'où
  // `att: false` ; aucun `ShowPrivacyOptionsForm` (`umpReopen: false`), aucun
  // `RequestConfiguration` (`familyContent: false`). `App/Analytics.cs` :
  // Unity Analytics 6.3 (com.unity.services.analytics), environnement
  // « production », versions publiées seulement ; là où le RGPD s'applique,
  // collecte seulement si le formulaire UMP a donné les finalités TCF 1 et 8
  // (`Allowed()`), aucun interrupteur dans les réglages (`App/Screens.cs`) ;
  // événements levelStarted, levelFinished, adWatched. `Core/GameState.cs` :
  // `save.json` dans persistentDataPath. Aucun achat intégré, aucun compte.
  perfectdemolition: {
    platforms: ['iOS', 'Android'],
    localData: [
      {
        fr: 'pièces gagnées et niveau de chaque outil',
        en: 'coins earned and the level of each tool',
      },
      {
        fr: 'étoiles et meilleur score de chaque niveau, trophées et médailles de défi',
        en: 'stars and best score for each level, trophies and challenge medals',
      },
      {
        fr: 'date du dernier défi du jour et série de jours consécutifs',
        en: 'date of the last daily challenge and streak of consecutive days',
      },
      {
        fr: 'matières déjà rencontrées et outils offerts, pour ne les présenter qu’une fois',
        en: 'materials already encountered and tools already given, so they are only introduced once',
      },
      {
        fr: 'réglages (langue, sons, musique, vibrations)',
        en: 'settings (language, sounds, music, vibrations)',
      },
    ],
    ads: {
      network: 'Google AdMob',
      formats: ['interstitial', 'rewarded'],
      ump: true,
      att: false,
      umpReopen: false,
      familyContent: false,
      mediation: [
        { name: 'Unity Ads', privacyUrl: 'https://unity.com/legal/game-player-and-app-user-privacy-policy' },
        { name: 'Liftoff Monetize (VungleAdsSDK)', privacyUrl: 'https://liftoff.ai/privacy-policy/' },
      ],
    },
    purchases: [],
    // Phrase type : « Perfect Demolition remonte Unity Analytics, pour … ».
    analytics: {
      vendors: ['Unity Analytics'],
      optOut: false,
      purpose: {
        fr: "améliorer le jeu grâce à des statistiques d'usage : niveaux commencés et terminés (numéro du niveau ou défi du jour, coups prévus et joués, pourcentage détruit, étoiles, réussite) et publicités vues, accompagnés des informations techniques que joint le kit Unity (modèle et système de l'appareil, version du jeu, pays déduit de l'adresse IP). Ces statistiques sont liées à un identifiant d'installation créé par Unity, sans lien avec votre identité, et ne servent jamais à la publicité",
        en: 'improve the game with usage statistics: levels started and finished (level number or daily challenge, strikes allowed and used, percentage destroyed, stars, success) and ads watched, along with the technical information the Unity kit attaches (device model and operating system, game version, country inferred from the IP address). These statistics are tied to an installation identifier created by Unity, with no link to your identity, and are never used for advertising',
      },
    },
    network: {
      purpose: {
        fr: "le chargement des publicités (Google et, par la médiation, Unity Ads et Liftoff Monetize) et de leur écran de consentement, ainsi que l'envoi des statistiques d'usage à Unity Analytics. Aucun autre serveur n'est contacté, et le jeu se joue entièrement hors ligne",
        en: 'loading ads (Google and, through mediation, Unity Ads and Liftoff Monetize) and their consent form, and sending usage statistics to Unity Analytics. No other server is contacted, and the game can be played entirely offline',
      },
    },
    accounts: null,
    forChildren: false,
    updated: '2026-11-29',
    notes: [
      {
        fr: "Perfect Demolition est gratuit grâce à la publicité, sans aucun achat intégré. L'interstitiel ne s'affiche qu'en quittant l'écran de résultat d'un niveau : jamais avant d'avoir joué trois niveaux différents, et au moins deux minutes après une autre annonce. Le son du jeu est coupé pendant les annonces. Les vidéos récompensées (doubler les gains d'un niveau réussi, recevoir des pièces à l'atelier) ne se lancent que si vous appuyez vous-même sur leur bouton.",
        en: 'Perfect Demolition is free thanks to advertising, with no in-app purchases at all. The interstitial only appears when you leave a level’s result screen: never before you have played three different levels, and at least two minutes after another ad. The game’s sound is muted during ads. Rewarded videos (doubling the winnings of a cleared level, receiving coins in the workshop) only start if you tap their button yourself.',
      },
      {
        fr: "Les statistiques sont envoyées à Unity Analytics, un service de Unity Technologies (politique : https://unity.com/legal/game-player-and-app-user-privacy-policy). Dans l'Espace économique européen, au Royaume-Uni et en Suisse, elles ne partent que si vous avez accepté, dans l'écran de consentement présenté au lancement, le stockage d'informations sur l'appareil et la mesure d'audience ; sinon rien n'est envoyé. Ailleurs, l'envoi est actif. Le jeu ne propose pas d'interrupteur pour le couper : pour faire supprimer les statistiques déjà envoyées, écrivez-nous.",
        en: 'Statistics are sent to Unity Analytics, a Unity Technologies service (policy: https://unity.com/legal/game-player-and-app-user-privacy-policy). In the European Economic Area, the United Kingdom and Switzerland, they are only sent if you accepted, in the consent form shown at launch, the storage of information on the device and audience measurement; otherwise nothing is sent. Elsewhere, sending is on. The game has no switch to turn it off: to have statistics already sent deleted, write to us.',
      },
    ],
  },
  // Capsule Collector 1.1.0 (build 5) — relu le 29 novembre 2026 dans
  // ~/StudioProjects/Multistore/Capsule_collector (commit 25df246, « cadeau
  // quotidien, Noël, Firebase ») : `lib/ads/*` (AdMob 9.0.0, interstitiel et
  // vidéo récompensée ; UMP au lancement puis ATT sur iOS,
  // `showPrivacyOptionsForm` derrière « Choix de confidentialité des pubs »
  // quand UMP l'exige ; aucun `maxAdContentRating` ni
  // `tagForChildDirectedTreatment`), `AdPolicy` de `lib/ads/ad_config.dart`
  // (interstitiel), `lib/models/save_data.dart` et `lib/state/game_controller.dart`
  // (`shared_preferences`, clé `save_v1` : série du cadeau quotidien, jours de
  // jeu, demandes d'avis). Nouveau en 1.1.0 : `lib/core/telemetry.dart`
  // (Firebase Analytics + Crashlytics, projet `capsule-collector-4c669`),
  // initialisé dans `main.dart` avant l'écran de consentement, collecte active
  // en release, aucun interrupteur dans le jeu ; `GoogleAppMeasurement/
  // IdentitySupport` dans `ios/Podfile.lock` (IDFA si l'ATT est accepté), pas
  // de retrait de `AD_ID` dans l'AndroidManifest. `in_app_review` pour la
  // demande d'avis. Aucun achat intégré, aucun compte. App iPhone (et non
  // iPad) et Android.
  // 9 décembre 2026 : médiation AdMob → Liftoff Monetize (SDK VungleAds) ajoutée
  // puis, le même jour, Unity Ads (Unity Technologies), décrit dans la même note.
  // à l'app. Décrite dans `ads.notes`, comme pour Binero ou Zellige, et non dans
  // `mediation` : le relais du consentement n'a pas été vérifié dans le code.
  capsulecollector: {
    platforms: ['iOS', 'Android'],
    localData: [
      {
        fr: 'pièces, points d’expérience et niveau de collectionneur',
        en: 'coins, experience points and collector level',
        ja: 'コイン、経験値、コレクターレベル',
        ko: '코인, 경험치, 컬렉터 레벨',
        es: 'monedas, puntos de experiencia y nivel de coleccionista',
        de: 'Münzen, Erfahrungspunkte und Sammlerstufe',
      },
      {
        fr: 'prochain niveau à jouer et meilleur nombre de coups de chaque niveau',
        en: 'next level to play and best number of moves for each level',
        ja: '次に遊ぶレベルと、各レベルの最少手数',
        ko: '다음에 할 레벨과 레벨별 최소 이동 횟수',
        es: 'siguiente nivel por jugar y mejor número de movimientos de cada nivel',
        de: 'nächstes zu spielendes Level und beste Zugzahl jedes Levels',
      },
      {
        fr: 'figurines obtenues, nombre d’exemplaires de chacune et figurines déjà vues',
        en: 'figures obtained, number of copies of each and figures already seen',
        ja: '手に入れたフィギュア、それぞれの個数、すでに見たフィギュア',
        ko: '얻은 피규어, 피규어별 개수, 이미 본 피규어',
        es: 'figuras conseguidas, número de ejemplares de cada una y figuras ya vistas',
        de: 'erhaltene Figuren, Anzahl der Exemplare jeder Figur und bereits gesehene Figuren',
      },
      {
        fr: 'compteurs de garantie des machines à capsules et nombre de tours',
        en: 'capsule machine guarantee counters and number of spins',
        ja: 'ガチャの保証カウンターと回した回数',
        ko: '뽑기 기계의 보장 카운터와 돌린 횟수',
        es: 'contadores de garantía de las máquinas de cápsulas y número de tiradas',
        de: 'Garantiezähler der Kapselautomaten und Anzahl der Drehungen',
      },
      {
        fr: 'disposition et décor de la chambre',
        en: 'room layout and decor',
        ja: 'おへやの配置と内装',
        ko: '방의 배치와 테마',
        es: 'disposición y decorado de la habitación',
        de: 'Anordnung und Dekor des Zimmers',
      },
      {
        fr: 'cadeau quotidien : dernier jour récupéré, longueur de la série et figurines de fidélité déjà reçues',
        en: 'daily gift: last day claimed, streak length and loyalty figures already received',
        ja: '毎日のプレゼント：最後に受け取った日、連続日数、受け取ったログインごほうびフィギュア',
        ko: '매일 선물: 마지막으로 받은 날, 연속 일수, 이미 받은 출석 보상 피규어',
        es: 'regalo diario: último día recogido, duración de la racha y figuras de fidelidad ya recibidas',
        de: 'tägliches Geschenk: zuletzt abgeholter Tag, Länge der Serie und bereits erhaltene Treuefiguren',
      },
      {
        fr: 'nombre de sessions et de jours de jeu, et date de la dernière demande d’avis',
        en: 'number of sessions and days played, and date of the last review request',
        ja: 'セッション数とプレイした日数、最後にレビューをお願いした日時',
        ko: '세션 수와 플레이한 날 수, 마지막 리뷰 요청 날짜',
        es: 'número de sesiones y de días de juego, y fecha de la última solicitud de valoración',
        de: 'Anzahl der Sitzungen und Spieltage sowie Datum der letzten Bewertungsanfrage',
      },
      {
        fr: 'capsule offerte et tutoriel déjà utilisés',
        en: 'whether the free capsule and the tutorial have been used',
        ja: '無料カプセルとチュートリアルを使ったかどうか',
        ko: '무료 캡슐과 튜토리얼 사용 여부',
        es: 'si ya se usaron la cápsula de regalo y el tutorial',
        de: 'ob die Gratiskapsel und das Tutorial schon genutzt wurden',
      },
      {
        fr: 'réglages (musique, sons, vibrations)',
        en: 'settings (music, sounds, vibrations)',
        ja: '設定（音楽、効果音、振動）',
        ko: '설정(음악, 효과음, 진동)',
        es: 'ajustes (música, sonidos, vibraciones)',
        de: 'Einstellungen (Musik, Töne, Vibrationen)',
      },
      {
        fr: 'compteurs qui espacent les publicités (niveaux terminés depuis la dernière, heure de la dernière)',
        en: 'counters that space out ads (levels completed since the last one, time of the last one)',
        ja: '広告の間隔を空けるためのカウンター（前回から終えたレベル数、前回の時刻）',
        ko: '광고 간격을 두기 위한 카운터(지난 광고 이후 끝낸 레벨 수, 지난 광고 시각)',
        es: 'contadores que espacian los anuncios (niveles terminados desde el último, hora del último)',
        de: 'Zähler, die Werbung zeitlich verteilen (seit der letzten beendete Level, Uhrzeit der letzten)',
      },
    ],
    ads: {
      network: 'Google AdMob',
      formats: ['interstitial', 'rewarded'],
      ump: true,
      att: true,
      familyContent: false,
      notes: [
        {
          fr: "Le jeu intègre aussi, par la médiation AdMob, les SDK Unity Ads (Unity Technologies) et Liftoff Monetize (Vungle). Pour les enchères et les annonces qu'ils diffusent, ils peuvent traiter l'adresse IP, des informations sur l'appareil, des identifiants publicitaires ou liés à l'application et les interactions avec les annonces. Leurs politiques, où vous pouvez aussi exercer vos droits : https://unity.com/legal/game-player-and-app-user-privacy-policy et https://liftoff.ai/privacy-policy/",
          en: 'Through AdMob mediation, the game also includes the Unity Ads (Unity Technologies) and Liftoff Monetize (Vungle) SDKs. For auctions and the ads they serve, they may process IP address, device information, advertising or app-related identifiers and interactions with ads. Their policies, under which you can also exercise your rights: https://unity.com/legal/game-player-and-app-user-privacy-policy and https://liftoff.ai/privacy-policy/',
          ja: "AdMobメディエーションを通じて、Unity Ads（Unity Technologies）とLiftoff Monetize（Vungle）のSDKも組み込まれています。これらはオークションと配信する広告のために、IPアドレス、端末に関する情報、広告識別子やアプリに関連する識別子、広告とのやり取りを処理することがあります。各社のポリシー（権利の行使もこちらから可能です）：https://unity.com/legal/game-player-and-app-user-privacy-policy および https://liftoff.ai/privacy-policy/",
          ko: "AdMob 미디에이션을 통해 Unity Ads(Unity Technologies)와 Liftoff Monetize(Vungle) SDK도 포함되어 있습니다. 이들은 입찰과 게재하는 광고를 위해 IP 주소, 기기 정보, 광고 식별자나 앱 관련 식별자, 광고와의 상호작용을 처리할 수 있습니다. 각 사의 정책(권리 행사도 가능): https://unity.com/legal/game-player-and-app-user-privacy-policy 및 https://liftoff.ai/privacy-policy/",
          es: "Mediante la mediación de AdMob, el juego también integra los SDK de Unity Ads (Unity Technologies) y Liftoff Monetize (Vungle). Para las subastas y los anuncios que sirven, pueden tratar la dirección IP, información sobre el dispositivo, identificadores publicitarios o vinculados a la aplicación y las interacciones con los anuncios. Sus políticas, donde también puedes ejercer tus derechos: https://unity.com/legal/game-player-and-app-user-privacy-policy y https://liftoff.ai/privacy-policy/",
          de: "Über die AdMob-Mediation enthält das Spiel außerdem die SDKs von Unity Ads (Unity Technologies) und Liftoff Monetize (Vungle). Für Auktionen und die von ihnen ausgelieferte Werbung können sie die IP-Adresse, Geräteinformationen, Werbe- oder App-bezogene Kennungen und Interaktionen mit Anzeigen verarbeiten. Ihre Datenschutzerklärungen, in denen du auch deine Rechte ausüben kannst: https://unity.com/legal/game-player-and-app-user-privacy-policy und https://liftoff.ai/privacy-policy/",
        },
      ],
    },
    purchases: [],
    analytics: {
      vendors: ['Firebase Analytics', 'Firebase Crashlytics'],
      optOut: false,
      // Identifiant d'instance Firebase, et IDFA / identifiant publicitaire
      // Android quand le système le fournit : pseudonyme, pas anonyme.
      anonymous: false,
      purpose: {
        fr: "comprendre comment le jeu est joué et l'améliorer, et corriger ses plantages : niveaux commencés, réussis, quittés ou recommencés (numéro, coups, étoiles, durée, pouvoirs utilisés), tutoriel, capsules tirées (série, rareté, nouveauté), collections complétées, niveau de collectionneur, cadeaux quotidiens récupérés, demandes d'avis et publicités demandées ou vues, avec les mesures automatiques de Firebase (sessions, modèle et système de l'appareil, pays, version du jeu, identifiant propre à l'installation) et les rapports de plantage. Cette remontée démarre au lancement du jeu, avant l'écran de consentement publicitaire, et le jeu ne propose pas de réglage pour la couper. L'identifiant publicitaire de l'appareil peut y être associé si vous avez autorisé le suivi sur iPhone, ou si les réglages publicitaires de votre appareil Android le permettent",
        en: 'understand how the game is played, improve it and fix its crashes: levels started, completed, quit or restarted (number, moves, stars, duration, powers used), the tutorial, capsules drawn (series, rarity, whether new), completed collections, collector level, daily gifts claimed, review requests and ads requested or shown, along with Firebase’s automatic measurements (sessions, device model and operating system, country, game version, an installation identifier) and crash reports. This starts when the game launches, before the advertising consent form, and the game offers no setting to turn it off. The device’s advertising identifier may be linked to it if you have allowed tracking on iPhone, or if the advertising settings of your Android device allow it',
        ja: 'ゲームの遊ばれ方を理解して改善し、クラッシュを修正するため：レベルの開始・クリア・中断・やり直し（番号、手数、星、時間、使ったパワー）、チュートリアル、引いたカプセル（シリーズ、レア度、新しいかどうか）、コンプリートしたコレクション、コレクターレベル、受け取った毎日のプレゼント、レビューのお願い、リクエストまたは表示された広告、そしてFirebaseの自動計測（セッション、端末の機種とOS、国、ゲームのバージョン、インストールごとの識別子）とクラッシュレポート。この送信はゲームの起動時、広告の同意画面より前に始まり、ゲーム内にこれを止める設定はありません。iPhoneでトラッキングを許可した場合、またはAndroid端末の広告設定が許す場合、端末の広告識別子が結びつけられることがあります',
        ko: '게임이 어떻게 플레이되는지 이해하고 개선하며 충돌을 고치기 위해: 레벨 시작·완료·나가기·다시 시작(번호, 이동 횟수, 별, 시간, 사용한 능력), 튜토리얼, 뽑은 캡슐(시리즈, 희귀도, 새 피규어 여부), 완성한 컬렉션, 컬렉터 레벨, 받은 매일 선물, 리뷰 요청, 요청되거나 표시된 광고, 그리고 Firebase의 자동 측정(세션, 기기 모델과 운영체제, 국가, 게임 버전, 설치별 식별자)과 충돌 보고서. 이 전송은 게임 실행 시, 광고 동의 화면보다 먼저 시작되며, 게임에는 이를 끄는 설정이 없습니다. iPhone에서 추적을 허용했거나 Android 기기의 광고 설정이 허용하는 경우 기기의 광고 식별자가 연결될 수 있습니다',
        es: 'entender cómo se juega, mejorar el juego y corregir sus cierres inesperados: niveles empezados, superados, abandonados o reiniciados (número, movimientos, estrellas, duración, poderes usados), el tutorial, cápsulas obtenidas (serie, rareza, si es nueva), colecciones completadas, nivel de coleccionista, regalos diarios recogidos, solicitudes de valoración y anuncios solicitados o mostrados, junto con las mediciones automáticas de Firebase (sesiones, modelo y sistema del dispositivo, país, versión del juego, un identificador de instalación) y los informes de errores. Este envío empieza al abrir el juego, antes de la pantalla de consentimiento publicitario, y el juego no ofrece ningún ajuste para desactivarlo. El identificador publicitario del dispositivo puede asociarse si has autorizado el seguimiento en iPhone, o si los ajustes publicitarios de tu dispositivo Android lo permiten',
        de: 'zu verstehen, wie das Spiel gespielt wird, es zu verbessern und Abstürze zu beheben: begonnene, geschaffte, verlassene oder neu gestartete Level (Nummer, Züge, Sterne, Dauer, genutzte Kräfte), das Tutorial, gezogene Kapseln (Serie, Seltenheit, ob neu), vervollständigte Sammlungen, Sammlerstufe, abgeholte Tagesgeschenke, Bewertungsanfragen sowie angeforderte oder gezeigte Werbung, dazu die automatischen Messungen von Firebase (Sitzungen, Gerätemodell und Betriebssystem, Land, Spielversion, eine Installationskennung) und Absturzberichte. Diese Übermittlung beginnt beim Start des Spiels, noch vor dem Werbe-Einwilligungsformular, und das Spiel bietet keine Einstellung, um sie abzuschalten. Die Werbe-ID des Geräts kann damit verknüpft werden, wenn du auf dem iPhone das Tracking erlaubt hast oder die Werbeeinstellungen deines Android-Geräts es zulassen',
      },
    },
    network: {
      purpose: {
        fr: "charger les publicités (Google AdMob et, par la médiation, Unity Ads et Liftoff Monetize) et leur formulaire de consentement, et envoyer les statistiques d'usage (Firebase Analytics) et les rapports de plantage (Firebase Crashlytics). Le jeu lui-même se joue hors ligne",
        en: 'load ads (Google AdMob and, through mediation, Unity Ads and Liftoff Monetize) and their consent form, and send usage statistics (Firebase Analytics) and crash reports (Firebase Crashlytics). The game itself can be played offline',
        ja: '広告（Google AdMob、およびメディエーション経由のUnity AdsとLiftoff Monetize）とその同意画面を読み込み、利用統計（Firebase Analytics）とクラッシュレポート（Firebase Crashlytics）を送信するため。ゲーム自体はオフラインで遊べます',
        ko: '광고(Google AdMob 및 미디에이션을 통한 Unity Ads와 Liftoff Monetize)와 그 동의 화면을 불러오고, 사용 통계(Firebase Analytics)와 충돌 보고서(Firebase Crashlytics)를 보내기 위해. 게임 자체는 오프라인으로 즐길 수 있습니다',
        es: 'cargar los anuncios (Google AdMob y, mediante la mediación, Unity Ads y Liftoff Monetize) y su formulario de consentimiento, y enviar las estadísticas de uso (Firebase Analytics) y los informes de errores (Firebase Crashlytics). El juego en sí se juega sin conexión',
        de: 'die Werbung (Google AdMob und, über die Mediation, Unity Ads und Liftoff Monetize) und ihr Einwilligungsformular zu laden und Nutzungsstatistiken (Firebase Analytics) sowie Absturzberichte (Firebase Crashlytics) zu senden. Das Spiel selbst lässt sich offline spielen',
      },
    },
    accounts: null,
    forChildren: false,
    updated: '2026-12-09',
    notes: [
      {
        fr: "Capsule Collector est financé par la publicité, sans aucun achat intégré. L'interstitiel ne s'affiche qu'en quittant l'écran de fin de niveau : jamais avant le niveau 6, au plus une fois tous les trois niveaux terminés et avec au moins deux minutes d'écart. La musique est coupée pendant les annonces. Les vidéos récompensées (doubler les pièces d'un niveau réussi, obtenir trois annulations de plus quand elles sont épuisées) ne se lancent que si vous appuyez vous-même sur leur bouton.",
        en: 'Capsule Collector is funded by advertising, with no in-app purchases at all. The interstitial only appears when you leave the level complete screen: never before level 6, at most once every three completed levels and at least two minutes apart. Music is muted during ads. Rewarded videos (doubling the coins of a completed level, getting three more undos once they run out) only start if you tap their button yourself.',
        ja: 'Capsule Collectorは広告で運営されており、アプリ内課金は一切ありません。インタースティシャル広告はレベルクリア画面を閉じるときにだけ表示され、レベル6より前には表示されず、クリアした3レベルに1回まで、間隔は2分以上あけます。広告のあいだ音楽は止まります。リワード動画（クリアしたレベルのコインを2倍にする、もどすを使い切ったときに3回ぶん追加する）は、あなた自身がボタンを押したときだけ始まります。',
        ko: 'Capsule Collector는 광고로 운영되며, 인앱 구매는 전혀 없습니다. 전면 광고는 레벨 완료 화면을 나갈 때만 나타나며, 레벨 6 이전에는 나오지 않고, 끝낸 레벨 세 개에 한 번까지, 최소 2분 간격을 둡니다. 광고 중에는 음악이 꺼집니다. 보상형 영상(완료한 레벨의 코인 두 배, 되돌리기를 다 썼을 때 3회 추가)은 직접 버튼을 눌렀을 때만 시작됩니다.',
        es: 'Capsule Collector se financia con publicidad, sin ninguna compra integrada. El anuncio intersticial solo aparece al salir de la pantalla de nivel superado: nunca antes del nivel 6, como mucho una vez cada tres niveles terminados y con al menos dos minutos de separación. La música se silencia durante los anuncios. Los vídeos con recompensa (doblar las monedas de un nivel superado, conseguir tres deshacer más cuando se agotan) solo se inician si tú mismo pulsas su botón.',
        de: 'Capsule Collector finanziert sich durch Werbung und hat keinerlei In-App-Käufe. Die Vollbildwerbung erscheint nur beim Verlassen des Bildschirms „Level geschafft“: nie vor Level 6, höchstens einmal alle drei beendeten Level und mit mindestens zwei Minuten Abstand. Während der Werbung ist die Musik stumm. Belohnungsvideos (die Münzen eines geschafften Levels verdoppeln, drei zusätzliche Rückgängig-Züge, wenn sie aufgebraucht sind) starten nur, wenn du selbst auf ihre Schaltfläche tippst.',
      },
      {
        fr: "L'écran de consentement publicitaire (UMP) puis, sur iPhone, la demande de suivi (ATT) sont présentés au lancement. Refuser le suivi ne bloque jamais le jeu : les annonces ne sont simplement pas personnalisées. Là où le consentement est requis, le bouton « Choix de confidentialité des pubs » des Réglages du jeu rouvre ce formulaire.",
        en: 'The advertising consent form (UMP) and then, on iPhone, the tracking request (ATT) are shown at launch. Declining tracking never blocks the game: ads are simply not personalised. Where consent is required, the “Ad privacy choices” button in the game’s Settings reopens this form.',
        ja: '起動時に広告の同意画面（UMP）が表示され、続いてiPhoneではトラッキングの許可（ATT）を求められます。トラッキングを拒否してもゲームが遊べなくなることはなく、広告がパーソナライズされないだけです。同意が必要な地域では、ゲームの設定にある「広告のプライバシー設定」ボタンからこの画面を開き直せます。',
        ko: '실행 시 광고 동의 화면(UMP)이 표시되고, 이어서 iPhone에서는 추적 허용 요청(ATT)이 표시됩니다. 추적을 거부해도 게임이 막히지 않으며, 광고가 맞춤화되지 않을 뿐입니다. 동의가 필요한 지역에서는 게임 설정의 «광고 개인정보 설정» 버튼으로 이 화면을 다시 열 수 있습니다.',
        es: 'Al iniciar se muestran la pantalla de consentimiento publicitario (UMP) y después, en iPhone, la solicitud de seguimiento (ATT). Rechazar el seguimiento nunca bloquea el juego: los anuncios simplemente no se personalizan. Donde el consentimiento es obligatorio, el botón «Ad privacy choices» de los Ajustes del juego vuelve a abrir ese formulario.',
        de: 'Beim Start erscheinen das Werbe-Einwilligungsformular (UMP) und danach, auf dem iPhone, die Tracking-Anfrage (ATT). Eine Ablehnung des Trackings blockiert das Spiel nie: Die Werbung wird lediglich nicht personalisiert. Wo eine Einwilligung erforderlich ist, öffnet die Schaltfläche „Ad privacy choices“ in den Einstellungen des Spiels dieses Formular erneut.',
      },
    ],
  },

  // Elastic Hero 1.1.2 (5), en ligne sur l'App Store depuis le 22 octobre 2026 —
  // relu le 29 novembre 2026 dans ~/StudioProjects/AppStore/Elastic_Hero, branche
  // `main` (89e9d71, app Flutter ; `unity/` est la 2.0 non publiée, et sa
  // médiation Unity Ads n'est pas décrite ici). Ajouts depuis septembre :
  // `lib/game/progress/daily.dart` (trois missions par jour, série de jours),
  // `lib/game/feedback/reminders.dart` (`flutter_local_notifications` : rappels
  // locaux, permission demandée une fois), nouveaux événements de
  // `game_analytics.dart` (missions, série, relance, réglages, rangs). Pas de
  // Google Play public : `ad_config.dart` n'a pas d'unité Android de
  // production, d'où `platforms` sans Android. Relecture précédente dans
  // /Volumes/Appcraft/MAQUETTES/Elastic_Hero le
  // 25 septembre 2026 : `lib/game/ads/*` (AdMob 9.x, interstitiel et vidéo
  // récompensée ; UMP puis ATT, `showPrivacyOptionsForm` derrière le bouton
  // « Confidentialité » des Réglages quand UMP l'exige ; unités de test hors
  // release ; aucun `maxAdContentRating` ni `tagForChildDirectedTreatment`),
  // `lib/game/analytics/game_analytics.dart` (Firebase Analytics, actif dès le
  // lancement, consentements publicitaires à `false` ; variante iOS sans IDFA,
  // collecte de l'AAID coupée dans l'AndroidManifest), `lib/game/online/*` et
  // `backend/ugs/*.js` (Unity Gaming Services : joueur anonyme, pseudo filtré
  // côté serveur, score + hauteur + durée pour valider), `shared_preferences`
  // pour tout le reste, `in_app_review` pour la demande de note. Aucun achat
  // intégré. iPhone, iPad et Android.
  // 10 décembre 2026 : médiation AdMob → Liftoff Monetize (SDK VungleAds) ajoutée
  // à l'app, pour la mise à jour à venir. Décrite dans `ads.notes`, comme pour
  // Capsule Collector ou Ding, et non dans `mediation` : le relais du
  // consentement n'a pas été vérifié dans le code.
  // 10 décembre 2026 : la 2.0.0 (réécriture Unity, `unity/` de la branche `main`)
  // est en ligne. Relue dans le code : AdMob (`com.google.ads.mobile`) avec
  // l'adaptateur de médiation Unity Ads (`com.google.ads.mobile.mediation.unity`),
  // UMP puis ATT, interstitiel + vidéo récompensée (`AdService.cs`, mêmes règles
  // d'espacement dans `AdConfig.cs`), Firebase Analytics seul (`GameAnalytics.cs`,
  // consentements publicitaires refusés, pas d'IDFA ni d'AAID), Unity Gaming
  // Services en REST (`UgsClient.cs`, `LeaderboardConfig.cs`), rappels locaux
  // (`com.unity.mobile.notifications`), aucun achat intégré ni Crashlytics.
  // Seul manque corrigé : Unity Ads, ajouté à la note Liftoff (formulation de la
  // PR n° 37) et à la phrase « réseau ».
  elastichero: {
    platforms: ['iOS', 'iPadOS'],
    localData: [
      {
        fr: 'meilleur score et meilleure hauteur',
        en: 'best score and best height',
        ja: 'ベストスコアと最高到達点',
        ko: '최고 점수와 최고 높이',
        es: 'mejor puntuación y mayor altura',
        de: 'Bestpunktzahl und größte Höhe',
      },
      {
        fr: 'bonbons, objets achetés et objets équipés dans la boutique',
        en: 'candies, items bought and items equipped in the shop',
        ja: 'キャンディ、ショップで買ったアイテムと装備中のアイテム',
        ko: '사탕, 상점에서 산 아이템과 장착한 아이템',
        es: 'caramelos, objetos comprados y objetos equipados en la tienda',
        de: 'Bonbons, gekaufte und ausgerüstete Shop-Artikel',
      },
      {
        fr: 'progression des défis',
        en: 'challenge progress',
        ja: 'チャレンジの進行状況',
        ko: '도전 진행 상황',
        es: 'progreso de los retos',
        de: 'Fortschritt der Herausforderungen',
      },
      {
        fr: 'missions du jour, leur progression et série de jours joués',
        en: 'daily missions, their progress and streak of days played',
        ja: 'デイリーミッションとその進行状況、連続プレイ日数',
        ko: '일일 미션과 진행 상황, 연속 플레이 일수',
        es: 'misiones del día, su progreso y racha de días jugados',
        de: 'Tagesmissionen, ihr Fortschritt und die Serie gespielter Tage',
      },
      {
        fr: 'réglage des rappels (activés ou non, autorisation déjà demandée)',
        en: 'reminder setting (on or off, permission already requested)',
        ja: 'リマインダーの設定（オンかオフか、許可を求めたかどうか）',
        ko: '알림 설정(켜짐 여부, 권한 요청 여부)',
        es: 'ajuste de los recordatorios (activados o no, permiso ya solicitado)',
        de: 'Einstellung der Erinnerungen (an oder aus, Berechtigung bereits angefragt)',
      },
      {
        fr: 'réglages (musique, sons, vibrations)',
        en: 'settings (music, sounds, vibrations)',
        ja: '設定（音楽、効果音、振動）',
        ko: '설정(음악, 효과음, 진동)',
        es: 'ajustes (música, sonidos, vibraciones)',
        de: 'Einstellungen (Musik, Töne, Vibrationen)',
      },
      {
        fr: 'compteurs qui espacent les publicités et la demande de note (parties jouées, temps de jeu, date du dernier affichage)',
        en: 'counters that space out ads and the rating request (runs played, play time, date last shown)',
        ja: '広告と評価依頼の間隔を空けるためのカウンター（プレイ回数、プレイ時間、最後に表示した日時）',
        ko: '광고와 평가 요청의 간격을 두기 위한 카운터(플레이 횟수, 플레이 시간, 마지막 표시 시각)',
        es: 'contadores que espacian los anuncios y la solicitud de valoración (partidas jugadas, tiempo de juego, fecha de la última vez)',
        de: 'Zähler, die Werbung und Bewertungsanfrage zeitlich verteilen (gespielte Runden, Spielzeit, Zeitpunkt der letzten Anzeige)',
      },
    ],
    ads: {
      network: 'Google AdMob',
      formats: ['interstitial', 'rewarded'],
      ump: true,
      att: true,
      familyContent: false,
      notes: [
        {
          fr: "Le jeu intègre aussi, par la médiation AdMob, les SDK Unity Ads (Unity Technologies) et Liftoff Monetize (Vungle). Pour les enchères et les annonces qu'ils diffusent, ils peuvent traiter l'adresse IP, des informations sur l'appareil, des identifiants publicitaires ou liés à l'application et les interactions avec les annonces. Leurs politiques, où vous pouvez aussi exercer vos droits : https://unity.com/legal/game-player-and-app-user-privacy-policy et https://liftoff.ai/privacy-policy/",
          en: 'Through AdMob mediation, the game also includes the Unity Ads (Unity Technologies) and Liftoff Monetize (Vungle) SDKs. For auctions and the ads they serve, they may process IP address, device information, advertising or app-related identifiers and interactions with ads. Their policies, under which you can also exercise your rights: https://unity.com/legal/game-player-and-app-user-privacy-policy and https://liftoff.ai/privacy-policy/',
          ja: "AdMobメディエーションを通じて、Unity Ads（Unity Technologies）とLiftoff Monetize（Vungle）のSDKも組み込まれています。これらはオークションと配信する広告のために、IPアドレス、端末に関する情報、広告識別子やアプリに関連する識別子、広告とのやり取りを処理することがあります。各社のポリシー（権利の行使もこちらから可能です）：https://unity.com/legal/game-player-and-app-user-privacy-policy および https://liftoff.ai/privacy-policy/",
          ko: "AdMob 미디에이션을 통해 Unity Ads(Unity Technologies)와 Liftoff Monetize(Vungle) SDK도 포함되어 있습니다. 이들은 입찰과 게재하는 광고를 위해 IP 주소, 기기 정보, 광고 식별자나 앱 관련 식별자, 광고와의 상호작용을 처리할 수 있습니다. 각 사의 정책(권리 행사도 가능): https://unity.com/legal/game-player-and-app-user-privacy-policy 및 https://liftoff.ai/privacy-policy/",
          es: "Mediante la mediación de AdMob, el juego también integra los SDK de Unity Ads (Unity Technologies) y Liftoff Monetize (Vungle). Para las subastas y los anuncios que sirven, pueden tratar la dirección IP, información sobre el dispositivo, identificadores publicitarios o vinculados a la aplicación y las interacciones con los anuncios. Sus políticas, donde también puedes ejercer tus derechos: https://unity.com/legal/game-player-and-app-user-privacy-policy y https://liftoff.ai/privacy-policy/",
          de: "Über die AdMob-Mediation enthält das Spiel außerdem die SDKs von Unity Ads (Unity Technologies) und Liftoff Monetize (Vungle). Für Auktionen und die von ihnen ausgelieferte Werbung können sie die IP-Adresse, Geräteinformationen, Werbe- oder App-bezogene Kennungen und Interaktionen mit Anzeigen verarbeiten. Ihre Datenschutzerklärungen, in denen du auch deine Rechte ausüben kannst: https://unity.com/legal/game-player-and-app-user-privacy-policy und https://liftoff.ai/privacy-policy/",
        },
      ],
    },
    purchases: [],
    analytics: {
      vendors: ['Firebase Analytics'],
      optOut: false,
      // Identifiant d'instance de l'app : pseudonyme, pas anonyme.
      anonymous: false,
      purpose: {
        fr: "comprendre comment le jeu est joué et l'améliorer : écrans consultés (accueil, partie, pause, fin de partie, boutique, classement, réglages), événements de jeu (début et fin de partie avec score, hauteur, durée et cause de la chute, défis réussis, bonus, bonbons gagnés et dépensés, objets achetés avec des bonbons, publicités affichées, consultation du classement, missions du jour réussies, série de jours joués, relance de partie, réglages modifiés, réponse à la demande d'autorisation des rappels, rang obtenu au classement), ainsi que les données automatiques de Firebase : identifiant d'instance de l'application, modèle et système de l'appareil, version de l'app, pays, langue et sessions. Aucun identifiant publicitaire (IDFA sur iOS, identifiant publicitaire Android) n'est collecté par cet outil, ces données ne servent pas à personnaliser la publicité ni à vous suivre d'une application à l'autre, et leur durée de conservation est celle définie par défaut par Firebase",
        en: 'understand how the game is played and improve it: screens viewed (home, game, pause, game over, shop, leaderboard, settings), game events (run start and end with score, height, duration and cause of the fall, challenges completed, power-ups, candies earned and spent, items bought with candies, ads shown, leaderboard views, daily missions completed, streak of days played, revives, settings changed, answer to the reminders permission request, rank reached in the leaderboard), plus Firebase’s automatic data: app instance identifier, device model and operating system, app version, country, language and sessions. No advertising identifier (IDFA on iOS, Android advertising ID) is collected by this tool, the data is not used to personalise ads or to track you across apps, and it is kept for Firebase’s default retention period',
        ja: 'ゲームの遊ばれ方を理解して改善するため：表示された画面（ホーム、プレイ、ポーズ、ゲームオーバー、ショップ、ランキング、設定）、ゲーム内のイベント（スコア・高さ・時間・落下の原因を含むプレイの開始と終了、達成したチャレンジ、パワーアップ、獲得・使用したキャンディ、キャンディで買ったアイテム、表示された広告、ランキングの閲覧、達成したデイリーミッション、連続プレイ日数、コンティニュー、変更した設定、リマインダー通知の許可への回答、ランキングの順位）、そしてFirebaseが自動で集めるデータ（アプリのインスタンスID、端末の機種とOS、アプリのバージョン、国、言語、セッション）です。このツールは広告ID（iOSのIDFA、Androidの広告ID）を収集せず、データは広告のパーソナライズやアプリをまたいだ追跡には使われません。保存期間はFirebaseの既定の設定に従います',
        ko: '게임이 어떻게 플레이되는지 이해하고 개선하기 위해: 본 화면(홈, 게임, 일시정지, 게임 오버, 상점, 순위표, 설정), 게임 이벤트(점수·높이·시간·추락 원인이 포함된 판의 시작과 끝, 완료한 도전, 파워업, 얻고 쓴 사탕, 사탕으로 산 아이템, 표시된 광고, 순위표 조회, 완료한 일일 미션, 연속 플레이 일수, 이어하기, 변경한 설정, 알림 권한 요청에 대한 응답, 순위표 순위), 그리고 Firebase가 자동으로 수집하는 데이터(앱 인스턴스 식별자, 기기 모델과 운영체제, 앱 버전, 국가, 언어, 세션)입니다. 이 도구는 광고 식별자(iOS의 IDFA, Android 광고 ID)를 수집하지 않으며, 데이터는 광고 맞춤화나 앱 간 추적에 사용되지 않고, Firebase의 기본 보존 기간 동안 보관됩니다',
        es: 'entender cómo se juega y mejorar el juego: pantallas vistas (inicio, partida, pausa, fin de partida, tienda, clasificación, ajustes), eventos de juego (inicio y fin de partida con puntuación, altura, duración y causa de la caída, retos superados, potenciadores, caramelos ganados y gastados, objetos comprados con caramelos, anuncios mostrados, consultas de la clasificación, misiones diarias superadas, racha de días jugados, continuaciones, ajustes cambiados, respuesta a la solicitud de permiso de recordatorios, puesto alcanzado en la clasificación), además de los datos automáticos de Firebase: identificador de instancia de la app, modelo y sistema del dispositivo, versión de la app, país, idioma y sesiones. Esta herramienta no recoge ningún identificador publicitario (IDFA en iOS, ID de publicidad de Android), los datos no se usan para personalizar la publicidad ni para seguirte de una app a otra, y se conservan durante el plazo predeterminado de Firebase',
        de: 'zu verstehen, wie das Spiel gespielt wird, und es zu verbessern: aufgerufene Bildschirme (Start, Spiel, Pause, Rundenende, Shop, Bestenliste, Einstellungen), Spielereignisse (Beginn und Ende einer Runde mit Punktzahl, Höhe, Dauer und Absturzursache, geschaffte Herausforderungen, Power-ups, verdiente und ausgegebene Bonbons, mit Bonbons gekaufte Artikel, angezeigte Werbung, Aufrufe der Bestenliste, geschaffte Tagesmissionen, Serie gespielter Tage, Fortsetzungen, geänderte Einstellungen, Antwort auf die Anfrage zur Erinnerungsberechtigung, erreichter Rang in der Bestenliste) sowie die automatischen Daten von Firebase: App-Instanz-ID, Gerätemodell und Betriebssystem, App-Version, Land, Sprache und Sitzungen. Dieses Tool erfasst keine Werbe-ID (IDFA unter iOS, Android-Werbe-ID), die Daten dienen weder der Personalisierung von Werbung noch der app-übergreifenden Verfolgung und werden für die Standard-Aufbewahrungsdauer von Firebase gespeichert',
      },
    },
    network: {
      purpose: {
        fr: "le chargement des publicités (Google et, par la médiation, Unity Ads et Liftoff Monetize) et de leur écran de consentement, l'envoi des statistiques d'usage à Firebase (Google) et les classements en ligne (Unity Gaming Services). Aucun autre serveur n'est contacté. Les parties se jouent hors ligne : sans connexion, seul le classement est indisponible, et le meilleur score non envoyé est gardé pour plus tard",
        en: 'loading ads (Google and, through mediation, Unity Ads and Liftoff Monetize) and their consent form, sending usage statistics to Firebase (Google) and the online leaderboards (Unity Gaming Services). No other server is contacted. Runs can be played offline: without a connection only the leaderboard is unavailable, and the best unsent score is kept for later',
        ja: '広告（Google、およびメディエーション経由のUnity AdsとLiftoff Monetize）とその同意画面の読み込み、Firebase（Google）への利用統計の送信、オンラインランキング（Unity Gaming Services）。それ以外のサーバーには接続しません。プレイはオフラインでもでき、接続がないときはランキングだけが使えず、送信できなかったベストスコアは後で送るために保存されます',
        ko: '광고(Google 및 미디에이션을 통한 Unity Ads와 Liftoff Monetize)와 동의 화면 불러오기, Firebase(Google)로 사용 통계 전송, 온라인 순위표(Unity Gaming Services). 그 밖의 서버에는 접속하지 않습니다. 게임은 오프라인으로도 할 수 있으며, 연결이 없으면 순위표만 이용할 수 없고 보내지 못한 최고 점수는 나중을 위해 보관됩니다',
        es: 'cargar los anuncios (Google y, mediante la mediación, Unity Ads y Liftoff Monetize) y su pantalla de consentimiento, enviar las estadísticas de uso a Firebase (Google) y las clasificaciones en línea (Unity Gaming Services). No se contacta con ningún otro servidor. Las partidas se juegan sin conexión: sin red solo deja de estar disponible la clasificación, y la mejor puntuación no enviada se guarda para más tarde',
        de: 'das Laden der Werbung (Google und, über die Mediation, Unity Ads und Liftoff Monetize) und ihres Einwilligungsformulars, das Senden von Nutzungsstatistiken an Firebase (Google) und die Online-Bestenlisten (Unity Gaming Services). Kein anderer Server wird kontaktiert. Gespielt wird offline: Ohne Verbindung ist nur die Bestenliste nicht verfügbar, und die beste noch nicht gesendete Punktzahl wird für später aufbewahrt',
      },
    },
    accounts: {
      service: 'Unity Gaming Services',
      what: 'les classements mondiaux',
      bodyTitle: 'service',
      body: [
        {
          fr: "Elastic Hero ne vous demande jamais de créer un compte. Pour les classements mondiaux (SEMAINE et TOUJOURS), le jeu ouvre au premier lancement une session anonyme auprès de Unity Gaming Services, un service de Unity Technologies : un identifiant de joueur aléatoire, qui ne contient ni nom, ni adresse e-mail, ni numéro de téléphone. L'appareil garde le jeton de cette session pour vous reconnaître d'une partie à l'autre.",
          en: 'Elastic Hero never asks you to create an account. For the global leaderboards (WEEK and ALL TIME), the game opens an anonymous session with Unity Gaming Services, a Unity Technologies service, at first launch: a random player identifier containing no name, email address or phone number. The device keeps this session’s token so you are recognised from one run to the next.',
          ja: 'Elastic Heroがアカウントの作成を求めることはありません。世界ランキング（週間と総合）のために、ゲームは初回起動時にUnity Technologiesのサービス、Unity Gaming Servicesで匿名のセッションを開きます。ランダムなプレイヤーIDで、名前、メールアドレス、電話番号は含まれません。端末はこのセッションのトークンを保存し、プレイをまたいであなたを識別します。',
          ko: 'Elastic Hero는 계정 생성을 요구하지 않습니다. 세계 순위표(주간과 전체)를 위해 게임은 첫 실행 때 Unity Technologies의 서비스인 Unity Gaming Services에 익명 세션을 엽니다. 이름, 이메일 주소, 전화번호가 들어 있지 않은 무작위 플레이어 식별자입니다. 기기는 판이 바뀌어도 당신을 알아볼 수 있도록 이 세션의 토큰을 보관합니다.',
          es: 'Elastic Hero nunca te pide crear una cuenta. Para las clasificaciones mundiales (SEMANA y SIEMPRE), el juego abre en el primer inicio una sesión anónima en Unity Gaming Services, un servicio de Unity Technologies: un identificador de jugador aleatorio que no contiene nombre, dirección de correo ni número de teléfono. El dispositivo guarda el token de esa sesión para reconocerte de una partida a otra.',
          de: 'Elastic Hero verlangt nie, dass du ein Konto anlegst. Für die weltweiten Bestenlisten (WOCHE und ALLZEIT) eröffnet das Spiel beim ersten Start eine anonyme Sitzung bei Unity Gaming Services, einem Dienst von Unity Technologies: eine zufällige Spieler-ID ohne Namen, E-Mail-Adresse oder Telefonnummer. Das Gerät speichert das Token dieser Sitzung, damit du von Runde zu Runde wiedererkannt wirst.',
        },
        {
          fr: "Sont transmis à Unity : cet identifiant ; votre pseudo public, engendré automatiquement, modifiable (3 à 16 caractères) et filtré sur le serveur ; et, à la fin de chaque partie, le score, la hauteur atteinte et la durée de la partie, qui servent à vérifier que le score est plausible. Le pseudo et les meilleurs scores sont visibles des autres joueurs dans les classements.",
          en: 'Sent to Unity: this identifier; your public nickname, generated automatically, editable (3 to 16 characters) and filtered on the server; and, at the end of each run, the score, the height reached and the run’s duration, used to check that the score is plausible. Your nickname and best scores are visible to other players in the leaderboards.',
          ja: 'Unityに送られるのは、このID、自動で作られ変更もできる（3〜16文字）公開ニックネーム（サーバーで確認されます）、そして各プレイの終わりに、スコアが妥当か確かめるためのスコア、到達した高さ、プレイ時間です。ニックネームとベストスコアはランキングでほかのプレイヤーに表示されます。',
          ko: 'Unity로 전송되는 것은 이 식별자, 자동으로 만들어지고 수정할 수 있는(3~16자) 공개 닉네임(서버에서 검사), 그리고 각 판이 끝날 때 점수가 타당한지 확인하는 데 쓰이는 점수, 도달한 높이, 플레이 시간입니다. 닉네임과 최고 점수는 순위표에서 다른 플레이어에게 보입니다.',
          es: 'Se envían a Unity: este identificador; tu apodo público, generado automáticamente, modificable (de 3 a 16 caracteres) y filtrado en el servidor; y, al final de cada partida, la puntuación, la altura alcanzada y la duración de la partida, que sirven para comprobar que la puntuación es verosímil. El apodo y las mejores puntuaciones son visibles para los demás jugadores en las clasificaciones.',
          de: 'An Unity übermittelt werden: diese ID; dein öffentlicher Spielername, automatisch erzeugt, änderbar (3 bis 16 Zeichen) und auf dem Server gefiltert; und am Ende jeder Runde Punktzahl, erreichte Höhe und Dauer der Runde, mit denen geprüft wird, ob die Punktzahl plausibel ist. Spielername und Bestpunktzahlen sind in den Bestenlisten für andere Spieler sichtbar.',
        },
        {
          fr: 'Ces données sont traitées par Unity Technologies pour le compte du studio (politique de Unity : https://unity.com/legal/privacy-policy). Pour faire effacer votre entrée des classements, écrivez-nous en indiquant votre pseudo.',
          en: 'This data is processed by Unity Technologies on the studio’s behalf (Unity’s policy: https://unity.com/legal/privacy-policy). To have your leaderboard entry deleted, write to us with your nickname.',
          ja: 'これらのデータはスタジオに代わってUnity Technologiesが処理します（Unityのポリシー：https://unity.com/legal/privacy-policy）。ランキングの記録の削除を希望する場合は、ニックネームを添えてご連絡ください。',
          ko: '이 데이터는 스튜디오를 대신해 Unity Technologies가 처리합니다(Unity 정책: https://unity.com/legal/privacy-policy). 순위표 기록 삭제를 원하시면 닉네임을 적어 연락해 주세요.',
          es: 'Estos datos los trata Unity Technologies por cuenta del estudio (política de Unity: https://unity.com/legal/privacy-policy). Para que borremos tu entrada de las clasificaciones, escríbenos indicando tu apodo.',
          de: 'Diese Daten verarbeitet Unity Technologies im Auftrag des Studios (Datenschutzrichtlinie von Unity: https://unity.com/legal/privacy-policy). Wenn dein Eintrag aus den Bestenlisten gelöscht werden soll, schreib uns mit deinem Spielernamen.',
        },
      ],
    },
    forChildren: false,
    updated: '2026-12-10',
    notes: [
      {
        fr: "Pour le classement en ligne, l'appareil garde aussi le jeton de session, l'identifiant de joueur anonyme et, faute de connexion, le meilleur score pas encore envoyé : ceux-là sont destinés à Unity Gaming Services, comme décrit à la rubrique « Comptes et services de jeu ».",
        en: 'For the online leaderboard, the device also keeps the session token, the anonymous player identifier and, when offline, the best score not yet sent: these are meant for Unity Gaming Services, as described under “Accounts and game services”.',
        ja: 'オンラインランキングのために、端末はセッショントークン、匿名のプレイヤーID、そして接続がないときはまだ送っていないベストスコアも保存します。これらは「アカウントとゲームサービス」の項で説明するとおり、Unity Gaming Servicesに送るためのものです。',
        ko: '온라인 순위표를 위해 기기는 세션 토큰, 익명 플레이어 식별자, 그리고 연결이 없을 때는 아직 보내지 못한 최고 점수도 보관합니다. 이것들은 «계정과 게임 서비스» 항목에서 설명하듯 Unity Gaming Services로 보내기 위한 것입니다.',
        es: 'Para la clasificación en línea, el dispositivo guarda también el token de sesión, el identificador de jugador anónimo y, sin conexión, la mejor puntuación aún no enviada: esos datos van destinados a Unity Gaming Services, como se describe en el apartado «Cuentas y servicios de juego».',
        de: 'Für die Online-Bestenliste speichert das Gerät außerdem das Sitzungstoken, die anonyme Spieler-ID und, ohne Verbindung, die beste noch nicht gesendete Punktzahl: Diese sind für Unity Gaming Services bestimmt, wie im Abschnitt „Konten und Spieldienste“ beschrieben.',
      },
      {
        fr: "Elastic Hero est gratuit grâce à la publicité, sans aucun achat intégré. L'interstitiel ne s'affiche qu'entre deux parties, après un écran de fin de partie : jamais avant la quatrième partie ni avant trois minutes de jeu, au plus une fois toutes les trois parties et toutes les deux minutes, jamais après une partie de moins de 15 secondes ni après un nouveau record. Les vidéos récompensées (« Continuer » une fois par partie, doubler les bonbons gagnés) ne se lancent que si vous appuyez vous-même sur leur bouton.",
        en: 'Elastic Hero is free thanks to advertising, with no in-app purchases at all. The interstitial only appears between runs, after a game over screen: never before the fourth run or before three minutes of play, at most once every three runs and every two minutes, never after a run shorter than 15 seconds or after a new record. Rewarded videos (“Continue” once per run, doubling the candies earned) only start if you tap their button yourself.',
        ja: 'Elastic Heroは広告によって無料で、アプリ内課金は一切ありません。インタースティシャル広告はゲームオーバー画面のあと、プレイとプレイのあいだにだけ表示されます。4回目のプレイより前や3分のプレイより前には表示されず、3プレイに1回・2分に1回まで、15秒未満のプレイや新記録のあとには表示されません。リワード動画（1プレイに1回の「コンティニュー」、獲得したキャンディを2倍）は、あなた自身がボタンを押したときだけ始まります。',
        ko: 'Elastic Hero는 광고 덕분에 무료이며, 인앱 구매는 전혀 없습니다. 전면 광고는 게임 오버 화면 뒤, 판과 판 사이에만 나타납니다. 네 번째 판 이전이나 플레이 3분 이전에는 나오지 않고, 세 판에 한 번·2분에 한 번까지이며, 15초 미만의 판이나 새 기록 뒤에는 나오지 않습니다. 보상형 영상(한 판에 한 번 «이어하기», 얻은 사탕 두 배)은 직접 버튼을 눌렀을 때만 시작됩니다.',
        es: 'Elastic Hero es gratuito gracias a la publicidad, sin ninguna compra integrada. El anuncio intersticial solo aparece entre dos partidas, tras la pantalla de fin de partida: nunca antes de la cuarta partida ni antes de tres minutos de juego, como mucho una vez cada tres partidas y cada dos minutos, nunca tras una partida de menos de 15 segundos ni tras un nuevo récord. Los vídeos con recompensa («Continuar» una vez por partida, doblar los caramelos ganados) solo se inician si tú mismo pulsas su botón.',
        de: 'Elastic Hero ist dank Werbung kostenlos und hat keinerlei In-App-Käufe. Die Vollbildwerbung erscheint nur zwischen zwei Runden, nach dem Rundenende-Bildschirm: nie vor der vierten Runde oder vor drei Minuten Spielzeit, höchstens einmal alle drei Runden und alle zwei Minuten, nie nach einer Runde unter 15 Sekunden oder nach einem neuen Rekord. Belohnungsvideos („Weiter“ einmal pro Runde, gesammelte Bonbons verdoppeln) starten nur, wenn du selbst auf ihre Schaltfläche tippst.',
      },
      {
        fr: "L'écran de consentement publicitaire (UMP) puis, sur iPhone et iPad, la demande de suivi (ATT) sont présentés au lancement. Refuser le suivi ne bloque jamais le jeu : les annonces ne sont simplement pas personnalisées. Là où le consentement est requis, le bouton « Confidentialité » des Réglages du jeu rouvre ce formulaire.",
        en: 'The advertising consent form (UMP) and then, on iPhone and iPad, the tracking request (ATT) are shown at launch. Declining tracking never blocks the game: ads are simply not personalised. Where consent is required, the “Privacy” button in the game’s Settings reopens this form.',
        ja: '起動時に広告の同意画面（UMP）が表示され、続いてiPhoneとiPadではトラッキングの許可（ATT）を求められます。トラッキングを拒否してもゲームが遊べなくなることはなく、広告がパーソナライズされないだけです。同意が必要な地域では、ゲームの設定にある「プライバシー」ボタンからこの画面を開き直せます。',
        ko: '실행 시 광고 동의 화면(UMP)이 표시되고, 이어서 iPhone과 iPad에서는 추적 허용 요청(ATT)이 표시됩니다. 추적을 거부해도 게임이 막히지 않으며, 광고가 맞춤화되지 않을 뿐입니다. 동의가 필요한 지역에서는 게임 설정의 «개인정보» 버튼으로 이 화면을 다시 열 수 있습니다.',
        es: 'Al iniciar se muestran la pantalla de consentimiento publicitario (UMP) y después, en iPhone y iPad, la solicitud de seguimiento (ATT). Rechazar el seguimiento nunca bloquea el juego: los anuncios simplemente no se personalizan. Donde el consentimiento es obligatorio, el botón «Privacidad» de los Ajustes del juego vuelve a abrir ese formulario.',
        de: 'Beim Start erscheinen das Werbe-Einwilligungsformular (UMP) und danach, auf iPhone und iPad, die Tracking-Anfrage (ATT). Eine Ablehnung des Trackings blockiert das Spiel nie: Die Werbung wird lediglich nicht personalisiert. Wo eine Einwilligung erforderlich ist, öffnet die Schaltfläche „Datenschutz“ in den Einstellungen des Spiels dieses Formular erneut.',
      },
      {
        fr: "Si vous les acceptez, le jeu programme sur l'appareil deux rappels locaux : le lendemain de votre dernière partie (nouvelles missions, série à garder) et quelques heures avant la remise à zéro du classement de la semaine. Ils sont calculés et affichés par l'appareil, sans aucun serveur de notifications ; l'autorisation n'est demandée qu'une fois, et se retire dans les réglages du système.",
        en: 'If you accept them, the game schedules two local reminders on the device: the day after your last run (new missions, streak to keep) and a few hours before the weekly leaderboard resets. They are computed and shown by the device, with no notification server; permission is only requested once, and can be withdrawn in the system settings.',
        ja: '許可した場合、ゲームは端末上で2つのローカル通知を予約します。最後のプレイの翌日（新しいミッション、連続記録の維持）と、週間ランキングがリセットされる数時間前です。通知は端末が計算して表示し、通知サーバーは使いません。許可を求めるのは一度だけで、システムの設定から取り消せます。',
        ko: '허용하면 게임은 기기에서 두 가지 로컬 알림을 예약합니다. 마지막 판의 다음 날(새 미션, 연속 기록 유지)과 주간 순위표가 초기화되기 몇 시간 전입니다. 알림은 기기가 계산해 표시하며 알림 서버는 쓰지 않습니다. 권한은 한 번만 요청하며 시스템 설정에서 철회할 수 있습니다.',
        es: 'Si los aceptas, el juego programa en el dispositivo dos recordatorios locales: el día después de tu última partida (nuevas misiones, racha que mantener) y unas horas antes de que se reinicie la clasificación semanal. Los calcula y muestra el dispositivo, sin ningún servidor de notificaciones; el permiso solo se pide una vez y se retira en los ajustes del sistema.',
        de: 'Wenn du zustimmst, plant das Spiel auf dem Gerät zwei lokale Erinnerungen: am Tag nach deiner letzten Runde (neue Missionen, Serie halten) und einige Stunden bevor die Wochenbestenliste zurückgesetzt wird. Sie werden vom Gerät berechnet und angezeigt, ohne Benachrichtigungsserver; die Berechtigung wird nur einmal angefragt und lässt sich in den Systemeinstellungen widerrufen.',
      },
      {
        fr: "La demande de note passe par la fenêtre native d'Apple ou de Google, rarement et seulement après un record ou un défi réussi : le jeu n'envoie lui-même aucune donnée à cette occasion.",
        en: 'The rating request uses Apple’s or Google’s native prompt, rarely and only after a record or a completed challenge: the game itself sends no data on that occasion.',
        ja: '評価の依頼にはAppleまたはGoogleの標準の画面を使い、記録更新やチャレンジ達成のあとにまれに表示するだけです。その際、ゲーム自体がデータを送ることはありません。',
        ko: '평가 요청은 Apple 또는 Google의 기본 창을 사용하며, 기록 경신이나 도전 완료 뒤에만 가끔 표시됩니다. 이때 게임 자체는 어떤 데이터도 보내지 않습니다.',
        es: 'La solicitud de valoración usa la ventana nativa de Apple o de Google, pocas veces y solo tras un récord o un reto superado: el juego no envía ningún dato en ese momento.',
        de: 'Die Bewertungsanfrage nutzt das native Fenster von Apple oder Google, selten und nur nach einem Rekord oder einer geschafften Herausforderung: Das Spiel selbst sendet dabei keine Daten.',
      },
    ],
  },

  // Ding! — lu dans ~/StudioProjects/ascenceur le 11 septembre 2026 :
  // `lib/ads/ad_service.dart` (AdMob, UMP, ATT via app_tracking_transparency,
  // `showPrivacyOptionsForm` depuis les Réglages : la clause de retrait est
  // exacte), `lib/ads/ad_policy.dart` et `lib/main.dart` (fréquences, seuls
  // bilans de carrière réussis), `lib/analytics/*` (Firebase Analytics soumis
  // au consentement IAB dans l'EEE, jamais à des fins publicitaires ;
  // Crashlytics), `lib/progress/*` et `lib/ui/settings_store.dart` (données
  // locales). Aucun achat intégré, aucun compte.
  // Relu le 2 novembre 2026 pour la sortie Android (~/StudioProjects/Multistore/Ding,
  // package com.appcraft31.ding) : mêmes SDK (AdMob, UMP, Firebase Analytics,
  // Crashlytics) ; `_requestTracking` sort tout de suite hors iOS, donc pas
  // d'ATT sur Android ; le manifeste fusionné déclare
  // `com.google.android.gms.permission.AD_ID` (apporté par play-services-ads).
  // Relu le 29 novembre 2026 pour la 2.0.0 Unity (~/StudioProjects/Multistore/ding_Unity,
  // tag `v2.0.0`, build 2026112707) : en production à 100 % sur Google Play
  // depuis le 27 novembre (sous le nom « Elevator Boss »), soumise à Apple ;
  // l'App Store sert encore la 1.0.0 Flutter (Archives/Ding/flutter). Mêmes SDK
  // (`Packages/manifest.json` : AdMob 11.6.0 sans médiation, Firebase Analytics
  // et Crashlytics 14.1.0), même ordre UMP puis ATT et même bouton des Réglages
  // (`GoogleAdService.cs`, `ShowPrivacyOptionsForm`), même consentement
  // analytique TCF 1 et 8 (`AnalyticsConsent.cs`, `FirebaseServices.cs` :
  // signaux publicitaires toujours refusés à Firebase ; Crashlytics actif dès le
  // lancement). Nouveau en 2.0 (cb28a58) : vidéos récompensées « Doubler mes
  // gains », « Seconde chance », tampon bonus du défi du jour et essai d'un
  // équipement, et l'événement `ad_reward` (emplacement). La 2.0 n'envoie plus
  // de `screen_view` explicite (`AnalyticsService.cs`).
  // Relu le 7 décembre 2026 pour la 2.1.0 (branche release/2.1, build 2026120702) :
  // ajout de Unity Analytics 6.3 (`com.unity.services.analytics`, `CompositeAnalytics`
  // envoie les mêmes 20 événements à Firebase et Unity, docs/ANALYTICS.md), soumis
  // au même consentement TCF 1 et 8 ; un retrait appelle `StopDataCollection` puis
  // `RequestDataDeletion`. Identifiant d'installation aléatoire, pas d'IDFA/AD_ID.
  // 9 décembre 2026 : médiation AdMob → Liftoff Monetize (SDK VungleAds) ajoutée
  // puis, le même jour, Unity Ads (Unity Technologies), décrit dans la même note.
  // à l'app. Décrite dans `ads.notes`, comme pour Binero ou Zellige, et non dans
  // `mediation` : le relais du consentement n'a pas été vérifié dans le code.
  ding: {
    platforms: ['iOS', 'Android'],
    localData: [
      {
        fr: 'progression de la carrière (missions réussies, étoiles, distinctions, crédits)',
        en: 'career progress (missions completed, stars, badges, credits)',
        es: 'progreso de la carrera (misiones superadas, estrellas, insignias, créditos)',
        de: 'Karrierefortschritt (geschaffte Missionen, Sterne, Auszeichnungen, Credits)',
      },
      {
        fr: 'équipements, prototypes, tampons et finitions de la cabine',
        en: 'gear, prototypes, stamps and car finishes',
        es: 'equipos, prototipos, sellos y acabados de la cabina',
        de: 'Ausrüstung, Prototypen, Stempel und Kabinen-Lackierungen',
      },
      {
        fr: 'mission en cours, pour la reprendre après une interruption',
        en: 'the mission in progress, so it can be resumed after an interruption',
        es: 'la misión en curso, para retomarla tras una interrupción',
        de: 'die laufende Mission, um sie nach einer Unterbrechung fortzusetzen',
      },
      {
        fr: 'médailles du défi du jour et record de l’entraînement libre',
        en: 'daily challenge medals and free practice best score',
        es: 'medallas del reto diario y récord del entrenamiento libre',
        de: 'Medaillen der täglichen Herausforderung und Rekord im freien Training',
      },
      {
        fr: 'réglages (son, musique, vibrations, aides, animations, taille du texte)',
        en: 'settings (sound, music, vibration, assists, animations, text size)',
        es: 'ajustes (sonido, música, vibración, ayudas, animaciones, tamaño del texto)',
        de: 'Einstellungen (Ton, Musik, Vibration, Hilfen, Animationen, Textgröße)',
      },
    ],
    ads: {
      network: 'Google AdMob',
      formats: ['interstitial', 'rewarded'],
      ump: true,
      att: true,
      notes: [
        {
          fr: "Le jeu intègre aussi, par la médiation AdMob, les SDK Unity Ads (Unity Technologies) et Liftoff Monetize (Vungle). Pour les enchères et les annonces qu'ils diffusent, ils peuvent traiter l'adresse IP, des informations sur l'appareil, des identifiants publicitaires ou liés à l'application et les interactions avec les annonces. Leurs politiques, où vous pouvez aussi exercer vos droits : https://unity.com/legal/game-player-and-app-user-privacy-policy et https://liftoff.ai/privacy-policy/",
          en: 'Through AdMob mediation, the game also includes the Unity Ads (Unity Technologies) and Liftoff Monetize (Vungle) SDKs. For auctions and the ads they serve, they may process IP address, device information, advertising or app-related identifiers and interactions with ads. Their policies, under which you can also exercise your rights: https://unity.com/legal/game-player-and-app-user-privacy-policy and https://liftoff.ai/privacy-policy/',
          es: "Mediante la mediación de AdMob, el juego también integra los SDK de Unity Ads (Unity Technologies) y Liftoff Monetize (Vungle). Para las subastas y los anuncios que sirven, pueden tratar la dirección IP, información sobre el dispositivo, identificadores publicitarios o vinculados a la aplicación y las interacciones con los anuncios. Sus políticas, donde también puedes ejercer tus derechos: https://unity.com/legal/game-player-and-app-user-privacy-policy y https://liftoff.ai/privacy-policy/",
          de: "Über die AdMob-Mediation enthält das Spiel außerdem die SDKs von Unity Ads (Unity Technologies) und Liftoff Monetize (Vungle). Für Auktionen und die von ihnen ausgelieferte Werbung können sie die IP-Adresse, Geräteinformationen, Werbe- oder App-bezogene Kennungen und Interaktionen mit Anzeigen verarbeiten. Ihre Datenschutzerklärungen, in denen du auch deine Rechte ausüben kannst: https://unity.com/legal/game-player-and-app-user-privacy-policy und https://liftoff.ai/privacy-policy/",
        },
      ],
    },
    purchases: [],
    // Pas d'interrupteur dédié : dans l'EEE, la mesure suit le formulaire de
    // consentement (finalités 1 et 8), que les Réglages rouvrent ; hors EEE,
    // elle est active. Crashlytics ne se coupe pas. D'où `optOut: false`,
    // précisé dans `purpose`.
    analytics: {
      vendors: ['Firebase Analytics', 'Unity Analytics', 'Firebase Crashlytics'],
      optOut: false,
      purpose: {
        fr: "comprendre comment le jeu est joué et l'améliorer : missions commencées, réussies, échouées ou abandonnées (score, étoiles, passagers livrés, durée, équipements utilisés), défis surprises, défi du jour, achats et équipements de l'Atelier, conseils du tutoriel, réglages modifiés, écrans consultés et vidéos récompensées regardées et leur emplacement, avec les mesures automatiques de ces outils (sessions, modèle et système de l'appareil, pays, langue, version du jeu, identifiant aléatoire propre à l'installation), et recevoir les rapports de plantage pour corriger les erreurs. Depuis la version 2.1, ces statistiques sont envoyées à Firebase Analytics (Google) et à Unity Analytics (Unity Technologies, politique : https://unity.com/legal/game-player-and-app-user-privacy-policy). Dans l'Espace économique européen, au Royaume-Uni et en Suisse, elles ne sont envoyées qu'avec votre accord dans l'écran de consentement, que le bouton « Confidentialité des publicités » des Réglages permet de modifier ; un retrait demande aussi à Unity d'effacer les statistiques déjà reçues. Ces statistiques ne sont liées ni à votre identité ni à l'identifiant publicitaire, et ne servent jamais à la publicité",
        en: "understand how the game is played and improve it: missions started, completed, failed or quit (score, stars, passengers delivered, duration, gear used), surprise events, the daily challenge, Workshop purchases and gear, tutorial tips, settings changed, screens viewed and rewarded videos watched with their placement, along with these tools' automatic measurements (sessions, device model and operating system, country, language, game version, a random identifier specific to the installation), and receive crash reports to fix errors. Since version 2.1, these statistics are sent to Firebase Analytics (Google) and Unity Analytics (Unity Technologies, policy: https://unity.com/legal/game-player-and-app-user-privacy-policy). In the European Economic Area, the United Kingdom and Switzerland, they are only sent with your agreement in the consent form, which the “Ad privacy” button in the Settings lets you change; withdrawing it also asks Unity to erase the statistics already received. These statistics are linked neither to your identity nor to the advertising identifier, and are never used for advertising",
        es: "entender cómo se juega y mejorar el juego: misiones empezadas, superadas, fallidas o abandonadas (puntuación, estrellas, pasajeros entregados, duración, equipos usados), retos sorpresa, el reto diario, compras y equipos del Taller, consejos del tutorial, ajustes cambiados, pantallas vistas y vídeos con recompensa vistos y su ubicación, junto con las mediciones automáticas de estas herramientas (sesiones, modelo y sistema del dispositivo, país, idioma, versión del juego, un identificador aleatorio propio de la instalación), y recibir los informes de errores para corregirlos. Desde la versión 2.1, estas estadísticas se envían a Firebase Analytics (Google) y a Unity Analytics (Unity Technologies, política: https://unity.com/legal/game-player-and-app-user-privacy-policy). En el Espacio Económico Europeo, el Reino Unido y Suiza, solo se envían con tu consentimiento en la pantalla correspondiente, que el botón «Privacidad de los anuncios» de los Ajustes permite cambiar; retirarlo también pide a Unity que borre las estadísticas ya recibidas. Estas estadísticas no están vinculadas ni a tu identidad ni al identificador publicitario, y nunca se usan con fines publicitarios",
        de: "zu verstehen, wie das Spiel gespielt wird, und es zu verbessern: begonnene, geschaffte, gescheiterte oder abgebrochene Missionen (Punktzahl, Sterne, beförderte Fahrgäste, Dauer, genutzte Ausrüstung), Überraschungen, die tägliche Herausforderung, Käufe und Ausrüstung in der Werkstatt, Tipps des Tutorials, geänderte Einstellungen, aufgerufene Bildschirme sowie angesehene Belohnungsvideos und ihre Platzierung, dazu die automatischen Messungen dieser Dienste (Sitzungen, Gerätemodell und Betriebssystem, Land, Sprache, Spielversion, eine zufällige Kennung der Installation), und Absturzberichte zu erhalten, um Fehler zu beheben. Seit Version 2.1 gehen diese Statistiken an Firebase Analytics (Google) und Unity Analytics (Unity Technologies, Datenschutz: https://unity.com/legal/game-player-and-app-user-privacy-policy). Im Europäischen Wirtschaftsraum, im Vereinigten Königreich und in der Schweiz werden sie nur mit deiner Zustimmung im Einwilligungsformular gesendet, die du über die Schaltfläche „Datenschutz (Werbung)“ in den Einstellungen ändern kannst; ein Widerruf bittet Unity außerdem, die bereits erhaltenen Statistiken zu löschen. Diese Statistiken sind weder mit deiner Identität noch mit der Werbe-ID verknüpft und werden nie für Werbung genutzt",
      },
    },
    network: {
      purpose: {
        fr: "le chargement des publicités et de leur écran de consentement, puis l'envoi des statistiques d'usage à Firebase et Unity Analytics et des rapports de plantage à Firebase. Les missions, le défi du jour et l'entraînement libre se jouent hors ligne",
        en: 'loading advertising and its consent form, then sending usage statistics to Firebase and Unity Analytics and crash reports to Firebase. Missions, the daily challenge and free practice are played offline',
        es: 'la carga de los anuncios y de su pantalla de consentimiento, y el envío de estadísticas de uso a Firebase y Unity Analytics y de informes de errores a Firebase. Las misiones, el reto diario y el entrenamiento libre se juegan sin conexión',
        de: 'das Laden der Werbung und ihres Einwilligungsformulars sowie das Senden von Nutzungsstatistiken an Firebase und Unity Analytics und von Absturzberichten an Firebase. Missionen, die tägliche Herausforderung und das freie Training laufen offline',
      },
    },
    accounts: null,
    forChildren: false,
    updated: '2026-12-09',
    notes: [
      {
        fr: "Cette politique couvre les versions 1.0, 2.0 et 2.1 du jeu ; la 2.1 ajoute Unity Analytics aux services de mesure. Sur Google Play, le jeu s'appelle « Elevator Boss ».",
        en: 'This policy covers versions 1.0, 2.0 and 2.1 of the game; version 2.1 adds Unity Analytics to the measurement services. On Google Play, the game is called “Elevator Boss”.',
        es: 'Esta política cubre las versiones 1.0, 2.0 y 2.1 del juego; la 2.1 añade Unity Analytics a los servicios de medición. En Google Play, el juego se llama «Elevator Boss».',
        de: 'Diese Datenschutzerklärung gilt für die Versionen 1.0, 2.0 und 2.1 des Spiels; Version 2.1 ergänzt Unity Analytics bei den Messdiensten. Bei Google Play heißt das Spiel „Elevator Boss“.',
      },
      {
        fr: "Ding! est gratuit grâce à la publicité, et aucun achat intégré ne la retire. L'interstitiel ne s'affiche qu'après une mission de carrière réussie, au moment de continuer ou de revenir à l'accueil — jamais pendant une partie, jamais sur le défi du jour ni l'entraînement libre —, au plus une fois toutes les trois victoires et toutes les cinq minutes. Pour une partie des joueurs, il est remplacé par une vidéo récompensée, précédée d'un écran qui laisse le choix de la regarder ou de continuer. Les autres vidéos récompensées ne se lancent que si vous appuyez vous-même sur leur bouton : crédits en plus au bilan (+25 crédits dans la version 1.0, « Doubler mes gains » dans la version 2.0) et, dans la version 2.0, une seconde chance après un échec, un tampon bonus au défi du jour et l'essai d'un équipement à l'Atelier.",
        en: 'Ding! is free thanks to advertising, and no in-app purchase removes it. The interstitial only appears after a successful career mission, when you continue or go back home — never during play, never on the daily challenge or free practice — at most once every three wins and every five minutes. For some players it is replaced by a rewarded video, preceded by a screen that lets you choose to watch it or carry on. The other rewarded videos only start if you tap their button yourself: extra credits on the results screen (+25 credits in version 1.0, “Double my earnings” in version 2.0) and, in version 2.0, a second chance after a failure, a bonus stamp on the daily challenge and trying out a piece of gear in the Workshop.',
        es: 'Ding! es gratuito gracias a la publicidad, y ninguna compra integrada la elimina. El anuncio intersticial solo aparece tras una misión de carrera superada, al continuar o volver al inicio —nunca durante la partida, nunca en el reto diario ni en el entrenamiento libre—, como mucho una vez cada tres victorias y cada cinco minutos. Para una parte de los jugadores se sustituye por un vídeo con recompensa, precedido de una pantalla que te deja elegir entre verlo o seguir. Los demás vídeos con recompensa solo se inician si tú mismo pulsas su botón: créditos extra en el resumen (+25 créditos en la versión 1.0, «Duplicar mis ganancias» en la versión 2.0) y, en la versión 2.0, una segunda oportunidad tras un fracaso, un sello extra en el reto diario y la prueba de un equipo en el Taller.',
        de: 'Ding! ist dank Werbung kostenlos, und kein In-App-Kauf entfernt sie. Die Vollbildwerbung erscheint nur nach einer geschafften Karrieremission, wenn du weitermachst oder zum Startbildschirm zurückkehrst — nie während des Spiels, nie bei der täglichen Herausforderung oder im freien Training —, höchstens einmal alle drei Siege und alle fünf Minuten. Für einen Teil der Spieler wird sie durch ein Belohnungsvideo ersetzt, vor dem ein Bildschirm dir die Wahl lässt, es anzusehen oder weiterzuspielen. Die übrigen Belohnungsvideos starten nur, wenn du selbst auf ihre Schaltfläche tippst: zusätzliche Credits in der Auswertung (+25 Credits in Version 1.0, „Gewinn verdoppeln“ in Version 2.0) und, in Version 2.0, eine zweite Chance nach einem Fehlschlag, ein Bonusstempel bei der täglichen Herausforderung und das Ausprobieren einer Ausrüstung in der Werkstatt.',
      },
      {
        fr: "L'écran de consentement publicitaire (UMP) puis, sur iPhone, la demande de suivi (ATT) sont présentés au lancement. Un refus ne bloque jamais le jeu : les publicités restent affichées, sans personnalisation.",
        en: 'The advertising consent form (UMP) and then, on iPhone, the tracking request (ATT) are shown at launch. Declining never blocks the game: ads are still shown, without personalisation.',
        es: 'La pantalla de consentimiento publicitario (UMP) y después, en el iPhone, la solicitud de seguimiento (ATT) se muestran al iniciar. Rechazarlas nunca bloquea el juego: los anuncios se siguen mostrando, sin personalización.',
        de: 'Das Werbe-Einwilligungsformular (UMP) und danach, auf dem iPhone, die Tracking-Anfrage (ATT) erscheinen beim Start. Eine Ablehnung blockiert das Spiel nie: Die Werbung wird weiter angezeigt, nur ohne Personalisierung.',
      },
      {
        fr: "Sur Android, il n'y a pas de demande de suivi : Google AdMob peut utiliser l'identifiant publicitaire de l'appareil, selon vos choix dans l'écran de consentement. Vous pouvez le réinitialiser ou le supprimer à tout moment dans les paramètres d'Android (Google › Annonces, ou Confidentialité › Annonces).",
        en: 'On Android there is no tracking request: Google AdMob may use the device’s advertising ID, according to your choices in the consent form. You can reset or delete it at any time in Android settings (Google › Ads, or Privacy › Ads).',
        es: 'En Android no hay solicitud de seguimiento: Google AdMob puede usar el identificador de publicidad del dispositivo, según lo que elijas en la pantalla de consentimiento. Puedes restablecerlo o eliminarlo cuando quieras en los ajustes de Android (Google › Anuncios, o Privacidad › Anuncios).',
        de: 'Unter Android gibt es keine Tracking-Anfrage: Google AdMob kann die Werbe-ID des Geräts nutzen, entsprechend deiner Auswahl im Einwilligungsformular. Du kannst sie jederzeit in den Android-Einstellungen zurücksetzen oder löschen (Google › Anzeigen oder Datenschutz › Anzeigen).',
      },
    ],
  },

  // Balade et podomètre (3.2.0, en revue Apple depuis le 30 décembre 2026,
  // build 202612301918) : `StepCounter.cs`, `GlowmiSteps.mm` (CMPedometer),
  // `GlowmiSteps.java` (Recording API), `GameEngine+Walk.cs`. Les ajouts sont
  // annoncés « à partir de la version 3.2 » : la page peut paraître avant la sortie.
  // Publicité et sauvegarde Android relues le 30 décembre 2026 dans la 3.1.3
  // (dépôt glowmi-unity, commit 8bcf9bf) : règles assouplies depuis la 3.1.1.
  // Pas d'`allowBackup` dans le manifeste Android fusionné : sauvegarde
  // système active par défaut.
  // Glowmi 3.1.0 (iOS, 20 novembre 2026) et Android 3.1.0 (11) — relu le
  // 29 novembre 2026. Depuis la 3.0, le jeu est le projet Unity de
  // ~/StudioProjects/Multistore/Glowmi/unity (branche chore/integration-3.1.0),
  // embarqué sur iOS comme UnityFramework par l'app hôte de
  // ~/StudioProjects/AppStore/Glowmi (`unity-host.yml`, MARKETING_VERSION
  // 3.1.0 ; `UnityHost/AppDelegate.swift`) ; l'app SwiftUI 2.x n'est plus
  // celle qui est en ligne. Fichiers qui le prouvent, dans Assets/Glowmi :
  // `Scripts/App/Platform/Ads.cs` (AdMob 11.6 : vidéos récompensées derrière
  // un bouton, 8 par jour hors « il va mal », et un interstitiel à la sortie
  // d'un mini-jeu — jamais dans les 30 min qui suivent le premier lancement ni
  // dans la première minute d'une session, 3 min d'écart, 10 par jour, aucun avec le pack Premium ; UMP avant le SDK ;
  // `ShowPrivacyOptionsForm` derrière « Confidentialité des publicités » de
  // `Screens/SettingsSheet.cs`, d'où `umpReopen` par défaut ; aucun
  // `RequestConfiguration`, d'où `familyContent: false`) ;
  // Packages/manifest.json (médiation `liftoffmonetize` 5.7.10 et `unity`
  // 3.22.0 ; Firebase Analytics et Crashlytics 14.1.0 ; Play Games 2.3.0 ;
  // Unity IAP 4.15) ; `Platform/Platform.cs` et `Screens/AttPrompt.cs` (sur
  // iOS, écran de contexte puis ATT, et seulement ensuite UMP et AdMob) ;
  // `Platform/FirebaseSink.cs` (collecte active dans les versions publiées,
  // sans interrupteur) ; `Platform/PlayStore.cs` et `Core/Economy/Economy.cs`
  // (3 packs de pièces, thème Kira Kira, offre de bienvenue, pack Premium —
  // mêmes identifiants que `Products.storekit` d'iOS) ; `Platform/PlayGames.cs`
  // (Game Center sur iOS, Play Jeux sur Android : 8 classements, succès) ;
  // `Platform/IosHost.cs` et `Core/Persistence/SyncStore.cs` (iCloud
  // clé-valeur pour les pièces, possessions et série ; compagnon et album dans
  // `save.json`, sur l'appareil seulement — `Services/FileStores.cs`). Unity
  // Analytics désactivé (ProjectSettings/UnityConnectSettings.asset).
  glowmi: {
    platforms: ['iOS', 'iPadOS', 'Android'],
    localData: [
      {
        fr: 'votre compagnon (nom, espèce, âge, besoins, personnalité, niveau de lien)',
        en: 'your companion (name, species, age, needs, personality, bond level)',
      },
      {
        fr: 'l’album des souvenirs et la collection des espèces découvertes',
        en: 'the memory album and the collection of species discovered',
      },
      {
        fr: 'pièces, cosmétiques, thèmes, quêtes et série de fidélité',
        en: 'coins, cosmetics, themes, quests and loyalty streak',
      },
      {
        fr: 'achats déjà débloqués (pack Premium, thème Kira Kira, offre de bienvenue)',
        en: 'purchases already unlocked (Premium pack, Kira Kira theme, welcome offer)',
      },
      {
        fr: 'réglages, et le nombre de publicités vues dans la journée',
        en: 'settings, and the number of ads watched during the day',
      },
      {
        fr: 'à partir de la version 3.2, votre progression dans la balade (date de début, paliers atteints, cadeaux ouverts, objectifs réussis), si vous l’avez lancée',
        en: 'from version 3.2, your walk progress (start date, milestones reached, gifts opened, goals met), if you started it',
      },
    ],
    ads: {
      network: 'Google AdMob',
      formats: ['interstitial', 'rewarded'],
      ump: true,
      att: true,
      // Aucun `RequestConfiguration` (`MaxAdContentRating`,
      // `TagForChildDirectedTreatment`) dans le code.
      familyContent: false,
      // Packages/manifest.json : adaptateurs de médiation AdMob
      // `com.google.ads.mobile.mediation.liftoffmonetize` et `…mediation.unity`.
      mediation: [
        { name: 'Unity Ads', privacyUrl: 'https://unity.com/legal/game-player-and-app-user-privacy-policy' },
        { name: 'Liftoff Monetize (VungleAdsSDK)', privacyUrl: 'https://liftoff.ai/privacy-policy/' },
      ],
    },
    purchases: [
      { kind: 'consumable', what: { fr: 'des pièces (3 packs)', en: 'coins (3 packs)' }, productId: 'com.appcraft31.glowmi.coins.small' },
      {
        kind: 'non-consumable',
        what: {
          fr: 'le pack Premium (plus aucune publicité imposée, pièces des mini-jeux doublées ; à partir de la version 3.2, diadème et décor exclusifs, colis sans vidéo)',
          en: 'the Premium pack (no more forced ads, mini-game coins doubled; from version 3.2, exclusive tiara and scene, parcels without video)',
        },
        productId: 'com.appcraft31.glowmi.premium',
      },
      { kind: 'non-consumable', what: { fr: 'le thème Kira Kira', en: 'the Kira Kira theme' }, productId: 'com.appcraft31.glowmi.theme.kirakira' },
      {
        kind: 'non-consumable',
        what: {
          fr: 'l’offre de bienvenue (thème Kira Kira et 400 pièces)',
          en: 'the welcome offer (Kira Kira theme and 400 coins)',
        },
        productId: 'com.appcraft31.glowmi.welcome',
      },
    ],
    analytics: {
      vendors: ['Firebase Analytics', 'Firebase Crashlytics'],
      optOut: false,
      anonymous: false,
      purpose: {
        fr: "mesurer l'usage du jeu (éclosions, soins, parties de mini-jeux, quêtes, achats, publicités proposées et vues, colis ouverts et offre Premium affichée à partir de la version 3.2, partages, écrans consultés, ainsi que l'espèce, l'âge et le thème de votre compagnon) pour l'améliorer, et recevoir les rapports de plantage pour corriger les défauts. L'identifiant publicitaire de l'appareil peut être associé à ces mesures : sur iPhone et iPad, seulement si vous avez accepté la demande de suivi",
        en: 'measure how the game is used (hatchings, care actions, mini-games played, quests, purchases, ads offered and watched, parcels opened and Premium offer shown from version 3.2, shares, screens viewed, as well as your companion’s species, age and theme) in order to improve it, and receive crash reports to fix defects. The device advertising identifier may be associated with these measurements: on iPhone and iPad, only if you accepted the tracking request',
      },
    },
    network: {
      purpose: {
        fr: "le chargement des publicités (Google et, par la médiation, Unity Ads et Liftoff Monetize) et de leur écran de consentement, l'envoi des statistiques d'usage et des rapports de plantage à Firebase, les achats, les classements et succès (Game Center sur iPhone et iPad, Google Play Jeux sur Android) et, sur iPhone et iPad, si iCloud est activé, la synchronisation de vos pièces et possessions dans votre espace iCloud privé. Les soins et les mini-jeux fonctionnent hors ligne",
        en: 'loading ads (Google and, through mediation, Unity Ads and Liftoff Monetize) and their consent form, sending usage statistics and crash reports to Firebase, purchases, leaderboards and achievements (Game Center on iPhone and iPad, Google Play Games on Android) and, on iPhone and iPad, if iCloud is on, syncing your coins and belongings to your private iCloud storage. Care and mini-games work offline',
      },
    },
    accounts: {
      service: 'Game Center',
      what: 'les classements des mini-jeux et les succès',
      bodyTitle: 'service',
      body: [
        {
          fr: "Glowmi ne vous demande jamais de créer un compte. Les classements des huit mini-jeux et les succès passent par Game Center sur iPhone et iPad, et par Google Play Jeux sur Android. Si vous êtes connecté à l'un de ces services, seuls votre pseudonyme de joueur, vos scores et vos succès sont transmis, par le service d'Apple ou de Google. Sans connexion, le jeu reste entièrement jouable.",
          en: 'Glowmi never asks you to create an account. The leaderboards of the eight mini-games and the achievements go through Game Center on iPhone and iPad, and through Google Play Games on Android. If you are signed in to one of these services, only your player nickname, scores and achievements are sent, by Apple’s or Google’s service. Without signing in, the game remains fully playable.',
        },
      ],
    },
    cloudSync: true,
    forChildren: false,
    updated: '2026-12-30',
    notes: [
      {
        fr: "Vos pas (à partir de la version 3.2). La balade est facultative. Si vous la lancez, Glowmi lit le nombre de pas compté par votre téléphone, pour faire du bien à votre compagnon et vous donner des cadeaux. Le téléphone demande d'abord votre autorisation (« Mouvements et forme » sur iPhone, « Activité physique » à partir d'Android 10). Le jeu lit seulement le total de pas par jour, sur sept jours au plus et jamais avant le jour où vous avez lancé la balade. Il ne lit ni votre position, ni vos trajets, ni les données de l'app Santé ou de Santé Connect.",
        en: 'Your steps (from version 3.2). The walk is optional. If you start it, Glowmi reads the number of steps counted by your phone, to do your companion good and give you gifts. Your phone asks for your permission first (“Motion & Fitness” on iPhone, “Physical activity” on Android 10 and later). The game only reads the total number of steps per day, over seven days at most and never before the day you started the walk. It does not read your location, your routes, or any data from the Health app or Health Connect.',
      },
      {
        fr: "Vos pas sont traités sur votre téléphone. Leur nombre n'est ni envoyé au studio, ni transmis aux régies publicitaires, ni inclus dans nos statistiques, ni synchronisé avec iCloud. Le jeu enregistre seulement, sur l'appareil, votre progression : la date de début, les paliers atteints, les cadeaux ouverts et le nombre d'objectifs réussis. Comme les autres données du jeu, cette progression peut figurer dans la sauvegarde de votre téléphone. Nos statistiques indiquent que l'écran de la balade a été ouvert, sans vos pas. Les objets gagnés rejoignent vos autres possessions et suivent les mêmes règles qu'elles.",
        en: 'Your steps are processed on your phone. The step count is not sent to the studio, passed to ad networks, included in our statistics or synced with iCloud. The game only saves your progress on the device: the start date, the milestones reached, the gifts opened and the number of goals met. Like the rest of the game’s data, this progress may be part of your phone’s backup. Our statistics show that the walk screen was opened, without your steps. Items you earn join your other belongings and follow the same rules.',
      },
      {
        fr: "Vous pouvez retirer l'autorisation de compter vos pas à tout moment dans les réglages du téléphone. Glowmi cesse alors de les lire, et le reste du jeu fonctionne normalement.",
        en: 'You can withdraw permission to count your steps at any time in your phone’s settings. Glowmi then stops reading them, and the rest of the game works as usual.',
      },
      {
        fr: "Sur iPhone et iPad, si iCloud est activé, vos pièces, vos possessions (tenues, objets, décors, thèmes) et votre série de fidélité sont synchronisées dans votre espace iCloud privé, géré par Apple et auquel le studio n'a pas accès. Votre compagnon et l'album restent sur l'appareil. Sur Android, le studio ne synchronise rien. Si la sauvegarde du téléphone est activée, le système peut inclure les données du jeu dans votre sauvegarde personnelle, gérée par Google et à laquelle le studio n'a pas accès.",
        en: 'On iPhone and iPad, if iCloud is on, your coins, your belongings (outfits, items, backdrops, themes) and your loyalty streak are synced to your private iCloud storage, managed by Apple and inaccessible to the studio. Your companion and the album stay on the device. On Android, the studio syncs nothing. If your phone’s backup is on, the system may include the game’s data in your personal backup, managed by Google and inaccessible to the studio.',
      },
      {
        fr: "Glowmi n'affiche aucune bannière. Les vidéos bonus (doubler les gains d'une partie ou d'une quête, bonifier la récompense du jour, renouveler le marché, un coffret offert, un regain d'énergie, quelques pièces manquantes, ouvrir un colis à partir de la version 3.2, aider un compagnon qui va mal) ne se lancent que si vous appuyez sur leur bouton, huit par jour au plus en dehors de l'aide au compagnon. Un interstitiel peut s'afficher à la sortie d'un mini-jeu : jamais dans les trente minutes qui suivent le premier lancement, jamais dans la première minute d'une session, au moins trois minutes après une autre annonce et dix fois par jour au plus. Le pack Premium le supprime ; les vidéos bonus restent alors proposées, à votre choix.",
        en: 'Glowmi shows no banners. Bonus videos (doubling a game’s or a quest’s winnings, boosting the daily reward, refreshing the market, a free gift box, an energy boost, a few missing coins, opening a parcel from version 3.2, helping a companion who is unwell) only start if you tap their button, eight a day at most apart from helping your companion. An interstitial may appear when you leave a mini-game: never in the thirty minutes after the first launch, never in the first minute of a session, at least three minutes after another ad and ten times a day at most. The Premium pack removes it; bonus videos remain available, if you choose.',
      },
      {
        fr: "Sur iPhone et iPad, un écran d'explication suivi de la demande de suivi (ATT) est présenté au premier lancement, puis l'écran de consentement publicitaire (UMP) là où il est requis. Sur Android, seul l'écran de consentement est présenté. Un refus ne bloque jamais le jeu : les annonces restent proposées, sans personnalisation. Là où le consentement est requis, « Confidentialité des publicités », dans les réglages du jeu, rouvre ce formulaire.",
        en: 'On iPhone and iPad, an explanation screen followed by the tracking request (ATT) is shown at first launch, then the advertising consent form (UMP) where it is required. On Android, only the consent form is shown. Declining never blocks the game: ads are still offered, without personalisation. Where consent is required, “Ad privacy” in the game settings reopens this form.',
      },
      {
        fr: "Le Studio photo n'enregistre une image dans votre photothèque, ou ne la partage, que lorsque vous le demandez ; l'application n'a pas accès à vos photos existantes. Les rappels sont des notifications locales, programmées sur l'appareil.",
        en: 'The photo studio only saves an image to your photo library, or shares it, when you ask; the app has no access to your existing photos. Reminders are local notifications, scheduled on the device.',
      },
    ],
  },

  // Zellige 2.0.2 — relu le 29 novembre 2026 dans
  // ~/StudioProjects/Multistore/Zellige/unity (Unity 6, branche `unity`, commit
  // aaa6f11 ; bundleVersion 2.0.2, Android 2026111701). Remplace l'app Flutter
  // 1.3.0, archivée dans Archives/Zellige/flutter. `Packages/manifest.json` :
  // AdMob 11.6.0, adaptateurs de médiation Liftoff Monetize 5.7.10 et Unity Ads
  // 3.22.0, Firebase Analytics 14.1.0, notifications mobiles ; ni Unity IAP ni
  // Crashlytics. `App/Services/Native/AdMobServices.cs` : interstitiel (une
  // grille sur deux, `AdUnits.ShowEveryNLevels` + `Core/Services/
  // InterstitialSchedule.cs`) et vidéo récompensée ; ATT d'abord (après le
  // premier écran), puis UMP seulement si le suivi n'est pas refusé, sinon
  // annonces non personnalisées (`npa=1`) sans formulaire. Refus explicite UMP
  // → `ConsentPage` (« Consentement requis », `AppRoot.ShowRoot`). Aucun
  // `ShowPrivacyOptionsForm` (d'où `umpReopen: false`), aucune
  // `RequestConfiguration` (`familyContent: false`). Unity Ads et Liftoff
  // décrits dans `ads.notes` : aucun relais du consentement dans le code.
  // L'achat « Sans publicité » de la 1.3.0 (iOS) n'est plus vendu, mais
  // `PrefsKeys.AdsRemoved` repris des anciennes données coupe toujours
  // l'interstitiel. `FirebaseAnalyticsService.cs` (projet zellige-10265) :
  // collecte active dans l'app publiée, sans réglage ; sur iOS, sans ATT
  // accordé, consentements publicitaires de Firebase refusés.
  // `GamesService.cs` + `PlayGamesBridge.cs` : Game Center (iOS) et Play Jeux
  // v2 (Android), 3 classements et succès. `ReminderFlow.cs` : notifications
  // locales (2, 5, 7 jours d'absence, 19 h). `ProjectSettings.asset` :
  // `submitAnalytics: 1`.
  // 28 décembre 2026 (2.2.0) : bannière sur l'écran de jeu (`IBanner`),
  // `ShowPrivacyOptionsForm` dans les Réglages (`umpReopen: true`), ligue et
  // classements par Unity Gaming Services (`UgsLeague.cs`, `Tools/ugs/cloudcode`) :
  // session anonyme, départ par les Réglages (`zellige-leave` puis `DeleteAccountAsync`).
  zellige: {
    platforms: ['iOS', 'Android'],
    localData: [
      'progression du mode histoire et niveau atteint',
      'pièces',
      {
        fr: 'fresques révélées et couleurs débloquées',
        en: 'revealed mosaics and unlocked colours',
        es: 'mosaicos descubiertos y colores desbloqueados',
        de: 'aufgedeckte Mosaike und freigeschaltete Farben',
      },
      {
        fr: 'copie de votre classement de ligue, résultats en attente d’envoi et jeton de la session anonyme Unity',
        en: 'a copy of your league standing, results waiting to be sent and the token of the anonymous Unity session',
        es: 'una copia de tu clasificación en la liga, los resultados pendientes de envío y el token de la sesión anónima de Unity',
        de: 'eine Kopie deines Liga-Stands, noch nicht gesendete Ergebnisse und das Token der anonymen Unity-Sitzung',
      },
      'grilles du jour terminées, historique, série et meilleur temps',
      'parties en cours (histoire, grille du jour, grille d’un jour passé)',
      'réglages (sons, vibrations, signalement des conflits, chiffres identiques, annotations automatiques, chrono, thème, rappels)',
      'succès gagnés et déjà transmis à Game Center ou Play Jeux',
      'nombre de lancements et date de la dernière demande d’avis',
    ],
    ads: {
      network: 'Google AdMob',
      formats: ['banner', 'interstitial', 'rewarded'],
      ump: true,
      att: true,
      umpReopen: true,
      familyContent: false,
      notes: [
        {
          fr: "Sur iPhone, la demande de suivi (ATT) vient en premier. Si vous la refusez, l'écran de consentement de Google n'est pas affiché et les annonces restent non personnalisées.",
          en: 'On iPhone, the tracking request (ATT) comes first. If you decline it, Google’s consent form is not shown and ads stay non-personalised.',
          es: "En iPhone, la solicitud de seguimiento (ATT) aparece primero. Si la rechazas, no se muestra el formulario de consentimiento de Google y los anuncios siguen sin personalizar.",
          de: "Auf dem iPhone kommt zuerst die Tracking-Anfrage (ATT). Lehnst du sie ab, wird das Einwilligungsformular von Google nicht angezeigt und die Werbung bleibt nicht personalisiert.",
        },
        {
          fr: "Le jeu intègre aussi, par la médiation AdMob, les SDK Unity Ads (Unity Technologies) et Liftoff Monetize (Vungle). Pour les enchères et les annonces qu'ils diffusent, ils peuvent traiter l'adresse IP, des informations sur l'appareil, des identifiants publicitaires ou liés à l'application et les interactions avec les annonces. Leurs politiques, où vous pouvez aussi exercer vos droits : https://unity.com/legal/game-player-and-app-user-privacy-policy et https://liftoff.ai/privacy-policy/",
          en: 'Through AdMob mediation, the game also includes the Unity Ads (Unity Technologies) and Liftoff Monetize (Vungle) SDKs. For auctions and the ads they serve, they may process IP address, device information, advertising or app-related identifiers and interactions with ads. Their policies, under which you can also exercise your rights: https://unity.com/legal/game-player-and-app-user-privacy-policy and https://liftoff.ai/privacy-policy/',
          es: "Mediante la mediación de AdMob, el juego también integra los SDK de Unity Ads (Unity Technologies) y Liftoff Monetize (Vungle). Para las subastas y los anuncios que sirven, pueden tratar la dirección IP, información sobre el dispositivo, identificadores publicitarios o vinculados a la aplicación y las interacciones con los anuncios. Sus políticas, donde también puedes ejercer tus derechos: https://unity.com/legal/game-player-and-app-user-privacy-policy y https://liftoff.ai/privacy-policy/",
          de: "Über die AdMob-Mediation enthält das Spiel außerdem die SDKs von Unity Ads (Unity Technologies) und Liftoff Monetize (Vungle). Für Auktionen und die von ihnen ausgelieferte Werbung können sie die IP-Adresse, Geräteinformationen, Werbe- oder App-bezogene Kennungen und Interaktionen mit Anzeigen verarbeiten. Ihre Datenschutzerklärungen, in denen du auch deine Rechte ausüben kannst: https://unity.com/legal/game-player-and-app-user-privacy-policy und https://liftoff.ai/privacy-policy/",
        },
      ],
    },
    purchases: [],
    // `Services.cs` (classe `Analytics`) : level_start, level_quit, level_end,
    // daily_end, archive_complete, hint_used, streak_save, streak_bonus,
    // reminder_answer, reminder_open, onboarding_end, review_request,
    // retention_day (J1, J7), ad_shown, cross_promo. Aucun réglage pour couper.
    analytics: {
      vendors: ['Firebase Analytics'],
      optOut: false,
      anonymous: false,
      purpose: {
        fr: "mesurer l'usage du jeu (grilles commencées et terminées, indices utilisés, retour au fil des jours) et évaluer l'efficacité des campagnes d'acquisition",
        en: 'measure game usage (grids started and finished, hints used, return over the following days) and assess the effectiveness of acquisition campaigns',
        ja: 'ゲームの利用状況（開始および完了した盤面、使ったヒント、日をまたいだ再訪）を計測し、獲得キャンペーンの効果を評価する',
        ko: '게임 이용 상황(시작하고 끝낸 판, 사용한 힌트, 이후 며칠간의 재방문)을 측정하고 유입 캠페인의 효과를 평가하기',
        es: 'medir el uso del juego (cuadrículas empezadas y terminadas, pistas usadas, regreso a lo largo de los días) y evaluar la eficacia de las campañas de captación',
        de: 'die Nutzung des Spiels zu messen (begonnene und beendete Gitter, genutzte Hinweise, Rückkehr über die folgenden Tage) und die Wirksamkeit der Akquisekampagnen zu bewerten',
      },
    },
    network: {
      purpose: {
        fr: "charger les publicités (Google et, par la médiation, Unity Ads et Liftoff) et leur écran de consentement, envoyer les statistiques d'usage à Firebase Analytics, et transmettre vos scores et succès à Game Center (iOS) ou Google Play Jeux (Android), ainsi qu'à Unity Gaming Services pour la ligue et les classements mondiaux. Les grilles, y compris la grille du jour, se jouent hors ligne",
        en: 'loading ads (Google and, through mediation, Unity Ads and Liftoff) and their consent form, sending usage statistics to Firebase Analytics, and sending your scores and achievements to Game Center (iOS) or Google Play Games (Android), and to Unity Gaming Services for the league and the global leaderboards. Grids, including the daily grid, play offline',
        es: "cargar los anuncios (Google y, mediante la mediación, Unity Ads y Liftoff) y su formulario de consentimiento, enviar las estadísticas de uso a Firebase Analytics y enviar tus puntuaciones y logros a Game Center (iOS) o Google Play Juegos (Android), así como a Unity Gaming Services para la liga y las clasificaciones mundiales. Las cuadrículas, incluida la del día, se juegan sin conexión",
        de: "das Laden der Werbung (Google und, über die Mediation, Unity Ads und Liftoff) und ihres Einwilligungsformulars, das Senden der Nutzungsstatistiken an Firebase Analytics sowie das Übermitteln deiner Punktzahlen und Erfolge an Game Center (iOS) oder Google Play Spiele (Android) sowie an Unity Gaming Services für die Liga und die weltweiten Bestenlisten. Die Gitter, auch das Tagesgitter, lassen sich offline spielen",
      },
    },
    accounts: {
      service: 'Unity Gaming Services',
      what: 'la ligue de la semaine et les classements mondiaux, en plus des classements et succès de Game Center ou Play Jeux',
      bodyTitle: 'service',
      body: [
        {
          fr: "Zellige ne vous demande jamais de créer un compte, ni adresse e-mail, ni mot de passe.",
          en: 'Zellige never asks you to create an account, nor for an email address or a password.',
          es: "Zellige nunca te pide crear una cuenta, ni una dirección de correo electrónico, ni una contraseña.",
          de: "Zellige verlangt nie, dass du ein Konto erstellst, und fragt weder nach einer E-Mail-Adresse noch nach einem Passwort.",
        },
        {
          fr: "Si vous êtes connecté à Game Center (iPhone et iPad) ou à Google Play Jeux (Android), le jeu y envoie votre niveau atteint, votre série de grilles du jour et le temps de la grille du jour, pour les trois classements, ainsi que vos succès. Seuls votre pseudonyme et ces résultats sont transmis, par le service d'Apple ou de Google, qui les associe à votre profil selon ses propres règles. Si vous refusez la connexion, rien n'est envoyé ; les succès gagnés entre-temps restent sur l'appareil et partent à la connexion suivante.",
          en: 'If you are signed in to Game Center (iPhone and iPad) or Google Play Games (Android), the game sends it your level reached, your daily grid streak and your daily grid time, for the three leaderboards, as well as your achievements. Only your nickname and these results are sent, through Apple’s or Google’s service, which links them to your profile under its own rules. If you decline to sign in, nothing is sent; achievements earned in the meantime stay on the device and are sent at the next sign-in.',
          es: "Si has iniciado sesión en Game Center (iPhone y iPad) o en Google Play Juegos (Android), el juego le envía el nivel alcanzado, tu racha de cuadrículas del día y tu tiempo en la cuadrícula del día, para las tres clasificaciones, así como tus logros. Solo se transmiten tu alias y estos resultados, a través del servicio de Apple o de Google, que los asocia a tu perfil según sus propias normas. Si rechazas iniciar sesión, no se envía nada; los logros obtenidos mientras tanto se quedan en el dispositivo y se envían en el siguiente inicio de sesión.",
          de: "Wenn du bei Game Center (iPhone und iPad) oder Google Play Spiele (Android) angemeldet bist, sendet das Spiel dorthin dein erreichtes Level, deine Serie an Tagesgittern und deine Zeit beim Tagesgitter für die drei Bestenlisten sowie deine Erfolge. Übermittelt werden nur dein Spitzname und diese Ergebnisse, über den Dienst von Apple oder Google, der sie nach seinen eigenen Regeln mit deinem Profil verknüpft. Lehnst du die Anmeldung ab, wird nichts gesendet; zwischenzeitlich erreichte Erfolge bleiben auf dem Gerät und werden bei der nächsten Anmeldung übertragen.",
        },
        {
          fr: "Pour la ligue de la semaine et les classements mondiaux, le jeu ouvre automatiquement une session anonyme auprès de Unity Gaming Services, un service de Unity Technologies : un identifiant de joueur créé automatiquement, sans nom, e-mail ni mot de passe. Il y envoie votre niveau atteint, le numéro des niveaux réussis et la date et le temps de vos grilles du jour. Votre ligue, vos points et votre rang en sont déduits. Comme pour toute connexion, Unity reçoit aussi votre adresse IP et des informations techniques sur l'appareil. Les autres joueurs ne voient qu'un nom tiré au hasard (par exemple « Safran 42 »), votre ligue, vos points, votre niveau et votre temps du jour.",
          en: 'For the weekly league and the global leaderboards, the game automatically opens an anonymous session with Unity Gaming Services, a Unity Technologies service: a player identifier created automatically, with no name, email or password. It sends your level reached, the number of each level you complete, and the date and time of your daily grids. Your league, points and rank are worked out from these. As with any connection, Unity also receives your IP address and technical information about the device. Other players only see a randomly assigned name (such as “Safran 42”), your league, your points, your level and your daily time.',
          es: "Para la liga semanal y las clasificaciones mundiales, el juego abre automáticamente una sesión anónima en Unity Gaming Services, un servicio de Unity Technologies: un identificador de jugador creado automáticamente, sin nombre, correo ni contraseña. Envía el nivel alcanzado, el número de cada nivel superado y la fecha y el tiempo de tus cuadrículas del día. De ahí se calculan tu liga, tus puntos y tu puesto. Como en cualquier conexión, Unity recibe también tu dirección IP e información técnica del dispositivo. Los demás jugadores solo ven un nombre asignado al azar (por ejemplo, «Safran 42»), tu liga, tus puntos, tu nivel y tu tiempo del día.",
          de: "Für die Wochenliga und die weltweiten Bestenlisten öffnet das Spiel automatisch eine anonyme Sitzung bei Unity Gaming Services, einem Dienst von Unity Technologies: eine automatisch erzeugte Spieler-ID, ohne Namen, E-Mail oder Passwort. Gesendet werden dein erreichtes Level, die Nummern der gelösten Level sowie Datum und Zeit deiner Tagesgitter. Daraus ergeben sich deine Liga, deine Punkte und dein Rang. Wie bei jeder Verbindung erhält Unity auch deine IP-Adresse und technische Informationen zum Gerät. Andere Spieler sehen nur einen zufällig vergebenen Namen (zum Beispiel „Safran 42“), deine Liga, deine Punkte, dein Level und deine Tageszeit.",
        },
        {
          fr: "Vous pouvez quitter la ligue à tout moment : Réglages, « Ligue et classements ». Vos scores en ligne sont alors retirés des classements et du groupe en cours, et votre compte anonyme est supprimé chez Unity (une connexion est nécessaire). Les résultats des semaines déjà closes peuvent subsister sous cet identifiant, qui ne correspond plus à aucun compte. Désinstaller l'application ne supprime pas ces données en ligne : quittez d'abord la ligue, ou écrivez à appcraft31@gmail.com. Politique de Unity : https://unity.com/legal/game-player-and-app-user-privacy-policy",
          en: 'You can leave the league at any time: Settings, “League and leaderboards”. Your online scores are then removed from the leaderboards and the current group, and your anonymous account is deleted at Unity (a connection is required). Results from weeks that have already closed may remain under that identifier, which no longer matches any account. Uninstalling the app does not delete this online data: leave the league first, or write to appcraft31@gmail.com. Unity’s policy: https://unity.com/legal/game-player-and-app-user-privacy-policy',
          es: "Puedes salir de la liga en cualquier momento: Ajustes, «Liga y clasificaciones». Tus puntuaciones en línea se retiran entonces de las clasificaciones y del grupo en curso, y tu cuenta anónima se elimina en Unity (se necesita conexión). Los resultados de semanas ya cerradas pueden conservarse con ese identificador, que ya no corresponde a ninguna cuenta. Desinstalar la aplicación no elimina estos datos en línea: sal antes de la liga o escribe a appcraft31@gmail.com. Política de Unity: https://unity.com/legal/game-player-and-app-user-privacy-policy",
          de: "Du kannst die Liga jederzeit verlassen: Einstellungen, „Liga und Ranglisten“. Deine Online-Ergebnisse werden dann aus den Bestenlisten und der laufenden Gruppe entfernt, und dein anonymes Konto wird bei Unity gelöscht (eine Verbindung ist nötig). Ergebnisse bereits abgeschlossener Wochen können unter dieser Kennung bestehen bleiben, die zu keinem Konto mehr gehört. Das Deinstallieren der App löscht diese Online-Daten nicht: Verlasse vorher die Liga oder schreib an appcraft31@gmail.com. Datenschutzerklärung von Unity: https://unity.com/legal/game-player-and-app-user-privacy-policy",
        },
      ],
    },
    forChildren: false,
    rightsUninstallDetail: {
      fr: "Désinstaller l'application efface les données gardées sur votre appareil. Pour effacer aussi vos résultats de ligue et votre compte anonyme en ligne, quittez d'abord la ligue dans les réglages du jeu.",
      en: 'Uninstalling the app erases the data kept on your device. To also erase your league results and your anonymous online account, leave the league first in the game’s settings.',
      ja: 'アプリを削除すると、端末に保存されたデータは消えます。オンラインのリーグ記録と匿名アカウントも削除するには、先にゲームの設定からリーグを退出してください。',
      ko: '앱을 삭제하면 기기에 저장된 데이터가 지워집니다. 온라인 리그 기록과 익명 계정까지 삭제하려면 먼저 게임 설정에서 리그를 나가세요.',
      es: 'Desinstalar la aplicación borra los datos guardados en tu dispositivo. Para borrar también tus resultados de liga y tu cuenta anónima en línea, sal antes de la liga en los ajustes del juego.',
      de: 'Das Deinstallieren der App löscht die auf deinem Gerät gespeicherten Daten. Um auch deine Liga-Ergebnisse und dein anonymes Online-Konto zu löschen, verlasse vorher die Liga in den Einstellungen des Spiels.',
    },
    updated: '2026-12-28',
    notes: [
      {
        fr: "Les grilles sont engendrées et vérifiées sur votre appareil, et se jouent sans connexion. Seuls les résultats décrits dans la rubrique « Comptes et services de jeu » et les statistiques d'usage sont envoyés.",
        en: 'Grids are generated and verified on your device, and play without a connection. Only the results described under “Accounts and game services” and the usage statistics are sent.',
        ja: '盤面は端末の中で生成され、検証され、オフラインで遊べます。送信されるのは、アカウントとゲームサービスの項目に記載した結果と、利用統計だけです。',
        ko: '판은 기기 안에서 만들어지고 검증되며, 연결 없이 즐길 수 있습니다. 전송되는 것은 계정 및 게임 서비스 항목에 설명된 결과와 이용 통계뿐입니다.',
        es: 'Las cuadrículas se generan y se verifican en tu dispositivo, y se juegan sin conexión. Solo se envían los resultados descritos en el apartado de cuentas y servicios de juego y las estadísticas de uso.',
        de: 'Die Gitter entstehen und werden auf Ihrem Gerät geprüft und lassen sich ohne Verbindung spielen. Gesendet werden nur die im Abschnitt zu Konten und Spieldiensten beschriebenen Ergebnisse und die Nutzungsstatistiken.',
      },
      {
        fr: "Zellige est gratuit grâce à la publicité. Si vous refusez explicitement le consentement publicitaire dans l'écran prévu à cet effet, l'application affiche un écran « Consentement requis » et vous propose de revoir votre choix : elle n'est pas jouable sans consentement. En cas de simple indisponibilité du formulaire (réseau coupé), elle reste jouable.",
        en: 'Zellige is free thanks to advertising. If you explicitly decline advertising consent in the consent screen, the app shows a “Consent required” screen and offers to revisit your choice: it cannot be played without consent. If the form is merely unavailable (no network), the app remains playable.',
        ja: 'Zelligeは広告によって無料で提供されています。同意画面で広告への同意をはっきり拒否した場合、アプリは「同意が必要です」という画面を表示し、選択のやり直しを促します。同意なしでは遊べません。フォームが単に表示できないだけの場合（通信がないときなど）は、そのまま遊べます。',
        ko: 'Zellige는 광고 덕분에 무료로 제공됩니다. 동의 화면에서 광고 동의를 명확히 거부하면 앱은 ‘동의 필요’ 화면을 보여 주고 선택을 다시 하도록 안내합니다. 동의 없이는 플레이할 수 없습니다. 양식이 단지 표시되지 않는 경우(네트워크가 없을 때 등)에는 그대로 즐길 수 있습니다.',
        es: 'Zellige es gratuito gracias a la publicidad. Si rechazas explícitamente el consentimiento publicitario en la pantalla prevista, la aplicación muestra una pantalla «Consentimiento necesario» y te propone revisar tu elección: no se puede jugar sin consentimiento. Si el formulario simplemente no está disponible (sin conexión), la aplicación sigue siendo jugable.',
        de: 'Zellige ist dank Werbung kostenlos. Lehnen Sie die Einwilligung in die Werbung im dafür vorgesehenen Dialog ausdrücklich ab, zeigt die App den Hinweis „Einwilligung erforderlich“ und bietet an, die Entscheidung zu überdenken: Ohne Einwilligung lässt sie sich nicht spielen. Ist das Formular lediglich nicht verfügbar (keine Verbindung), bleibt die App spielbar.',
      },
      {
        fr: "Les vidéos récompensées ne se lancent que si vous touchez leur bouton : « +50 pièces », un indice par vidéo, ou sauver votre série de grilles du jour. L'interstitiel s'affiche au plus une grille sur deux, après la fin de la grille, et jamais deux grilles de suite. Une bannière est affichée en bas de l'écran de jeu. Ceux qui avaient acheté « Sans publicité » dans une version précédente n'ont toujours ni interstitiel ni bannière ; cet achat n'est plus proposé.",
        en: 'Rewarded videos only start if you tap their button: “+50 coins”, a hint per video, or saving your daily grid streak. The interstitial shows at most once every two grids, after the grid is finished, and never on two grids in a row. A banner is shown at the bottom of the game screen. Players who bought “No ads” in an earlier version still get no interstitials or banner; that purchase is no longer offered.',
        ja: 'リワード動画は、そのボタン（「+50コイン」、動画でヒント、今日の盤面の連続記録を守る）を押したときにだけ再生されます。インタースティシャルは、盤面を解き終えたあと、多くても2面に1回、2面続けて表示されることはありません。ゲーム画面の下部にはバナーが表示されます。以前のバージョンで「広告なし」を購入した方には、引き続きインタースティシャルもバナーも表示されません。この購入はもう提供していません。',
        ko: '보상형 동영상은 버튼(‘+50 코인’, 동영상으로 힌트 받기, 오늘의 판 연속 기록 지키기)을 눌렀을 때만 재생됩니다. 전면 광고는 판을 끝낸 뒤, 많아야 두 판에 한 번 표시되며 두 판 연속으로 나오지 않습니다. 게임 화면 하단에는 배너가 표시됩니다. 이전 버전에서 ‘광고 제거’를 구매한 분께는 계속 전면 광고와 배너가 표시되지 않습니다. 이 구매 상품은 더 이상 판매하지 않습니다.',
        es: 'Los vídeos recompensados solo se lanzan si pulsas su botón: «+50 monedas», una pista por vídeo o salvar tu racha de cuadrículas del día. El anuncio a pantalla completa aparece como mucho una cuadrícula de cada dos, al terminarla, y nunca en dos cuadrículas seguidas. En la parte inferior de la pantalla de juego se muestra un banner. Quienes compraron «Sin anuncios» en una versión anterior siguen sin ver ni anuncios a pantalla completa ni banner; esa compra ya no se ofrece.',
        de: 'Belohnte Videos starten nur, wenn Sie auf ihre Schaltfläche tippen: „+50 Münzen“, ein Hinweis pro Video oder die Serie der Gitter des Tages retten. Die bildschirmfüllende Anzeige erscheint höchstens bei jedem zweiten Gitter, nachdem es gelöst ist, und nie bei zwei Gittern hintereinander. Am unteren Rand des Spielbildschirms wird ein Banner angezeigt. Wer in einer früheren Version „Ohne Werbung“ gekauft hat, sieht weiterhin weder bildschirmfüllende Anzeigen noch das Banner; dieser Kauf wird nicht mehr angeboten.',
      },
      {
        fr: "Firebase Analytics associe ces statistiques à un identifiant propre à l'installation et, sur iPhone, à l'identifiant publicitaire seulement si vous avez accepté la demande de suivi ; sinon, Firebase ne reçoit aucun accord publicitaire.",
        en: 'Firebase Analytics links these statistics to an installation identifier and, on iPhone, to the advertising identifier only if you accepted the tracking request; otherwise, Firebase receives no advertising consent.',
        es: "Firebase Analytics asocia estas estadísticas a un identificador propio de la instalación y, en iPhone, al identificador publicitario solo si aceptaste la solicitud de seguimiento; de lo contrario, Firebase no recibe ningún consentimiento publicitario.",
        de: "Firebase Analytics verknüpft diese Statistiken mit einer Kennung der Installation und auf dem iPhone nur dann mit der Werbe-ID, wenn du der Tracking-Anfrage zugestimmt hast; andernfalls erhält Firebase keine Werbeeinwilligung.",
      },
      {
        fr: "Les rappels sont des notifications locales, programmées par l'appareil sans serveur : si vous les acceptez, elles annoncent la grille du jour, une série en danger, le récap du dimanche ou la fin de la ligue. Elles se coupent dans les réglages du jeu ou du téléphone. Le partage d'un résultat passe par la feuille de partage du système, avec un simple texte.",
        en: 'Reminders are local notifications, scheduled by the device with no server: if you accept them, they cover the daily grid, a streak at risk, the Sunday recap or the end of the league. They can be turned off in the game’s or the phone’s settings. Sharing a result goes through the system share sheet, as plain text.',
        es: "Los recordatorios son notificaciones locales, programadas por el dispositivo sin servidor: si las aceptas, avisan de la cuadrícula del día, una racha en peligro, el resumen del domingo o el final de la liga. Se desactivan en los ajustes del juego o del teléfono. Compartir un resultado pasa por la hoja de compartir del sistema, con un simple texto.",
        de: "Die Erinnerungen sind lokale Benachrichtigungen, die das Gerät ohne Server plant: Wenn du sie erlaubst, melden sie das Tagesgitter, eine Serie in Gefahr, den Sonntagsrückblick oder das Ende der Liga. Sie lassen sich in den Einstellungen des Spiels oder des Telefons ausschalten. Das Teilen eines Ergebnisses läuft über das Teilen-Menü des Systems, als einfacher Text.",
      },
      {
        fr: "Le jeu est construit avec le moteur Unity, qui peut transmettre à Unity Technologies des informations techniques sur l'appareil et l'application (modèle, système, identifiant d'installation, adresse IP). Leur traitement est décrit dans la politique d'Unity : https://unity.com/legal/game-player-and-app-user-privacy-policy",
        en: 'The game is built with the Unity engine, which may send Unity Technologies technical information about the device and the app (model, operating system, installation identifier, IP address). Its processing is described in Unity’s policy: https://unity.com/legal/game-player-and-app-user-privacy-policy',
        es: "El juego está creado con el motor Unity, que puede transmitir a Unity Technologies información técnica sobre el dispositivo y la aplicación (modelo, sistema, identificador de instalación, dirección IP). Su tratamiento se describe en la política de Unity: https://unity.com/legal/game-player-and-app-user-privacy-policy",
        de: "Das Spiel ist mit der Unity-Engine erstellt, die technische Informationen über das Gerät und die App (Modell, System, Installationskennung, IP-Adresse) an Unity Technologies übermitteln kann. Die Verarbeitung ist in der Datenschutzerklärung von Unity beschrieben: https://unity.com/legal/game-player-and-app-user-privacy-policy",
      },
    ],
  },
  // PixelCraft (projet `pixel_art`) : `pubspec.yaml` lie google_mobile_ads,
  // app_tracking_transparency, firebase_analytics, firebase_crashlytics,
  // image_picker, share_plus et flutter_local_notifications ; aucun achat
  // intégré (ni `in_app_purchase`, ni RevenueCat). `lib/data/ad_units.dart`
  // déclare des unités AdMob de production (interstitiel et récompensée) hors
  // mode debug, `ads_admob.dart` les charge, `ads_consent.dart` demande le
  // consentement UMP puis l'ATT sur iOS. La médiation AdMob peut désormais
  // confier l'annonce à Liftoff Monetize, dont le SDK est embarqué sur les deux
  // plateformes : adaptateur `com.google.ads.mediation:vungle` dans
  // `android/app/build.gradle.kts`, pod `GoogleMobileAdsMediationVungle` dans
  // `ios/Podfile` — tous deux tirent le SDK Liftoff (VungleAds) avec eux.
  // Relu le 29 novembre 2026 sur la 1.4.1 (+16, tag v1.4.1, commit 18f1b19) :
  // `applyFamilyAdPolicy()` (`ads_admob.dart`) règle chaque demande en
  // `maxAdContentRating: G`, `tagForChildDirectedTreatment: yes` et
  // `tagForUnderAgeOfConsent: yes`, et `ads_consent.dart` passe
  // `tagForUnderAgeOfConsent: true` à UMP : annonces non personnalisées, d'où
  // la note de `ads`. Interstitiel : 2 dessins terminés et 4 minutes au moins
  // depuis le précédent (`AdMobInterstitialAds`), à la victoire, sauf si
  // l'invitation à noter la remplace (`ReviewPrompt.followUp`). Vidéos :
  // `RewardedPlacement` (indices, pièces doublées, booster, cadeau du jour
  // doublé, déblocage d'un dessin réservé). `ios/Podfile.lock` tire
  // `GoogleAppMeasurement/IdentitySupport` : IDFA possible si l'ATT est
  // accepté, d'où `anonymous: false`.
  pixelcraft: {
    platforms: ['iOS', 'Android'],
    localData: [
      'dessins coloriés et cases peintes',
      'toiles du mode libre et timelapses des dessins terminés',
      'dessins importés depuis vos photos',
      'pièces, indices, boosters, cadres et variantes de couleurs débloqués',
      'série de jours, dessin du jour, cadeau du jour, défis et primes déjà réclamés',
      'trophées et statistiques',
      'réglages (sons, musique, thème, rappel, statistiques)',
    ],
    ads: {
      network: 'Google AdMob',
      formats: ['interstitial', 'rewarded'],
      ump: true,
      att: true,
      notes: [
        {
          fr: "Chaque demande d'annonce est marquée comme pouvant concerner un enfant (traitement « enfants » de Google et âge inférieur à celui du consentement) et limitée aux contenus tous publics : Google n'y sert que des annonces non personnalisées, quel que soit votre choix dans l'écran de consentement ou à la demande de suivi.",
          en: 'Every ad request is tagged as possibly concerning a child (Google’s child-directed treatment and under the age of consent) and limited to content suitable for all audiences: Google only serves non-personalised ads there, whatever you choose in the consent form or at the tracking request.',
        },
      ],
      // `ads_consent.dart` expose `showPrivacyOptions()`, et les réglages
      // ouvrent le formulaire dès que la zone du joueur l'exige
      // (`privacyOptionsRequired`) : la clause de retrait est exacte.
      // 9 décembre 2026 : Unity Ads (Unity Technologies) ajouté à la médiation.
      mediation: [
        { name: 'Liftoff Monetize (VungleAdsSDK)', privacyUrl: 'https://liftoff.ai/privacy-policy/' },
        { name: 'Unity Ads', privacyUrl: 'https://unity.com/legal/game-player-and-app-user-privacy-policy' },
      ],
    },
    purchases: [],
    analytics: {
      vendors: ['Firebase Analytics', 'Firebase Crashlytics'],
      // Consentement préalable : rien n'est envoyé tant que le joueur n'a pas
      // répondu au bandeau de l'accueil, et le refus est la valeur de départ.
      optOut: true,
      anonymous: false,
      purpose: {
        fr: "savoir quels dessins sont terminés ou abandonnés, et recevoir les rapports de plantage pour corriger ce qui casse. Rien n'est envoyé avant votre accord, et le réglage « Statistiques anonymes » le retire à tout moment. Ces mesures ne contiennent ni nom ni contenu personnel ; Firebase y associe toutefois un identifiant propre à l'installation et, sur iPhone, l'identifiant publicitaire de l'appareil si vous avez accepté la demande de suivi",
        en: 'to learn which pictures get finished or abandoned, and to receive crash reports so that what breaks can be fixed. Nothing is sent before you agree, and the « Statistiques anonymes » setting withdraws that agreement at any time. These measurements contain no name or personal content; Firebase does however attach an installation identifier and, on iPhone, the device advertising identifier if you accepted the tracking request',
      },
    },
    network: {
      purpose: {
        fr: "le chargement des publicités et de leur écran de consentement, puis l'envoi des statistiques d'usage et des rapports de plantage à Firebase. Le coloriage lui-même se joue hors ligne",
        en: 'loading advertising and its consent form, then sending usage statistics and crash reports to Firebase. Colouring itself works offline',
      },
    },
    accounts: null,
    forChildren: false,
    updated: '2026-12-09',
    notes: [
      {
        fr: "PixelCraft est gratuit grâce à la publicité, et le reste : aucun achat intégré ne la retire. L'interstitiel n'apparaît qu'à la fin d'un dessin — jamais pendant un coloriage —, au plus tous les deux dessins terminés et jamais moins de quatre minutes après le précédent. Les vidéos récompensées ne se lancent que si vous appuyez vous-même sur le bouton qui les propose (recharge d'indices, pièces doublées, booster supplémentaire, cadeau du jour doublé, déblocage d'un dessin réservé).",
        en: 'PixelCraft is free thanks to advertising, and stays that way: no in-app purchase removes it. The interstitial only appears when a picture is finished — never while you are colouring — at most every two finished pictures and never less than four minutes after the previous one. Rewarded videos only start if you tap the button offering them yourself (hint refill, doubled coins, extra booster, doubled daily gift, unlocking a reserved picture).',
      },
      {
        fr: "L'écran de consentement publicitaire (UMP), là où la loi l'exige, puis, sur iOS, la demande de suivi (ATT) sont présentés au lancement. Un refus ne bloque jamais le jeu, et les annonces restent non personnalisées dans tous les cas.",
        en: 'The advertising consent form (UMP), where the law requires it, and then, on iOS, the tracking request (ATT) are shown at launch. Declining never blocks the game, and ads stay non-personalised in every case.',
      },
      {
        fr: "L'import d'une photo passe par le sélecteur d'images du système : vous choisissez le fichier, la conversion en pixel art est faite sur votre appareil, et l'image obtenue est gardée localement. Ni la photo d'origine ni le dessin ne sont envoyés à un serveur du studio.",
        en: 'Importing a photo goes through the system image picker: you pick the file, the conversion to pixel art happens on your device, and the resulting picture is kept locally. Neither the original photo nor the drawing is sent to a studio server.',
      },
      {
        fr: "Le rappel quotidien est une notification locale : elle est programmée par l'appareil, sans serveur, et se coupe depuis les réglages du jeu.",
        en: 'The daily reminder is a local notification: it is scheduled by the device itself, with no server involved, and can be turned off in the game settings.',
      },
      {
        fr: "Le partage d'un dessin terminé passe par la feuille de partage du système : c'est vous qui choisissez le destinataire, l'image ne transite par aucun serveur du studio.",
        en: 'Sharing a finished drawing goes through the system share sheet: you pick the recipient, and the image never passes through a studio server.',
      },
    ],
  },
  // Hold Fire — lu dans ~/StudioProjects/Hold_fire (version 2.0) le 24
  // septembre 2026. `pubspec.yaml` lie google_mobile_ads,
  // app_tracking_transparency, gma_mediation_unity, gma_mediation_liftoffmonetize,
  // firebase_analytics et firebase_crashlytics ; aucun achat intégré.
  // `lib/game/systems/ads.dart` : formulaire UMP d'abord, puis ATT sur iOS,
  // puis initialisation d'AdMob seulement si `canRequestAds()`. Aucun appel à
  // `showPrivacyOptionsForm` (d'où `umpReopen: false`), aucune restriction de
  // contenu (`familyContent: false`). `ios/Podfile.lock` tire UnityAds et
  // VungleAds (Liftoff). `lib/game/systems/telemetry.dart` : Firebase actif en
  // version publiée, sans interrupteur dans le jeu ; événements `run_ended`
  // et `pact_signed`, plus Crashlytics. Le pod GoogleAppMeasurement embarque
  // IdentitySupport : l'identifiant publicitaire peut être associé si l'ATT
  // est accepté, d'où `anonymous: false`. Données locales : meta_store,
  // run_store, settings_store, review_store (SharedPreferences).
  // Hold Fire 3.0.0 — relu le 29 novembre 2026 : portage Unity 6 dans
  // ~/StudioProjects/Multistore/Hold_fire/unity, fusionné sur `main` (commit
  // 33f8490, bundleVersion 3.0.0, Android 9). `Packages/manifest.json` : AdMob
  // 11.6.0, adaptateurs Unity Ads 3.22.0 et Liftoff 5.7.10, Firebase Analytics
  // et Crashlytics 14.1.0, notifications mobiles ; aucun achat intégré.
  // `Services/AdMobAdLoader.cs` + `Core/Systems/Ads.cs` : ATT au premier écran,
  // puis UMP et démarrage d'AdMob, retenus pour un nouveau joueur jusqu'à la
  // fin de la partie guidée (`Ads.Hold`) ; aucune annonce si `CanRequestAds()`
  // est faux ; toujours ni `ShowPrivacyOptionsForm` ni `RequestConfiguration`.
  // Cadence (`Core/Sim/GameSession.cs`) : interstitiel toutes les 5 vagues
  // repoussées à partir de la 4e partie, 60 s au moins après un autre
  // plein écran, jeu en pause (`AdBreak`) ; interstitiel au retour à l'accueil
  // toutes les 2 parties, 4 min au moins d'écart. Vidéos : `AdSlot.EndOfRun`
  // et `Revive`. Unity Ads et Liftoff passent dans `ads.notes` : le relais du
  // consentement n'est pas fait par le code. `Services/
  // FirebaseAnalyticsService.cs` : collecte active, sans réglage (événements
  // de `Core/Systems/Telemetry.cs`). `Services/NotificationsService.cs` :
  // rappels locaux, autorisation demandée après la première partie achevée.
  // Sauvegarde : un fichier JSON dans persistentDataPath (`Persistence/`).
  // `ProjectSettings.asset` : `submitAnalytics: 1`.
  holdfire: {
    platforms: ['iOS', 'Android'],
    localData: [
      {
        fr: 'record (vague la plus haute atteinte)',
        en: 'best score (highest wave reached)',
      },
      {
        fr: 'fragments, modules permanents et progression entre les parties (atelier, grade, record de la Nuit des Néons)',
        en: 'fragments, permanent modules and progress between runs (workshop, grade, Neon Night best)',
      },
      {
        fr: 'caisse et objectif du jour, série de jours, mécaniques découvertes et apparences de tourelles',
        en: 'daily crate and objective, day streak, mechanics discovered and turret looks',
      },
      {
        fr: 'partie en cours, pour la reprendre après une interruption',
        en: 'the run in progress, so it can be resumed after an interruption',
      },
      {
        fr: 'réglages (langue, son, musique, vibrations)',
        en: 'settings (language, sound, music, vibration)',
      },
      {
        fr: "nombre de parties terminées, date de la dernière demande d'avis et réponse à la proposition de rappels, pour ne pas les répéter",
        en: 'number of finished runs, date of the last review request and answer to the reminder offer, so they are not repeated',
      },
    ],
    ads: {
      network: 'Google AdMob',
      formats: ['interstitial', 'rewarded'],
      ump: true,
      att: true,
      umpReopen: false,
      familyContent: false,
      notes: [
        {
          fr: "Le jeu intègre aussi, par la médiation AdMob, les SDK Unity Ads (Unity Technologies) et Liftoff Monetize (Vungle). Pour les enchères et les annonces qu'ils diffusent, ils peuvent traiter l'adresse IP, des informations sur l'appareil, des identifiants publicitaires ou liés à l'application et les interactions avec les annonces. Leurs politiques, où vous pouvez aussi exercer vos droits : https://unity.com/legal/game-player-and-app-user-privacy-policy et https://liftoff.ai/privacy-policy/",
          en: 'Through AdMob mediation, the game also includes the Unity Ads (Unity Technologies) and Liftoff Monetize (Vungle) SDKs. For auctions and the ads they serve, they may process IP address, device information, advertising or app-related identifiers and interactions with ads. Their policies, under which you can also exercise your rights: https://unity.com/legal/game-player-and-app-user-privacy-policy and https://liftoff.ai/privacy-policy/',
        },
      ],
    },
    purchases: [],
    analytics: {
      vendors: ['Firebase Analytics', 'Firebase Crashlytics'],
      optOut: false,
      anonymous: false,
      purpose: {
        fr: "mesurer le déroulement des parties (vague et secteur atteints, victoire ou défaite, sursis utilisé, fragments gagnés, cartes et pactes choisis, modules achetés, caisse et objectif du jour, publicités proposées) afin d'équilibrer la difficulté, et recevoir les rapports de plantage pour corriger les erreurs. Ces mesures ne contiennent ni nom ni contenu personnel ; Firebase y associe toutefois un identifiant d'installation, et l'identifiant publicitaire de l'appareil — sur iPhone, seulement si vous avez accepté la demande de suivi. Elles ne se désactivent pas depuis le jeu",
        en: 'measure how runs unfold (wave and sector reached, victory or defeat, revive used, fragments earned, cards and pacts chosen, modules bought, daily crate and objective, ads offered) so as to balance the difficulty, and receive crash reports to fix errors. These measurements contain no name or personal content; Firebase does however attach an installation identifier, and the device advertising identifier — on iPhone, only if you accepted the tracking request. They cannot be switched off from within the game',
      },
    },
    network: {
      purpose: {
        fr: "le chargement des publicités (Google et, par la médiation, Unity Ads et Liftoff) et de leur écran de consentement, puis l'envoi des statistiques de partie et des rapports de plantage à Firebase. Le jeu lui-même se joue hors ligne",
        en: 'loading ads (Google and, through mediation, Unity Ads and Liftoff) and their consent form, then sending run statistics and crash reports to Firebase. The game itself plays offline',
      },
    },
    accounts: null,
    forChildren: false,
    updated: '2026-11-29',
    notes: [
      {
        fr: "Hold Fire est gratuit grâce à la publicité, et aucun achat intégré ne la retire. À partir de la quatrième partie, un interstitiel peut s'afficher toutes les cinq vagues repoussées, entre deux vagues : le jeu est alors mis en pause, et l'annonce n'interrompt jamais une vague en cours. Un autre peut s'afficher en revenant à l'accueil, après une fin de partie ou un abandon depuis la pause, au plus une fois toutes les deux parties et jamais moins de quatre minutes après une autre annonce. Les deux vidéos récompensées — le sursis, qui permet de reprendre la vague, et le doublement des fragments en fin de partie — ne se lancent que si vous appuyez vous-même sur leur bouton.",
        en: 'Hold Fire is free thanks to advertising, and no in-app purchase removes it. From the fourth run on, an interstitial may appear every five waves held, between two waves: the game is then paused, and the ad never interrupts a wave in progress. Another may appear when you return to the home screen, after a run ends or when you quit from the pause menu, at most once every two runs and never less than four minutes after another ad. The two rewarded videos — the revive, which lets you resume the wave, and doubling your fragments at the end of a run — only start if you tap their button yourself.',
      },
      {
        fr: "Sur iPhone, la demande de suivi (ATT) est présentée au lancement. L'écran de consentement publicitaire (UMP) vient ensuite, avant tout chargement d'annonce ; pour un nouveau joueur, il attend la fin de la partie guidée. Un refus ne bloque jamais le jeu : les publicités restent affichées, sans personnalisation.",
        en: 'On iPhone, the tracking request (ATT) is shown at launch. The advertising consent form (UMP) comes next, before any ad is loaded; for a new player, it waits until the guided first run is over. Declining never blocks the game: ads are still shown, without personalisation.',
      },
      {
        fr: "Les rappels sont des notifications locales, programmées par l'appareil sans serveur ; l'autorisation n'est demandée qu'une fois, après votre première partie achevée, et se retire dans les réglages du téléphone.",
        en: 'Reminders are local notifications, scheduled by the device with no server; permission is only asked once, after your first finished run, and can be withdrawn in the phone settings.',
      },
      {
        fr: "Depuis la version 3.0, le jeu est construit avec le moteur Unity, qui peut transmettre à Unity Technologies des informations techniques sur l'appareil et l'application (modèle, système, identifiant d'installation, adresse IP). Leur traitement est décrit dans la politique d'Unity : https://unity.com/legal/game-player-and-app-user-privacy-policy",
        en: 'Since version 3.0, the game is built with the Unity engine, which may send Unity Technologies technical information about the device and the app (model, operating system, installation identifier, IP address). Its processing is described in Unity’s policy: https://unity.com/legal/game-player-and-app-user-privacy-policy',
      },
    ],
  },

  // Le Sudoku du jour 2.0 — relu le 19 novembre 2026 dans
  // ~/StudioProjects/Multistore/sudoku/unity (Unity 6, remplace l'app Flutter
  // 1.3.1, `com.appcraft31.dailysudoku`, iOS et Android).
  // `App/Services/Native/AdMobLoader.cs` : interstitiel et vidéo récompensée
  // (indice), pas de bannière ni de médiation ; ATT d'abord, puis UMP seulement
  // si le suivi n'est pas refusé, sinon annonces non personnalisées (`npa=1`) ;
  // Paramètres → « Choix publicitaires » rouvre le formulaire
  // (`ShowPrivacyOptionsForm`, d'où `umpReopen: true`), ligne visible seulement
  // si UMP l'exige (EEE, Royaume-Uni, Suisse) ; aucun réglage de contenu familial. Achat `…noads` (Unity IAP) : plus d'annonce, l'indice est
  // accordé sans vidéo. `FirebaseAnalyticsBackend.cs` : Firebase Analytics,
  // collecte active dans les versions publiées, sans interrupteur ; propriété
  // `groupe_rappel`. `UgsOnlineBackend.cs` : session anonyme Unity
  // Authentication, nom généré par UGS et modifiable (Paramètres, Classements),
  // Cloud Code `level-submit`, `levels-board`, `daily-*` (Tools/ugs/README.md) :
  // classements `levels_total` et `daily`, Cloud Save protégé `levels_state` et
  // `daily_state`, Remote Config. Rappels : notifications locales. Widget iOS :
  // calcul du défi sur l'appareil, sans échange.
  // 9 décembre 2026 : médiation AdMob → Liftoff Monetize (SDK VungleAds) ajoutée
  // puis, le même jour, Unity Ads (Unity Technologies), décrit dans la même note.
  // à l'app. Décrite dans `ads.notes`, comme pour Binero ou Zellige, et non dans
  // `mediation` : le relais du consentement n'a pas été vérifié dans le code.
  sudoku: {
    platforms: ['iOS', 'Android'],
    localData: [
      {
        fr: 'partie en cours, niveau atteint, historique et total des niveaux réussis, stock d’indices',
        en: 'game in progress, level reached, history and total of the levels completed, hint stock',
        es: 'partida en curso, nivel alcanzado, historial y total de niveles superados, reserva de pistas',
        de: 'laufende Partie, erreichtes Level, Verlauf und Summe der geschafften Level, Hinweisvorrat',
        ja: '進行中のゲーム、到達したレベル、クリアしたレベルの履歴と合計、ヒントの残り',
        ko: '진행 중인 게임, 도달한 레벨, 완료한 레벨의 기록과 합계, 힌트 보유량',
      },
      {
        fr: 'carnet de tampons, défis du jour résolus, séries, rangs et statistiques',
        en: 'stamp book, daily challenges solved, streaks, ranks and statistics',
        es: 'cuaderno de sellos, retos diarios resueltos, rachas, rangos y estadísticas',
        de: 'Stempelheft, gelöste Tagesrätsel, Serien, Ränge und Statistiken',
        ja: 'スタンプ帳、解いたデイリーチャレンジ、連続記録、ランク、統計',
        ko: '도장 수첩, 푼 오늘의 도전, 연속 기록, 등급, 통계',
      },
      {
        fr: 'réglages (son, mode de saisie, heure du rappel), visite guidée et achat « Sans publicité »',
        en: 'settings (sound, input mode, reminder time), guided tour and the “No ads” purchase',
        es: 'ajustes (sonido, modo de entrada, hora del recordatorio), visita guiada y la compra «Sin anuncios»',
        de: 'Einstellungen (Ton, Eingabemodus, Uhrzeit der Erinnerung), Einführung und der Kauf „Ohne Werbung“',
        ja: '設定（サウンド、入力方法、リマインダーの時刻）、ガイドツアー、「広告なし」の購入',
        ko: '설정(소리, 입력 방식, 알림 시간), 둘러보기, «광고 없음» 구매',
      },
    ],
    ads: {
      network: 'Google AdMob',
      formats: ['interstitial', 'rewarded'],
      ump: true,
      att: true,
      umpReopen: true,
      removedBy: 'Sans publicité',
      familyContent: false,
      notes: [
        {
          fr: "Sur iPhone, la demande de suivi d'Apple est présentée en premier. Si vous la refusez, l'écran de consentement publicitaire n'est pas affiché : les annonces sont alors demandées sans personnalisation. La vidéo récompensée ne se lance que si vous la choisissez pour obtenir un indice. Dans les Paramètres du jeu, « Choix publicitaires » rouvre l'écran de consentement ; cette ligne n'apparaît que dans les pays où ce consentement est exigé (Espace économique européen, Royaume-Uni, Suisse).",
          en: 'On iPhone, Apple’s tracking request is shown first. If you decline it, the advertising consent form is not shown: ads are then requested without personalisation. The rewarded video only starts if you choose it to get a hint. In the game’s Settings, “Ad choices” reopens the consent form; this line only appears in the countries where that consent is required (European Economic Area, United Kingdom, Switzerland).',
          es: 'En iPhone se muestra primero la solicitud de seguimiento de Apple. Si la rechazas, no aparece la pantalla de consentimiento publicitario: los anuncios se piden entonces sin personalización. El vídeo con recompensa solo se inicia si lo eliges para obtener una pista. En los Ajustes del juego, «Preferencias de anuncios» vuelve a abrir la pantalla de consentimiento; esta opción solo aparece en los países donde se exige ese consentimiento (Espacio Económico Europeo, Reino Unido, Suiza).',
          de: 'Auf dem iPhone wird zuerst Apples Tracking-Anfrage angezeigt. Lehnst du sie ab, erscheint das Werbe-Einwilligungsformular nicht: Die Anzeigen werden dann ohne Personalisierung angefordert. Das Belohnungsvideo startet nur, wenn du es wählst, um einen Hinweis zu erhalten. In den Einstellungen des Spiels öffnet „Werbeeinstellungen“ das Einwilligungsformular erneut; dieser Eintrag erscheint nur in Ländern, in denen diese Einwilligung erforderlich ist (Europäischer Wirtschaftsraum, Vereinigtes Königreich, Schweiz).',
          ja: 'iPhoneでは、まずAppleのトラッキング許可のリクエストが表示されます。これを拒否すると広告の同意画面は表示されず、広告はパーソナライズなしで配信されます。リワード動画は、ヒントを得るためにあなたが選んだときだけ再生されます。 ゲームの「設定」にある「広告の設定」から同意画面をもう一度開けます。この項目は、同意が必要な国（欧州経済領域、英国、スイス）でのみ表示されます。',
          ko: 'iPhone에서는 Apple의 추적 요청이 먼저 표시됩니다. 이를 거부하면 광고 동의 화면은 표시되지 않고, 광고는 개인 맞춤 없이 요청됩니다. 보상형 동영상은 힌트를 얻기 위해 직접 선택할 때만 재생됩니다. 게임의 설정에서 «광고 설정»을 누르면 동의 화면이 다시 열립니다. 이 항목은 동의가 필요한 국가(유럽 경제 지역, 영국, 스위스)에서만 표시됩니다.',
        },
        {
          fr: "Le jeu intègre aussi, par la médiation AdMob, les SDK Unity Ads (Unity Technologies) et Liftoff Monetize (Vungle). Pour les enchères et les annonces qu'ils diffusent, ils peuvent traiter l'adresse IP, des informations sur l'appareil, des identifiants publicitaires ou liés à l'application et les interactions avec les annonces. Leurs politiques, où vous pouvez aussi exercer vos droits : https://unity.com/legal/game-player-and-app-user-privacy-policy et https://liftoff.ai/privacy-policy/",
          en: 'Through AdMob mediation, the game also includes the Unity Ads (Unity Technologies) and Liftoff Monetize (Vungle) SDKs. For auctions and the ads they serve, they may process IP address, device information, advertising or app-related identifiers and interactions with ads. Their policies, under which you can also exercise your rights: https://unity.com/legal/game-player-and-app-user-privacy-policy and https://liftoff.ai/privacy-policy/',
          es: "Mediante la mediación de AdMob, el juego también integra los SDK de Unity Ads (Unity Technologies) y Liftoff Monetize (Vungle). Para las subastas y los anuncios que sirven, pueden tratar la dirección IP, información sobre el dispositivo, identificadores publicitarios o vinculados a la aplicación y las interacciones con los anuncios. Sus políticas, donde también puedes ejercer tus derechos: https://unity.com/legal/game-player-and-app-user-privacy-policy y https://liftoff.ai/privacy-policy/",
          de: "Über die AdMob-Mediation enthält das Spiel außerdem die SDKs von Unity Ads (Unity Technologies) und Liftoff Monetize (Vungle). Für Auktionen und die von ihnen ausgelieferte Werbung können sie die IP-Adresse, Geräteinformationen, Werbe- oder App-bezogene Kennungen und Interaktionen mit Anzeigen verarbeiten. Ihre Datenschutzerklärungen, in denen du auch deine Rechte ausüben kannst: https://unity.com/legal/game-player-and-app-user-privacy-policy und https://liftoff.ai/privacy-policy/",
          ja: "AdMobメディエーションを通じて、Unity Ads（Unity Technologies）とLiftoff Monetize（Vungle）のSDKも組み込まれています。これらはオークションと配信する広告のために、IPアドレス、端末に関する情報、広告識別子やアプリに関連する識別子、広告とのやり取りを処理することがあります。各社のポリシー（権利の行使もこちらから可能です）：https://unity.com/legal/game-player-and-app-user-privacy-policy および https://liftoff.ai/privacy-policy/",
          ko: "AdMob 미디에이션을 통해 Unity Ads(Unity Technologies)와 Liftoff Monetize(Vungle) SDK도 포함되어 있습니다. 이들은 입찰과 게재하는 광고를 위해 IP 주소, 기기 정보, 광고 식별자나 앱 관련 식별자, 광고와의 상호작용을 처리할 수 있습니다. 각 사의 정책(권리 행사도 가능): https://unity.com/legal/game-player-and-app-user-privacy-policy 및 https://liftoff.ai/privacy-policy/",
        },
      ],
    },
    purchases: [
      {
        kind: 'non-consumable',
        what: {
          fr: 'le retrait de la publicité (« Sans publicité ») ; les indices sont alors accordés sans vidéo',
          en: 'the removal of ads (“No ads”); hints are then granted without a video',
          es: 'la eliminación de los anuncios («Sin anuncios»); las pistas se conceden entonces sin vídeo',
          de: 'das Entfernen der Werbung („Ohne Werbung“); Hinweise gibt es dann ohne Video',
          ja: '広告の削除（「広告なし」）。以後、ヒントは動画なしで受け取れます',
          ko: '광고 제거(«광고 없음»). 이후 힌트는 동영상 없이 받을 수 있습니다',
        },
        productId: 'com.appcraft31.dailysudoku.noads',
      },
    ],
    analytics: {
      vendors: ['Firebase Analytics'],
      optOut: false,
      anonymous: false,
      purpose: {
        fr: "comprendre comment le jeu est joué et l'améliorer : niveaux et défis du jour commencés, réussis, perdus ou quittés (type de grille, difficulté, durée, erreurs, indices, score, rang), indices utilisés ou obtenus, classements consultés, rappels proposés et acceptés, publicités proposées et vues, demandes d'avis, ouvertures depuis un rappel ou un lien, ainsi que les données automatiques de Firebase (identifiant d'instance de l'application, modèle et système de l'appareil, version du jeu, pays, langue, sessions). L'identifiant publicitaire de l'appareil peut y être associé — sur iPhone, seulement si vous avez accepté la demande de suivi. Ces mesures ne se désactivent pas depuis le jeu",
        en: 'understand how the game is played and improve it: levels and daily challenges started, completed, lost or abandoned (grid type, difficulty, duration, mistakes, hints, score, rank), hints used or earned, leaderboards viewed, reminders offered and accepted, ads offered and watched, review requests, launches from a reminder or a link, along with Firebase’s automatic data (app instance identifier, device model and operating system, game version, country, language, sessions). The device advertising identifier may be associated with them — on iPhone, only if you accepted the tracking request. These measurements cannot be switched off from within the game',
        es: 'entender cómo se juega y mejorar el juego: niveles y retos diarios empezados, superados, perdidos o abandonados (tipo de cuadrícula, dificultad, duración, errores, pistas, puntuación, puesto), pistas usadas u obtenidas, clasificaciones consultadas, recordatorios ofrecidos y aceptados, anuncios ofrecidos y vistos, solicitudes de valoración, aperturas desde un recordatorio o un enlace, junto con los datos automáticos de Firebase (identificador de instancia de la aplicación, modelo y sistema del dispositivo, versión del juego, país, idioma, sesiones). Puede asociarse el identificador publicitario del dispositivo; en iPhone, solo si aceptaste la solicitud de seguimiento. Estas mediciones no se pueden desactivar desde el juego',
        de: 'zu verstehen, wie das Spiel gespielt wird, und es zu verbessern: begonnene, geschaffte, verlorene oder abgebrochene Level und Tagesrätsel (Rätseltyp, Schwierigkeit, Dauer, Fehler, Hinweise, Punktzahl, Platz), genutzte oder erhaltene Hinweise, aufgerufene Bestenlisten, angebotene und angenommene Erinnerungen, angebotene und angesehene Werbung, Bewertungsanfragen, Starts über eine Erinnerung oder einen Link, dazu die automatischen Daten von Firebase (App-Instanz-ID, Gerätemodell und Betriebssystem, Spielversion, Land, Sprache, Sitzungen). Die Werbe-ID des Geräts kann damit verknüpft werden — auf dem iPhone nur, wenn du der Tracking-Anfrage zugestimmt hast. Diese Messungen lassen sich im Spiel nicht abschalten',
        ja: 'レベルやデイリーチャレンジの開始・クリア・失敗・中断（パズルの種類、難易度、時間、ミス、ヒント、スコア、順位）、ヒントの使用と獲得、ランキングの閲覧、リマインダーの提案と承諾、広告の提案と視聴、レビューの依頼、リマインダーやリンクからの起動を、Firebaseが自動で集めるデータ（アプリのインスタンスID、端末のモデルとOS、ゲームのバージョン、国、言語、セッション）とあわせて計測し、ゲームの遊ばれ方を理解して改善する。端末の広告IDが結びつけられる場合があり、iPhoneではトラッキングを許可した場合に限られる。この計測はゲーム内から無効にできない',
        ko: '레벨과 오늘의 도전의 시작·완료·실패·중단(퍼즐 종류, 난이도, 시간, 실수, 힌트, 점수, 순위), 힌트 사용과 획득, 순위표 조회, 알림 제안과 수락, 광고 제안과 시청, 리뷰 요청, 알림이나 링크를 통한 실행을 Firebase가 자동으로 모으는 데이터(앱 인스턴스 식별자, 기기 모델과 운영체제, 게임 버전, 국가, 언어, 세션)와 함께 측정해 게임이 어떻게 플레이되는지 이해하고 개선하기. 기기의 광고 식별자가 연결될 수 있으며, iPhone에서는 추적을 허용한 경우에만 해당합니다. 이 측정은 게임 안에서 끌 수 없습니다',
      },
    },
    network: {
      purpose: {
        fr: "le chargement des publicités et de leur écran de consentement, l'envoi des statistiques d'usage à Firebase, la vérification des achats par l'App Store ou Google Play, ainsi que les classements et le défi du jour classé (Unity Gaming Services). Aucun autre serveur n'est contacté. Les grilles sont générées sur l'appareil et se jouent hors ligne : sans connexion, seuls les classements sont indisponibles, et vos résultats sont envoyés au retour du réseau",
        en: 'loading ads and their consent form, sending usage statistics to Firebase, verifying purchases with the App Store or Google Play, and for the leaderboards and the ranked daily challenge (Unity Gaming Services). No other server is contacted. Grids are generated on the device and can be played offline: without a connection only the leaderboards are unavailable, and your results are sent once the network is back',
        es: 'cargar los anuncios y su pantalla de consentimiento, enviar las estadísticas de uso a Firebase, verificar las compras con App Store o Google Play, así como las clasificaciones y el reto diario clasificado (Unity Gaming Services). No se contacta con ningún otro servidor. Las cuadrículas se generan en el dispositivo y se juegan sin conexión: sin red solo dejan de estar disponibles las clasificaciones, y tus resultados se envían cuando vuelve la conexión',
        de: 'das Laden der Werbung und ihres Einwilligungsformulars, das Senden von Nutzungsstatistiken an Firebase, die Prüfung der Käufe über den App Store oder Google Play sowie für die Bestenlisten und das gewertete Tagesrätsel (Unity Gaming Services). Kein anderer Server wird kontaktiert. Die Rätsel werden auf dem Gerät erzeugt und laufen offline: Ohne Verbindung sind nur die Bestenlisten nicht verfügbar, und deine Ergebnisse werden gesendet, sobald das Netz zurück ist',
        ja: '広告とその同意画面の読み込み、Firebaseへの利用統計の送信、App StoreまたはGoogle Playによる購入の確認、そしてランキングと順位のつくデイリーチャレンジ（Unity Gaming Services）。それ以外のサーバーには接続しません。パズルは端末上で生成され、オフラインでも遊べます。接続がないときに使えないのはランキングだけで、結果はネットワークが戻ったときに送信されます',
        ko: '광고와 동의 화면 불러오기, Firebase로 사용 통계 전송, App Store 또는 Google Play를 통한 구매 확인, 그리고 순위표와 순위가 매겨지는 오늘의 도전(Unity Gaming Services). 그 밖의 서버에는 접속하지 않습니다. 퍼즐은 기기에서 만들어지고 오프라인으로도 할 수 있으며, 연결이 없으면 순위표만 이용할 수 없고 결과는 네트워크가 돌아오면 전송됩니다',
      },
    },
    accounts: {
      service: 'Unity Gaming Services',
      what: 'les classements et le défi du jour',
      bodyTitle: 'service',
      body: [
        {
          fr: "Le Sudoku du jour ne vous demande ni compte, ni adresse e-mail, ni numéro de téléphone. Pour les classements et le défi du jour, le jeu ouvre une session anonyme auprès de Unity Gaming Services, un service de Unity Technologies : un identifiant de joueur créé automatiquement, sans lien avec votre identité. L'appareil garde le jeton de cette session pour vous reconnaître d'une partie à l'autre.",
          en: 'Le Sudoku du jour never asks for an account, an email address or a phone number. For the leaderboards and the daily challenge, the game opens an anonymous session with Unity Gaming Services, a Unity Technologies service: a player identifier created automatically, with no link to your identity. The device keeps this session’s token so you are recognised from one game to the next.',
          es: 'Le Sudoku du jour nunca te pide una cuenta, una dirección de correo ni un número de teléfono. Para las clasificaciones y el reto diario, el juego abre una sesión anónima en Unity Gaming Services, un servicio de Unity Technologies: un identificador de jugador creado automáticamente, sin relación con tu identidad. El dispositivo guarda el token de esa sesión para reconocerte de una partida a otra.',
          de: 'Le Sudoku du jour verlangt weder ein Konto noch eine E-Mail-Adresse oder Telefonnummer. Für die Bestenlisten und das Tagesrätsel eröffnet das Spiel eine anonyme Sitzung bei Unity Gaming Services, einem Dienst von Unity Technologies: eine automatisch erzeugte Spieler-ID ohne Bezug zu deiner Identität. Das Gerät speichert das Token dieser Sitzung, damit du von Partie zu Partie wiedererkannt wirst.',
          ja: 'Le Sudoku du jourがアカウント、メールアドレス、電話番号を求めることはありません。ランキングとデイリーチャレンジのために、ゲームはUnity Technologiesのサービス、Unity Gaming Servicesで匿名のセッションを開きます。自動で作られるプレイヤーIDで、あなたの身元とは結びついていません。端末はこのセッションのトークンを保存し、ゲームをまたいであなたを識別します。',
          ko: 'Le Sudoku du jour는 계정, 이메일 주소, 전화번호를 요구하지 않습니다. 순위표와 오늘의 도전을 위해 게임은 Unity Technologies의 서비스인 Unity Gaming Services에 익명 세션을 엽니다. 자동으로 만들어지는 플레이어 식별자로, 당신의 신원과 연결되어 있지 않습니다. 기기는 게임이 바뀌어도 당신을 알아볼 수 있도록 이 세션의 토큰을 보관합니다.',
        },
        {
          fr: "Sont transmis à Unity et visibles des autres joueurs, dans les classements : votre nom de joueur (tiré au hasard par Unity, modifiable dans les Paramètres ou depuis les classements), le total des points de vos niveaux réussis et votre score au défi du jour. Pour calculer et vérifier chaque score, le jeu envoie aussi, pour chaque niveau ou défi réussi : son numéro ou sa date, la difficulté, la durée, le nombre d'erreurs et d'indices, et l'heure de début de la partie. Le serveur garde le dernier niveau compté, votre total et vos résultats des dix derniers défis, pour qu'un score ne soit jamais compté deux fois et que les indices gagnés au classement ne soient versés qu'une fois.",
          en: 'Sent to Unity and visible to other players, in the leaderboards: your player name (picked at random by Unity, editable in Settings or from the leaderboards), the points total of the levels you have completed and your daily challenge score. To calculate and check each score, the game also sends, for every level or challenge completed: its number or date, the difficulty, the duration, the number of mistakes and hints, and the time the game started. The server keeps the last level counted, your total and your results for the last ten challenges, so that a score is never counted twice and hints earned in the rankings are paid only once.',
          es: 'Se envían a Unity y son visibles para los demás jugadores, en las clasificaciones: tu nombre de jugador (elegido al azar por Unity, modificable en Ajustes o desde las clasificaciones), el total de puntos de los niveles superados y tu puntuación en el reto diario. Para calcular y verificar cada puntuación, el juego envía también, por cada nivel o reto superado: su número o su fecha, la dificultad, la duración, el número de errores y de pistas, y la hora de inicio de la partida. El servidor guarda el último nivel contado, tu total y tus resultados de los diez últimos retos, para que una puntuación nunca se cuente dos veces y las pistas ganadas en la clasificación solo se entreguen una vez.',
          de: 'An Unity übermittelt und für andere Spieler in den Bestenlisten sichtbar sind: dein Spielername (von Unity zufällig gewählt, in den Einstellungen oder in den Bestenlisten änderbar), die Punktesumme deiner geschafften Level und deine Punktzahl beim Tagesrätsel. Um jede Punktzahl zu berechnen und zu prüfen, sendet das Spiel außerdem für jedes geschaffte Level oder Rätsel: dessen Nummer oder Datum, die Schwierigkeit, die Dauer, die Anzahl der Fehler und Hinweise und die Startzeit der Partie. Der Server speichert das zuletzt gezählte Level, deine Summe und deine Ergebnisse der letzten zehn Rätsel, damit keine Punktzahl doppelt zählt und in der Rangliste gewonnene Hinweise nur einmal ausgezahlt werden.',
          ja: 'Unityに送られ、ランキングでほかのプレイヤーに表示されるのは、プレイヤー名（Unityが無作為に選び、設定またはランキング画面から変更可能）、クリアしたレベルの合計ポイント、デイリーチャレンジのスコアです。スコアを計算・確認するため、ゲームはクリアしたレベルやチャレンジごとに、その番号または日付、難易度、所要時間、ミスとヒントの数、ゲームの開始時刻も送信します。サーバーは、同じスコアが二重に数えられず、ランキングで得たヒントが一度だけ付与されるよう、最後に数えたレベル、合計、直近10回のチャレンジの結果を保存します。',
          ko: 'Unity로 전송되어 순위표에서 다른 플레이어에게 보이는 것은 플레이어 이름(Unity가 무작위로 정하며 설정이나 순위표에서 변경 가능), 완료한 레벨의 총점, 오늘의 도전 점수입니다. 점수를 계산하고 확인하기 위해 게임은 완료한 레벨이나 도전마다 그 번호 또는 날짜, 난이도, 소요 시간, 실수와 힌트 횟수, 게임 시작 시각도 보냅니다. 서버는 점수가 두 번 계산되지 않고 순위로 얻은 힌트가 한 번만 지급되도록 마지막으로 계산한 레벨, 총점, 최근 10번의 도전 결과를 보관합니다.',
        },
        {
          fr: "Ces données servent uniquement au fonctionnement du jeu et sont traitées par Unity Technologies pour le compte du studio (politique de Unity : https://unity.com/legal/game-player-and-app-user-privacy-policy). Pour faire supprimer vos données en ligne (nom de joueur, scores, résultats des défis), écrivez-nous en indiquant votre nom de joueur : elles seront effacées sous 30 jours.",
          en: 'This data is used solely to run the game and is processed by Unity Technologies on the studio’s behalf (Unity’s policy: https://unity.com/legal/game-player-and-app-user-privacy-policy). To have your online data deleted (player name, scores, challenge results), write to us with your player name: it will be erased within 30 days.',
          es: 'Estos datos solo sirven para el funcionamiento del juego y los trata Unity Technologies por cuenta del estudio (política de Unity: https://unity.com/legal/game-player-and-app-user-privacy-policy). Para que borremos tus datos en línea (nombre de jugador, puntuaciones, resultados de los retos), escríbenos indicando tu nombre de jugador: se eliminarán en un plazo de 30 días.',
          de: 'Diese Daten dienen ausschließlich dem Betrieb des Spiels und werden von Unity Technologies im Auftrag des Studios verarbeitet (Datenschutzrichtlinie von Unity: https://unity.com/legal/game-player-and-app-user-privacy-policy). Wenn deine Online-Daten (Spielername, Punktzahlen, Rätselergebnisse) gelöscht werden sollen, schreib uns mit deinem Spielernamen: Sie werden innerhalb von 30 Tagen gelöscht.',
          ja: 'これらのデータはゲームの動作のためだけに使われ、スタジオに代わってUnity Technologiesが処理します（Unityのポリシー：https://unity.com/legal/game-player-and-app-user-privacy-policy）。オンラインのデータ（プレイヤー名、スコア、チャレンジの結果）の削除を希望する場合は、プレイヤー名を添えてご連絡ください。30日以内に削除します。',
          ko: '이 데이터는 게임 운영에만 사용되며, 스튜디오를 대신해 Unity Technologies가 처리합니다(Unity 정책: https://unity.com/legal/game-player-and-app-user-privacy-policy). 온라인 데이터(플레이어 이름, 점수, 도전 결과) 삭제를 원하시면 플레이어 이름을 적어 연락해 주세요. 30일 이내에 삭제됩니다.',
        },
      ],
    },
    forChildren: false,
    updated: '2026-12-09',
    notes: [
      {
        fr: "Pour les classements, l'appareil garde aussi le jeton de session, l'identifiant de joueur anonyme, votre nom de joueur et, tant que la connexion manque, les résultats qui attendent d'être envoyés : ceux-là partent vers Unity Gaming Services, comme décrit à la rubrique « Comptes et services de jeu ».",
        en: 'For the leaderboards, the device also keeps the session token, the anonymous player identifier, your player name and, while there is no connection, the results waiting to be sent: these go to Unity Gaming Services, as described under “Accounts and game services”.',
        es: 'Para las clasificaciones, el dispositivo guarda también el token de sesión, el identificador de jugador anónimo, tu nombre de jugador y, mientras no hay conexión, los resultados pendientes de envío: estos se envían a Unity Gaming Services, como se describe en el apartado «Cuentas y servicios de juego».',
        de: 'Für die Bestenlisten speichert das Gerät außerdem das Sitzungstoken, die anonyme Spieler-ID, deinen Spielernamen und, solange keine Verbindung besteht, die noch zu sendenden Ergebnisse: Diese gehen an Unity Gaming Services, wie im Abschnitt „Konten und Spieldienste“ beschrieben.',
        ja: 'ランキングのために、端末はセッショントークン、匿名のプレイヤーID、プレイヤー名、そして接続がないあいだは送信待ちの結果も保存します。これらは「アカウントとゲームサービス」の項で説明するとおり、Unity Gaming Servicesに送られます。',
        ko: '순위표를 위해 기기는 세션 토큰, 익명 플레이어 식별자, 플레이어 이름, 그리고 연결이 없는 동안에는 전송을 기다리는 결과도 보관합니다. 이것들은 «계정과 게임 서비스» 항목에서 설명하듯 Unity Gaming Services로 전송됩니다.',
      },
      {
        fr: "Les grilles, y compris celle du défi du jour, sont générées sur votre appareil ; le widget iPhone calcule lui aussi le défi sans rien échanger. Les rappels sont des notifications programmées sur l'appareil, sans serveur. Le Sudoku du jour n'a accès ni à vos contacts, ni à vos photos, ni au micro, ni à la caméra, ni à votre position, et nous ne vendons pas vos données.",
        en: 'Grids, including the daily challenge, are generated on your device; the iPhone widget also works out the challenge without exchanging anything. Reminders are notifications scheduled on the device, with no server. Le Sudoku du jour has no access to your contacts, photos, microphone, camera or location, and we do not sell your data.',
        es: 'Las cuadrículas, incluida la del reto diario, se generan en tu dispositivo; el widget del iPhone también calcula el reto sin intercambiar nada. Los recordatorios son notificaciones programadas en el dispositivo, sin servidor. Le Sudoku du jour no tiene acceso a tus contactos, fotos, micrófono, cámara ni a tu ubicación, y no vendemos tus datos.',
        de: 'Die Rätsel, auch das Tagesrätsel, werden auf deinem Gerät erzeugt; auch das iPhone-Widget berechnet das Rätsel, ohne etwas auszutauschen. Erinnerungen sind auf dem Gerät geplante Benachrichtigungen, ohne Server. Le Sudoku du jour hat keinen Zugriff auf deine Kontakte, Fotos, dein Mikrofon, deine Kamera oder deinen Standort, und wir verkaufen deine Daten nicht.',
        ja: 'デイリーチャレンジを含むパズルはすべて端末上で生成され、iPhoneのウィジェットも何も通信せずにチャレンジを計算します。リマインダーは端末上で予約される通知で、サーバーは使いません。Le Sudoku du jourは連絡先、写真、マイク、カメラ、位置情報にアクセスせず、私たちがあなたのデータを販売することもありません。',
        ko: '오늘의 도전을 포함한 퍼즐은 모두 기기에서 만들어지며, iPhone 위젯도 아무것도 주고받지 않고 도전을 계산합니다. 알림은 기기에 예약되는 알림으로, 서버를 쓰지 않습니다. Le Sudoku du jour는 연락처, 사진, 마이크, 카메라, 위치에 접근하지 않으며, 저희는 당신의 데이터를 판매하지 않습니다.',
      },
    ],
  },

  // tenGO 4.0 (Unity) — lu dans ~/StudioProjects/Multistore/tenGO/unity le
  // 12 novembre 2026. Symboles TENGO_ADMOB, TENGO_FIREBASE et TENGO_IAP posés
  // pour iOS et Android (ProjectSettings) ; câblage dans App/RealServices.cs.
  tengo: {
    platforms: ['iOS', 'Android'],
    localData: [
      { fr: 'partie en cours, meilleurs scores et records par mode (vos scores sont aussi envoyés aux classements, voir « Comptes et services de jeu »)', en: 'game in progress, best scores and records for each mode (your scores are also sent to the leaderboards, see “Accounts and game services”)' },
      { fr: 'niveau, expérience, missions et succès', en: 'level, experience, missions and achievements' },
      { fr: 'pièces, thèmes et objets débloqués, achat « Sans pub »', en: 'coins, unlocked themes and items, the “No ads” purchase' },
      { fr: 'défi du jour et série, progression des puzzles, graine en cours', en: 'daily challenge and streak, puzzle progress, the seed currently growing' },
      { fr: 'statistiques de jeu (écran « Ton cerveau ») et historique de vos duels', en: 'game statistics (the “Your brain” screen) and your duel history' },
      { fr: 'réglages (sons, vibrations, effets réduits) et thème choisi', en: 'settings (sounds, vibrations, reduced effects) and chosen theme' },
    ],
    // AdMobAds.cs : interstitiel et vidéo récompensée, pas de bannière. Médiation : paquets
    // com.google.ads.mobile.mediation.unity et .liftoffmonetize (manifest).
    // Relu le 29 novembre 2026 sur la 4.0.1 en ligne (origin/main fb7b0dd, tags
    // release/4.0.1-284 iOS et release/4.0.1-19 Android) : seul c8cab0e touche
    // la confidentialité — Unity Ads réellement servi par la médiation (enchères)
    // sur les deux plateformes, vidéo récompensée au format `RewardedAd` partout
    // (plus d'interstitiel récompensé sur iOS), et sur iOS, faute de chaîne TCF,
    // la réponse ATT transmise à Unity Ads (`SetConsentMetaData` gdpr.consent /
    // privacy.consent) avant `MobileAds.Initialize` ; sur Android, l'adaptateur
    // relaie la chaîne TCF d'UMP. Liftoff reste embarqué (mappage incomplet).
    // Consentement (NativeConsentFlow.cs) : ATT seul sur iOS, UMP sur Android ;
    // « Options de confidentialité » rouvre le formulaire UMP sur Android et les
    // réglages de l'app sur iOS. Aucun réglage de contenu familial.
    // L'achat « Sans pub » ne coupe que les interstitiels (isAdFree) : la vidéo
    // récompensée reste proposée, d'où l'absence de `removedBy`.
    ads: {
      network: 'Google AdMob',
      formats: ['interstitial', 'rewarded'],
      ump: true,
      att: true,
      familyContent: false,
      mediation: [
        { name: 'Unity Ads', privacyUrl: 'https://unity.com/legal/game-player-and-app-user-privacy-policy' },
        { name: 'Liftoff Monetize (VungleAdsSDK)', privacyUrl: 'https://liftoff.io/privacy-policy/' },
      ],
      notes: [
        {
          fr: "Sur Android, cet écran de consentement s'affiche via Google User Messaging Platform dans les pays où il est requis ; sur iPhone, seule la demande de suivi d'Apple est présentée, et vous changez ce choix dans les réglages de l'appareil, que le bouton « Options de confidentialité » du jeu ouvre directement.",
          en: 'On Android, this consent screen is shown through Google User Messaging Platform in the countries where it is required; on iPhone only Apple’s tracking request is shown, and you change that choice in the device settings, which the game’s “Privacy options” button opens directly.',
        },
        {
          fr: "Sur iPhone, votre réponse à la demande de suivi est aussi transmise à Unity Ads avant tout chargement d'annonce : seul un « Autoriser » lui permet la publicité personnalisée. Sur Android, Unity Ads reçoit les choix faits dans l'écran de consentement.",
          en: 'On iPhone, your answer to the tracking request is also passed on to Unity Ads before any ad is loaded: only “Allow” lets it personalise ads. On Android, Unity Ads receives the choices made in the consent screen.',
        },
      ],
    },
    purchases: [
      { kind: 'non-consumable', what: { fr: 'le retrait des publicités interstitielles (« Sans pub ») ; les vidéos récompensées restent proposées, à votre initiative', en: 'the removal of interstitial ads (“No ads”); rewarded videos remain available, at your initiative' }, productId: 'com.tengo.noads' },
      { kind: 'consumable', what: { fr: 'des pièces (4 paliers)', en: 'coins (4 tiers)' }, productId: 'com.tengo.coins.tier1' },
    ],
    // FirebaseAnalyticsService.cs : événements d'AnalyticsCatalog ; consent
    // mode aligné sur la réponse ATT (signaux publicitaires accordés seulement
    // en mode personnalisé). Aucun interrupteur dans les réglages.
    analytics: {
      vendors: ['Firebase Analytics'],
      optOut: false,
      anonymous: false,
      purpose: {
        fr: "comprendre comment le jeu est joué et l'améliorer : début et fin de partie (mode, score), tutoriel, défi du jour, boosters et fleurs utilisés, pièces gagnées et dépensées, visites de la boutique, achats et publicités affichées, ainsi que les données automatiques de Firebase (identifiant d'instance de l'application, modèle et système de l'appareil, version de l'app, pays, langue, sessions). Sur iPhone, l'identifiant publicitaire n'est associé à ces mesures que si vous avez accepté la demande de suivi",
        en: 'understand how the game is played and improve it: games started and finished (mode, score), the tutorial, the daily challenge, boosters and flowers used, coins earned and spent, shop visits, purchases and ads shown, along with Firebase’s automatic data (app instance identifier, device model and operating system, app version, country, language, sessions). On iPhone, the advertising identifier is only associated with these measurements if you accepted the tracking request',
      },
    },
    network: {
      purpose: {
        fr: "les duels (Firebase Authentication et Cloud Firestore, de Google), les classements (Game Center sur iPhone, Google Play Jeux sur Android), le chargement des publicités et de leur écran de consentement, et l'envoi des statistiques d'usage à Firebase. Les parties en solo, le défi du jour, le Rush et les puzzles se jouent hors ligne",
        en: 'duels (Firebase Authentication and Cloud Firestore, from Google), leaderboards (Game Center on iPhone, Google Play Games on Android), loading ads and their consent form, and sending usage statistics to Firebase. Solo games, the daily challenge, Rush and puzzles can be played offline',
      },
    },
    accounts: {
      service: 'Game Center',
      what: 'les classements',
      bodyTitle: 'service',
      body: [
        {
          fr: "tenGO ne vous demande jamais de créer un compte. Les classements passent par Game Center sur iPhone et par Google Play Jeux sur Android : seuls votre pseudo de joueur et vos scores y sont transmis, par le service d'Apple ou de Google.",
          en: 'tenGO never asks you to create an account. Leaderboards go through Game Center on iPhone and Google Play Games on Android: only your player nickname and your scores are sent to them, through Apple’s or Google’s service.',
        },
        {
          fr: "Duels : la première fois que vous lancez ou relevez un duel, le jeu ouvre une session anonyme auprès de Firebase Authentication (Google) — un identifiant créé automatiquement, sans e-mail ni lien avec votre identité, que l'appareil garde ensuite. Chaque duel est enregistré dans Cloud Firestore sous un code que vous partagez vous-même : la grille de départ, l'identifiant anonyme, le nom affiché et le score de chaque joueur, la date de création et l'échéance (7 jours pour y répondre). Le nom affiché est votre pseudo Game Center ou Google Play Jeux, limité à 40 caractères, ou « Joueur » si vous n'êtes pas connecté ; il est visible de la personne qui connaît le code.",
          en: 'Duels: the first time you start or accept a duel, the game opens an anonymous session with Firebase Authentication (Google) — an identifier created automatically, with no email and no link to your identity, which the device then keeps. Each duel is stored in Cloud Firestore under a code you share yourself: the starting grid, each player’s anonymous identifier, display name and score, the creation date and the deadline (7 days to respond). The display name is your Game Center or Google Play Games nickname, limited to 40 characters, or “Player” if you are not signed in; it is visible to whoever has the code.',
        },
        {
          fr: "Les duels ne sont pas effacés automatiquement. Pour faire supprimer les vôtres, écrivez-nous en indiquant leurs codes (l'écran Duel les liste).",
          en: 'Duels are not deleted automatically. To have yours deleted, write to us with their codes (the Duel screen lists them).',
        },
      ],
    },
    notes: [
      {
        fr: "Les rappels (défi du jour, série) sont des notifications locales : programmées par l'appareil, sans serveur. L'autorisation vous est demandée, et vous pouvez la retirer à tout moment dans les réglages de l'appareil.",
        en: 'Reminders (daily challenge, streak) are local notifications: scheduled by the device, with no server involved. You are asked for permission, and you can withdraw it at any time in the device settings.',
      },
    ],
    forChildren: false,
    updated: '2026-11-29',
  },

  // Glyphe 2.1 (build 14) — relu le 29 novembre 2026 dans
  // ~/StudioProjects/AppStore/glyphe/ios (commits d1f0d5b et f457118 ; 9cd279f
  // ne touche pas au code). Paquets du pbxproj : GoogleMobileAds,
  // GoogleUserMessagingPlatform, FirebaseAnalytics, FirebaseAuth,
  // FirebaseFirestore, FirebaseAppCheck. `Services/AdsManager.swift` : UMP
  // (`loadAndPresentIfRequired`) puis ATT, interstitiel en fin de partie du Code
  // et vidéo récompensée pour un indice ; la bannière (`BannerAdView`) n'est
  // affichée nulle part ; aucun appel à `presentPrivacyOptionsForm`, d'où
  // `umpReopen: false` ; aucun `maxAdContentRating`. Glyphe+ coupe toute
  // publicité, vidéos comprises (`isPlus`). `Services/AnalyticsService.swift` :
  // Firebase Analytics, jamais désactivé (`setEnabled` n'est appelé nulle part),
  // produit SPM avec prise en charge de l'IDFA. `Services/FirebaseLeaderboardService.swift`
  // + `LeaderboardStore.swift` + `firebase/firestore.rules` : connexion anonyme
  // Firebase Auth, envoi automatique de chaque résultat du jour (Code et Ordre)
  // dans `days/{énigme}/results/{uid}` et `players/{uid}`, lisibles par tous,
  // avec le pseudo (1 à 20 caractères, « Anonyme » par défaut) ; App Check
  // (DeviceCheck). `GameCenterService.swift` : classements Game Center global,
  // du jour et de la semaine. `NotificationService.swift` : rappels locaux.
  // iPhone et iPad (`TARGETED_DEVICE_FAMILY = "1,2"`). L'ancienne phrase
  // « synchronisation à votre demande » était fausse : l'envoi est automatique.
  // 9 décembre 2026 : médiation AdMob → Liftoff Monetize (SDK VungleAds) ajoutée
  // puis, le même jour, Unity Ads (Unity Technologies), décrit dans la même note.
  // à l'app. Décrite dans `ads.notes`, comme pour Binero ou Zellige, et non dans
  // `mediation` : le relais du consentement n'a pas été vérifié dans le code.
  glyphe: {
    platforms: ['iOS', 'iPadOS'],
    localData: [
      { fr: 'série, résultats du Code et de l’Ordre des jours joués, et parties en cours', en: 'streak, Code and Order results for the days played, and games in progress' },
      { fr: 'score total, pseudo choisi et résultats en attente d’envoi au classement', en: 'total score, chosen nickname and results waiting to be sent to the leaderboard' },
      { fr: 'réglages (apparence, son, vibrations, rappels, mode daltonien) et état de l’achat Glyphe+', en: 'settings (appearance, sound, vibrations, reminders, colour-blind mode) and Glyphe+ purchase status' },
    ],
    ads: {
      network: 'Google AdMob',
      formats: ['interstitial', 'rewarded'],
      ump: true,
      umpReopen: false,
      att: true,
      familyContent: false,
      removedBy: 'Glyphe+',
      notes: [
        {
          fr: "L'interstitiel s'affiche à la fermeture de l'écran de résultat d'une partie du Code, jamais pendant que vous cherchez. La vidéo récompensée ne se lance que si vous demandez vous-même un indice supplémentaire.",
          en: 'The interstitial appears when you close the result screen of a Code game, never while you are solving. The rewarded video only starts if you ask for an extra hint yourself.',
        },
        {
          fr: "Le jeu intègre aussi, par la médiation AdMob, les SDK Unity Ads (Unity Technologies) et Liftoff Monetize (Vungle). Pour les enchères et les annonces qu'ils diffusent, ils peuvent traiter l'adresse IP, des informations sur l'appareil, des identifiants publicitaires ou liés à l'application et les interactions avec les annonces. Leurs politiques, où vous pouvez aussi exercer vos droits : https://unity.com/legal/game-player-and-app-user-privacy-policy et https://liftoff.ai/privacy-policy/",
          en: 'Through AdMob mediation, the game also includes the Unity Ads (Unity Technologies) and Liftoff Monetize (Vungle) SDKs. For auctions and the ads they serve, they may process IP address, device information, advertising or app-related identifiers and interactions with ads. Their policies, under which you can also exercise your rights: https://unity.com/legal/game-player-and-app-user-privacy-policy and https://liftoff.ai/privacy-policy/',
        },
      ],
    },
    purchases: [
      { kind: 'non-consumable', what: { fr: 'le retrait de toute la publicité et les indices illimités (« Glyphe+ »)', en: 'removal of all advertising and unlimited hints (“Glyphe+”)' }, productId: 'com.appcraft31.glyphe.plus' },
    ],
    analytics: {
      vendors: ['Firebase Analytics'],
      optOut: false,
      anonymous: false,
      purpose: {
        fr: "comprendre comment le jeu est joué et l'améliorer : énigmes du Code et de l'Ordre commencées, réussies ou perdues (numéro, essais, vérifications, indices, score), parties d'entraînement, indices utilisés, partages, affichages de l'offre Glyphe+, achats et vidéos récompensées regardées, avec les mesures automatiques de Firebase (sessions, modèle et système de l'appareil, pays, version du jeu, identifiant propre à l'installation). Cette remontée démarre au lancement et le jeu ne propose pas de réglage pour la couper. L'identifiant publicitaire de l'appareil peut y être associé si vous avez autorisé le suivi",
        en: 'understand how the game is played and improve it: Code and Order puzzles started, solved or failed (number, guesses, checks, hints, score), training games, hints used, shares, views of the Glyphe+ offer, purchases and rewarded videos watched, along with Firebase’s automatic measurements (sessions, device model and operating system, country, game version, an installation identifier). This starts at launch and the game offers no setting to turn it off. The device’s advertising identifier may be linked to it if you have allowed tracking',
      },
    },
    network: {
      purpose: {
        fr: "l'envoi de vos résultats du jour au classement en ligne (Firebase), le chargement des publicités (Google AdMob et, par la médiation, Unity Ads et Liftoff Monetize) et de l'écran de consentement, l'envoi des statistiques (Firebase Analytics), les achats (App Store) et les classements Game Center. L'énigme du jour se joue hors ligne : un résultat qui n'a pas pu partir est renvoyé à la prochaine connexion",
        en: 'sending your daily results to the online leaderboard (Firebase), loading ads (Google AdMob and, through mediation, Unity Ads and Liftoff Monetize) and the consent form, sending statistics (Firebase Analytics), purchases (App Store) and Game Center leaderboards. The daily puzzle can be played offline: a result that could not be sent is resent at the next connection',
      },
    },
    accounts: {
      service: 'Game Center',
      what: 'les classements',
      bodyTitle: 'service',
      body: [
        {
          fr: "Glyphe ne vous demande jamais de créer un compte. Pour les classements du jour, de la semaine et des Maîtres, le jeu ouvre une session anonyme auprès de Firebase Authentication (Google) : un identifiant aléatoire, sans nom, adresse e-mail ni numéro de téléphone. Firebase App Check vérifie au passage, par le service DeviceCheck d'Apple, que la demande vient bien de l'application.",
          en: 'Glyphe never asks you to create an account. For the daily, weekly and Masters leaderboards, the game opens an anonymous session with Firebase Authentication (Google): a random identifier, with no name, email address or phone number. Firebase App Check also verifies, through Apple’s DeviceCheck service, that the request really comes from the app.',
        },
        {
          fr: "À la fin de chaque énigme du jour (le Code, puis l'Ordre), le jeu envoie automatiquement à Cloud Firestore (Google) : cet identifiant, votre pseudo (1 à 20 caractères, « Anonyme » tant que vous n'en avez pas choisi), le numéro de l'énigme, votre score, le nombre d'essais, d'indices et de vérifications, et le temps passé, qui départage les ex æquo. Ces résultats et votre pseudo sont visibles de tous les joueurs dans les classements. Les parties d'entraînement ne sont pas envoyées.",
          en: 'At the end of each daily puzzle (the Code, then the Order), the game automatically sends to Cloud Firestore (Google): this identifier, your nickname (1 to 20 characters, “Anonymous” until you choose one), the puzzle number, your score, the number of guesses, hints and checks, and the time spent, which breaks ties. These results and your nickname are visible to all players in the leaderboards. Training games are not sent.',
        },
        {
          fr: "Si vous êtes connecté à Game Center, vos scores du jour, de la semaine et votre total sont aussi envoyés à Apple, avec votre pseudonyme Game Center. Pour faire effacer vos résultats du classement en ligne, écrivez-nous en indiquant votre pseudo.",
          en: 'If you are signed in to Game Center, your daily and weekly scores and your total are also sent to Apple, with your Game Center alias. To have your results deleted from the online leaderboard, write to us with your nickname.',
        },
      ],
    },
    forChildren: false,
    updated: '2026-12-09',
    notes: [
      {
        fr: "Les rappels de l'énigme du jour sont des notifications locales : programmées par l'appareil, sans serveur. L'autorisation vous est demandée, et vous pouvez la couper dans les réglages du jeu ou de l'appareil.",
        en: 'Daily puzzle reminders are local notifications: scheduled by the device, with no server involved. You are asked for permission, and you can turn them off in the game’s or the device’s settings.',
      },
    ],
  },

  // Binero 2.3.1 — relu le 29 novembre 2026 dans
  // ~/StudioProjects/Multistore/binero/binero_Unity, commit c43c5f6 (branche
  // `chore/version-2.3.1`, « Version 2.3.1 (iOS 2026111701, Android
  // 2026111701) ») ; Unity 6, iOS et Android, remplace les apps Swift et
  // Flutter. `Packages/manifest.json` : AdMob 11.6.0 + adaptateurs Liftoff
  // 5.7.10 et Unity Ads 3.22.0, Firebase Analytics et Crashlytics 14.1.0,
  // Unity IAP 4.15, Unity Analytics 6.3, Authentication, Cloud Code,
  // Leaderboards, notifications mobiles (symboles `BINERO_UNITY_ANALYTICS` et
  // `BINERO_UGS` posés par `Binero.App.asmdef`).
  // `App/Services/Ads.cs` : UMP d'abord ; refus explicite → écran bloquant
  // « Un consentement est nécessaire » (`AppRoot.UpdateConsentGate`) ; ATT
  // ensuite, en parallèle du démarrage d'AdMob ; « Options de
  // confidentialité » dans les réglages quand UMP l'exige
  // (`ShowPrivacyOptionsForm`) ; aucune `RequestConfiguration`. Interstitiel :
  // aucune sur les 3 premières victoires, puis une sur deux
  // (`Core/DailyChallenge.cs`, `ConsumeAd`), jamais avec le mode libre acheté.
  // Vidéos : +50 pièces, sauver la série. Unity Ads et Liftoff en `ads.notes`.
  // `App/Services/Platform.cs` : `StoreService` (achat
  // `com.appcraft31.binero.freemode`, `binero_freemode` sur Play, qui supprime
  // aussi les interstitiels), Game Center (iOS : `com.binero.level.reached`,
  // niveau atteint), `Analytics` (Firebase + Unity Analytics, mêmes
  // événements, dont `ad_impression` avec revenu ; collecte active en
  // production, sans réglage), Crashlytics, rappels locaux.
  // `App/Services/DailyBoard.cs` + `cloud_code/*.js` : session anonyme Unity,
  // six classements du jour `Daily_{Easy|Normal|Expert}_{iOS|Android}`, heure
  // de départ et temps en Cloud Save protégé, pièces selon le rang.
  // `ProjectSettings.asset` : `submitAnalytics: 1`.
  binero: {
    platforms: ['iOS', 'Android'],
    localData: [
      { fr: 'niveau courant et meilleur niveau du mode histoire, pièces', en: 'current and best story mode level, coins' },
      { fr: 'défis du jour résolus, série de jours et temps', en: 'daily challenges solved, day streak and times' },
      { fr: 'parties en cours (histoire, défis du jour, mode libre)', en: 'games in progress (story, daily challenges, free mode)' },
      { fr: 'statistiques de jeu', en: 'game statistics' },
      { fr: 'achat du mode libre', en: 'free mode purchase' },
      { fr: 'réglages (aides, sons, vibrations, langue, rappels et leur heure)', en: 'settings (assists, sounds, vibration, language, reminders and their time)' },
      { fr: "temps du défi en attente d'envoi au classement, demandes d'avis déjà faites", en: 'challenge times waiting to be sent to the leaderboard, review requests already made' },
    ],
    ads: {
      network: 'Google AdMob',
      formats: ['interstitial', 'rewarded'],
      ump: true,
      att: true,
      attDetail: {
        fr: "Sur iOS, le système vous demande, après l'écran de consentement publicitaire, si vous autorisez le suivi de votre activité. Si vous refusez, aucun identifiant publicitaire (IDFA) n'est partagé et les annonces ne sont pas personnalisées.",
        en: 'On iOS, after the advertising consent form, the system asks whether you allow tracking of your activity. If you decline, no advertising identifier (IDFA) is shared and ads are not personalised.',
      },
      familyContent: false,
      notes: [
        {
          fr: "Binero est gratuit grâce à la publicité. Si vous refusez explicitement le consentement publicitaire dans l'écran prévu à cet effet, le jeu affiche « Un consentement est nécessaire » et vous propose de revoir votre choix : il n'est pas jouable sans consentement. Là où cet écran est exigé, « Options de confidentialité » dans les réglages le rouvre.",
          en: 'Binero is free thanks to advertising. If you explicitly decline advertising consent in the consent form, the game shows “Consent is required” and offers to revisit your choice: it cannot be played without consent. Where this form is required, “Privacy options” in the settings reopens it.',
        },
        {
          fr: "Aucune annonce plein écran pendant les trois premières grilles résolues, puis au plus une grille résolue sur deux, à la sortie de l'écran de victoire. Les vidéos récompensées ne se lancent que si vous touchez leur bouton : +50 pièces, ou sauver votre série de défis du jour. L'achat du mode libre supprime les annonces plein écran ; les vidéos récompensées restent proposées.",
          en: 'No full-screen ad during the first three solved grids, then at most one solved grid in two, when leaving the victory screen. Rewarded videos only start if you tap their button: +50 coins, or saving your daily challenge streak. The free mode purchase removes full-screen ads; rewarded videos are still offered.',
        },
        {
          fr: "Le jeu intègre aussi, par la médiation AdMob, les SDK Unity Ads (Unity Technologies) et Liftoff Monetize (Vungle). Pour les enchères et les annonces qu'ils diffusent, ils peuvent traiter l'adresse IP, des informations sur l'appareil, des identifiants publicitaires ou liés à l'application et les interactions avec les annonces. Leurs politiques, où vous pouvez aussi exercer vos droits : https://unity.com/legal/game-player-and-app-user-privacy-policy et https://liftoff.ai/privacy-policy/",
          en: 'Through AdMob mediation, the game also includes the Unity Ads (Unity Technologies) and Liftoff Monetize (Vungle) SDKs. For auctions and the ads they serve, they may process IP address, device information, advertising or app-related identifiers and interactions with ads. Their policies, under which you can also exercise your rights: https://unity.com/legal/game-player-and-app-user-privacy-policy and https://liftoff.ai/privacy-policy/',
        },
      ],
    },
    purchases: [
      {
        kind: 'non-consumable',
        what: { fr: 'le mode libre (difficulté au choix, sans annonce plein écran)', en: 'free mode (choice of difficulty, no full-screen ads)' },
        productId: 'com.appcraft31.binero.freemode',
      },
    ],
    analytics: {
      vendors: ['Firebase Analytics', 'Firebase Crashlytics', 'Unity Analytics'],
      optOut: false,
      anonymous: false,
      purpose: {
        fr: "comprendre comment le jeu est utilisé, l'améliorer, corriger ses plantages et mesurer ses revenus publicitaires : sessions, informations sur l'appareil et l'application, identifiants propres à l'installation, parties (mode, taille et difficulté de la grille, durée, indices, niveau), défis du jour, série, achats, rappels, publicités demandées, affichées ou cliquées et revenu de chaque annonce, ainsi que les rapports de plantage. Firebase peut y associer, sur iPhone, l'identifiant publicitaire si vous avez accepté la demande de suivi. Ces mesures sont envoyées à Google (Firebase) et à Unity Technologies (https://unity.com/legal/game-player-and-app-user-privacy-policy), et ne se désactivent pas depuis le jeu",
        en: 'understand how the game is used, improve it, fix crashes and measure its ad revenue: sessions, device and app information, installation identifiers, games (mode, grid size and difficulty, duration, hints, level), daily challenges, streak, purchases, reminders, ads requested, shown or clicked and the revenue of each ad, as well as crash reports. On iPhone, Firebase may link them to the advertising identifier if you accepted the tracking request. These measurements are sent to Google (Firebase) and Unity Technologies (https://unity.com/legal/game-player-and-app-user-privacy-policy), and cannot be switched off from within the game',
      },
    },
    network: {
      purpose: {
        fr: "charger les publicités (Google et, par la médiation, Unity Ads et Liftoff) et leur écran de consentement, envoyer les statistiques et rapports de plantage (Firebase, Unity Analytics), vérifier l'achat du mode libre (App Store ou Google Play), publier votre temps au classement du jour (Unity Gaming Services) et votre niveau à Game Center. Les grilles se jouent hors ligne : sans connexion, seul le classement du jour est indisponible",
        en: 'loading ads (Google and, through mediation, Unity Ads and Liftoff) and their consent form, sending statistics and crash reports (Firebase, Unity Analytics), verifying the free mode purchase (App Store or Google Play), posting your time to the daily leaderboard (Unity Gaming Services) and your level to Game Center. Grids play offline: without a connection, only the daily leaderboard is unavailable',
      },
    },
    accounts: {
      service: 'Unity Gaming Services',
      what: 'le classement du jour',
      bodyTitle: 'service',
      body: [
        {
          fr: "Binero ne vous demande jamais de créer un compte, ni adresse e-mail, ni mot de passe.",
          en: 'Binero never asks you to create an account, nor for an email address or a password.',
        },
        {
          fr: "Classement du jour. Binero utilise Unity Authentication, Unity Cloud Code, Cloud Save et Leaderboards, des services de Unity Technologies. Au lancement, et à chaque retour dans le jeu, celui-ci se connecte à un compte de joueur anonyme (pour envoyer les temps en attente et récupérer les récompenses du classement du jour) : un identifiant de joueur et un pseudo générés automatiquement par Unity, sans lien avec votre identité.",
          en: 'Daily leaderboard. Binero uses Unity Authentication, Unity Cloud Code, Cloud Save and Leaderboards, services provided by Unity Technologies. At launch, and whenever you come back to the game, it signs in to an anonymous player account (to send pending times and collect daily leaderboard rewards): a player identifier and a nickname generated automatically by Unity, unrelated to your identity.',
        },
        {
          fr: "Pendant l'ouverture du défi (7 h à 21 h UTC), le jeu envoie l'heure de départ de la grille, puis votre temps à la première résolution, avec la difficulté et le système (iOS ou Android). Sans connexion, ce temps attend sur l'appareil. Votre pseudo, votre rang et votre temps sont visibles des autres joueurs du même système ; à la clôture, le serveur calcule les pièces dues selon votre rang.",
          en: 'While the challenge is open (7 am to 9 pm UTC), the game sends the grid’s start time, then your time when you first solve it, with the difficulty and the system (iOS or Android). Without a connection, the time waits on the device. Your nickname, rank and time are visible to other players on the same system; at closing, the server works out the coins due for your rank.',
        },
        {
          fr: "Unity reçoit aussi les informations techniques nécessaires à la connexion, dont votre adresse IP, et les traite selon sa politique de confidentialité : https://unity.com/legal/privacy-policy. Le jeu ne propose pas de suppression intégrée : pour faire supprimer votre compte de classement et vos temps, écrivez-nous en indiquant votre pseudo tel qu'affiché dans le classement.",
          en: 'Unity also receives the technical information needed for the connection, including your IP address, and processes it under its privacy policy: https://unity.com/legal/privacy-policy. The game has no built-in deletion: to have your leaderboard account and times deleted, write to us with your nickname as shown in the leaderboard.',
        },
        {
          fr: "Game Center. Sur iPhone et iPad, si vous êtes connecté à Game Center, votre niveau atteint est envoyé au classement mondial, avec votre pseudonyme Apple, par le service d'Apple.",
          en: 'Game Center. On iPhone and iPad, if you are signed in to Game Center, your level reached is sent to the global leaderboard, with your Apple nickname, through Apple’s service.',
        },
      ],
    },
    forChildren: false,
    updated: '2026-11-29',
    notes: [
      {
        fr: "Les rappels sont des notifications locales, programmées par l'appareil sans serveur ; l'autorisation est demandée après votre deuxième grille résolue, et les rappels se coupent dans les réglages du jeu.",
        en: 'Reminders are local notifications, scheduled by the device with no server; permission is asked after your second solved grid, and reminders can be turned off in the game settings.',
      },
      {
        fr: "Le jeu est construit avec le moteur Unity, qui peut transmettre à Unity Technologies des informations techniques sur l'appareil et l'application (modèle, système, identifiant d'installation, adresse IP). Leur traitement est décrit dans la politique d'Unity : https://unity.com/legal/game-player-and-app-user-privacy-policy",
        en: 'The game is built with the Unity engine, which may send Unity Technologies technical information about the device and the app (model, operating system, installation identifier, IP address). Its processing is described in Unity’s policy: https://unity.com/legal/game-player-and-app-user-privacy-policy',
      },
    ],
  },

  // Zenkuro 2.0 — lu dans AppStore/zenkuro/unity (Unity 6) le 13 novembre 2026.
  // `NativeAds.cs` : AdMob interstitiel + vidéo récompensée (indice), formulaire
  // UMP préchargé pendant les règles puis ATT sur iOS, lien « Confidentialité »
  // de l'accueil qui appelle `ShowPrivacyOptionsForm` ; aucune
  // `RequestConfiguration` (pas de filtre de contenu, d'où `familyContent: false`).
  // `NativePurchases.cs` : Unity IAP, `com.appcraft31.kakuro.removeads`.
  // `NativeAnalytics.cs` : Firebase Analytics + Crashlytics (projet
  // zenkuro-50445), collecte active seulement dans l'app publiée, aucun réglage
  // pour la couper. Événements : tutorial_begin/complete, game_start, game_win,
  // game_leave, game_restart, hint_used, rules_open, garden_reward, ad_show,
  // remove_ads_*. iOS et Android (Google Play, même identifiant).
  // Relu le 29 novembre 2026 sur la 2.0.1 en ligne sur les deux stores
  // (~/StudioProjects/Multistore/zenkuro, Unity remonté à la racine,
  // origin/main 9d50689, build 2026111701) : la 2.0.1 ne change que la
  // péremption des annonces préchargées (`NativeAds.cs`, `AdFreshness` dans
  // `Stores.cs`). Mêmes paquets (`Packages/manifest.json`), même
  // `ShowPrivacyOptionsForm`, Crashlytics et Analytics seulement en production
  // (`NativeAnalytics.cs`). Rien à changer.
  // 9 décembre 2026 : médiation AdMob → Liftoff Monetize (SDK VungleAds) ajoutée
  // puis, le même jour, Unity Ads (Unity Technologies), décrit dans la même note.
  // à l'app. Décrite dans `ads.notes`, comme pour Binero ou Zellige, et non dans
  // `mediation` : le relais du consentement n'a pas été vérifié dans le code.
  zenkuro: {
    platforms: ['iOS', 'Android'],
    localData: [
      {
        fr: 'progression du jardin de Momo (étoiles des 60 niveaux)',
        en: "progress in Momo's garden (stars for the 60 levels)",
      },
      { fr: 'records par difficulté', en: 'best times by difficulty' },
      { fr: 'grille en cours', en: 'grid in progress' },
      { fr: 'indices du jour et indices offerts', en: "today's hints and bonus hints" },
      { fr: 'réglages (sons, vibrations)', en: 'settings (sounds, vibrations)' },
    ],
    ads: {
      network: 'Google AdMob',
      formats: ['interstitial', 'rewarded'],
      ump: true,
      att: true,
      umpReopen: true,
      removedBy: 'Sans publicité',
      familyContent: false,
      notes: [
        {
          fr: "Le jeu intègre aussi, par la médiation AdMob, les SDK Unity Ads (Unity Technologies) et Liftoff Monetize (Vungle). Pour les enchères et les annonces qu'ils diffusent, ils peuvent traiter l'adresse IP, des informations sur l'appareil, des identifiants publicitaires ou liés à l'application et les interactions avec les annonces. Leurs politiques, où vous pouvez aussi exercer vos droits : https://unity.com/legal/game-player-and-app-user-privacy-policy et https://liftoff.ai/privacy-policy/",
          en: 'Through AdMob mediation, the game also includes the Unity Ads (Unity Technologies) and Liftoff Monetize (Vungle) SDKs. For auctions and the ads they serve, they may process IP address, device information, advertising or app-related identifiers and interactions with ads. Their policies, under which you can also exercise your rights: https://unity.com/legal/game-player-and-app-user-privacy-policy and https://liftoff.ai/privacy-policy/',
        },
      ],
    },
    purchases: [
      { kind: 'non-consumable', what: 'le retrait de la publicité', productId: 'com.appcraft31.kakuro.removeads' },
    ],
    analytics: {
      vendors: ['Firebase Analytics', 'Firebase Crashlytics'],
      optOut: false,
      anonymous: false,
      purpose: {
        fr: "mesurer l'usage du jeu (grilles commencées, terminées ou abandonnées, niveaux du jardin, indices utilisés, publicités vues, consultation de l'offre « Sans publicité ») et recevoir les rapports de plantage, pour l'améliorer. L'identifiant publicitaire de l'appareil n'est associé à ces mesures que si vous avez accepté la demande de suivi (iOS) ou si votre appareil Android le partage",
        en: "measure how the game is used (grids started, finished or abandoned, garden levels, hints used, ads watched, views of the “No ads” offer) and receive crash reports, in order to improve it. The device advertising identifier is only associated with these measurements if you accepted the tracking request (iOS) or if your Android device shares it",
      },
    },
    network: {
      purpose: {
        fr: "le chargement des publicités et de leur écran de consentement, et l'envoi des statistiques d'usage et des rapports de plantage à Firebase. Les grilles sont générées sur l'appareil : le jeu fonctionne hors ligne",
        en: 'loading ads and their consent form, and sending usage statistics and crash reports to Firebase. Grids are generated on the device: the game works offline',
      },
    },
    accounts: null,
    forChildren: false,
    updated: '2026-12-09',
  },

  // Tinta 3.0 (Unity) — lu dans ~/StudioProjects/AppStore/Tinta (worktree
  // `da-claire`, branche feat/unity-migration) le 26 novembre 2026.
  // `AdMobAds.cs` : UMP puis ATT (`TrackingGate`), SDK lancé après la réponse ;
  // interstitiel et vidéo récompensée seulement, pas de bannière
  // (`AdPolicy.InterstitialEveryGames = 2`) ; aucun `ShowPrivacyOptionsForm`
  // (`umpReopen: false`) ni `RequestConfiguration` (`familyContent: false`).
  // Médiation Unity Ads (`com.google.ads.mobile.mediation.unity`) sans relais
  // propre du consentement : décrite dans `ads.notes`, pas dans `mediation`.
  // `UnityAnalyticsSink.cs` : builds release seulement, collecte démarrée
  // avec le consentement UMP (accordé, ou non requis hors RGPD), arrêtée s'il
  // est retiré ; pas d'identifiant publicitaire. Événements : `TintaEvents.cs`.
  // `UgsChallengeBoard.cs` + `unity/cloud_code/` : connexion anonyme Unity,
  // score du défi du jour (temps + 30 s par erreur + 60 s par indice), classement
  // remis à zéro chaque jour à 00:00 UTC avec archive. Pas de suppression dans
  // le jeu : demande par e-mail. Firebase Crashlytics n'est pas configuré et
  // Firebase Analytics n'est pas utilisé (`FirebaseAnalyticsSink` non branché).
  // 10 décembre 2026 : médiation AdMob → Liftoff Monetize (SDK VungleAds) ajoutée
  // à l'app, pour la mise à jour à venir : la note Unity Ads de `ads.notes` devient
  // la note commune Unity Ads + Liftoff Monetize (formulation de Capsule Collector).
  tinta: {
    platforms: ['iOS', 'Android'],
    localData: [
      { fr: 'progression des 800 niveaux des trois jeux (Tinta, Duo, Couronnes) et étoiles obtenues', en: 'progress through the 800 levels of the three games (Tinta, Duo, Crowns) and stars earned' },
      { fr: 'grilles du jour, résultats et séries', en: 'daily grids, results and streaks' },
      { fr: "réserve d'indices", en: 'hint balance' },
      { fr: 'achat « Sans publicité » et compteur des annonces', en: '“Remove Ads” purchase and ad counter' },
      { fr: 'réglages (dont le rappel et son heure)', en: 'settings (including the reminder and its time)' },
    ],
    notes: [
      {
        fr: "Le rappel quotidien est une notification locale, programmée par l'appareil sans serveur. L'autorisation n'est demandée que si vous activez le rappel, et il se coupe depuis les réglages du jeu.",
        en: 'The daily reminder is a local notification, scheduled by the device with no server involved. Permission is only requested if you turn the reminder on, and it can be turned off in the game settings.',
      },
      {
        fr: "Ces données peuvent figurer dans la sauvegarde de votre appareil (iCloud ou compte Google), si elle est activée. Le résultat du défi du jour, si vous y participez, et des statistiques d'usage sont par ailleurs envoyés, comme décrit plus bas.",
        en: 'This data may be included in your device backup (iCloud or Google account), if enabled. Your daily challenge result, if you take part, and usage statistics are also sent, as described below.',
      },
    ],
    ads: {
      network: 'Google AdMob',
      formats: ['interstitial', 'rewarded'],
      ump: true,
      att: true,
      umpReopen: false,
      familyContent: false,
      notes: [
        {
          fr: "Une annonce plein écran (interstitiel) s'affiche au plus toutes les deux parties terminées, en quittant l'écran de victoire ; l'achat « Sans publicité » la supprime. La vidéo récompensée est toujours facultative : elle ne se lance que si vous touchez son bouton, et ajoute un indice. Le jeu n'affiche pas de bannière.",
          en: 'A full-screen ad (interstitial) is shown at most every two completed games, when leaving the win screen; the “Remove Ads” purchase removes it. The rewarded video is always optional: it only starts if you tap its button, and adds one hint. The game shows no banners.',
        },
        {
          fr: "Le SDK publicitaire ne démarre qu'après vos réponses à l'écran de consentement (là où le RGPD s'applique) et, sur iOS, à la demande de suivi.",
          en: 'The ad SDK only starts once you have answered the consent form (where the GDPR applies) and, on iOS, the tracking request.',
        },
        {
          fr: "Le jeu intègre aussi, par la médiation AdMob, les SDK Unity Ads (Unity Technologies) et Liftoff Monetize (Vungle). Pour les enchères et les annonces qu'ils diffusent, ils peuvent traiter l'adresse IP, des informations sur l'appareil, des identifiants publicitaires ou liés à l'application et les interactions avec les annonces. Leurs politiques, où vous pouvez aussi exercer vos droits : https://unity.com/legal/game-player-and-app-user-privacy-policy et https://liftoff.ai/privacy-policy/",
          en: "Through AdMob mediation, the game also includes the Unity Ads (Unity Technologies) and Liftoff Monetize (Vungle) SDKs. For auctions and the ads they serve, they may process IP address, device information, advertising or app-related identifiers and interactions with ads. Their policies, under which you can also exercise your rights: https://unity.com/legal/game-player-and-app-user-privacy-policy and https://liftoff.ai/privacy-policy/",
        },
        {
          fr: "Sur Android, l'identifiant publicitaire se réinitialise ou se supprime dans les réglages du système ; sur iOS, l'autorisation de suivi se modifie dans Réglages > Confidentialité et sécurité > Suivi.",
          en: 'On Android, the advertising ID can be reset or deleted in the system settings; on iOS, tracking permission is changed in Settings > Privacy & Security > Tracking.',
        },
      ],
    },
    purchases: [
      {
        kind: 'non-consumable',
        what: { fr: 'le retrait des annonces plein écran (« Sans publicité »), restaurable depuis les réglages', en: 'the removal of full-screen ads (“Remove Ads”), restorable from the settings' },
        productId: 'com.appcraft31.tinta.removeads',
      },
    ],
    analytics: {
      vendors: ['Unity Analytics (Unity Technologies)'],
      optOut: false,
      anonymous: false,
      purpose: {
        fr: "comprendre comment le jeu est joué et l'améliorer : parties commencées et réussies (jeu, niveau ou défi du jour, étoiles, erreurs, indices, durée), indices utilisés ou épuisés, recommencements, ouverture du classement, vidéos récompensées, annonces plein écran et achats, ainsi que les données automatiques d'Unity (identifiant propre à l'installation, appareil, système, version du jeu, pays, sessions). Aucun identifiant publicitaire n'y est associé. Là où le RGPD s'applique, cette mesure ne démarre qu'avec votre consentement donné dans l'écran de consentement, et s'arrête si vous le retirez ; ailleurs, elle fonctionne sans demande préalable. Unity Technologies traite ces données (https://unity.com/legal/game-player-and-app-user-privacy-policy)",
        en: 'understanding how the game is played and improving it: games started and won (game, level or daily challenge, stars, mistakes, hints, duration), hints used or run out, restarts, leaderboard opens, rewarded videos, full-screen ads and purchases, plus Unity’s automatic data (installation identifier, device, operating system, game version, country, sessions). No advertising identifier is attached. Where the GDPR applies, this measurement only starts with the consent you give in the consent form, and stops if you withdraw it; elsewhere, it runs without prior request. Unity Technologies processes this data (https://unity.com/legal/game-player-and-app-user-privacy-policy)',
      },
    },
    network: {
      purpose: {
        fr: "charger les annonces et l'écran de consentement (Google, Unity Ads, Liftoff Monetize), envoyer les statistiques d'usage (Unity Analytics), publier et afficher le classement du défi du jour (Unity Gaming Services) et traiter les achats (Apple, Google). Les 800 niveaux se jouent hors ligne ; sans réseau, seul le classement est indisponible",
        en: 'loading ads and the consent form (Google, Unity Ads, Liftoff Monetize), sending usage statistics (Unity Analytics), posting and showing the daily challenge leaderboard (Unity Gaming Services) and processing purchases (Apple, Google). The 800 levels play offline; without a network, only the leaderboard is unavailable',
      },
    },
    accounts: {
      service: 'Unity Gaming Services',
      what: 'le classement du défi du jour',
      bodyTitle: 'service',
      body: [
        {
          fr: 'Tinta ne vous demande jamais de créer un compte, ni adresse e-mail, ni mot de passe.',
          en: 'Tinta never asks you to create an account, nor for an email address or a password.',
        },
        {
          fr: "Classement du défi du jour. Tinta utilise Unity Authentication, Unity Leaderboards et Unity Cloud Code, des services de Unity Technologies. Quand vous jouez le défi du jour ou ouvrez son classement, Unity crée un compte de joueur anonyme : un identifiant et un pseudo tirés au hasard, sans nom, adresse e-mail ni mot de passe.",
          en: 'Daily challenge leaderboard. Tinta uses Unity Authentication, Unity Leaderboards and Unity Cloud Code, services provided by Unity Technologies. When you play the daily challenge or open its leaderboard, Unity creates an anonymous player account: a random identifier and nickname, with no name, email address or password.',
        },
        {
          fr: "À la fin du défi, le jeu envoie votre temps, vos erreurs et vos indices, dont est tiré votre score. Sans connexion, l'envoi attend sur l'appareil et part plus tard dans la journée. Votre pseudo, votre rang et votre score sont visibles des autres joueurs. Le classement repart à zéro chaque jour à minuit (UTC) ; les classements des jours passés sont archivés chez Unity.",
          en: 'At the end of the challenge, the game sends your time, mistakes and hints, from which your score is computed. Without a connection, it waits on your device and is sent later that day. Your nickname, rank and score are visible to other players. The leaderboard resets every day at midnight (UTC); past days’ leaderboards are archived at Unity.',
        },
        {
          fr: "Unity reçoit aussi les informations techniques nécessaires à la connexion, dont votre adresse IP, et les traite selon sa politique de confidentialité : https://unity.com/legal/privacy-policy",
          en: 'Unity also receives the technical information needed for the connection, including your IP address, and processes it under its privacy policy: https://unity.com/legal/privacy-policy',
        },
        {
          fr: "Désinstaller le jeu n'efface pas ces données. Pour faire supprimer votre compte de classement et vos scores, écrivez à appcraft31@gmail.com en indiquant votre pseudo tel qu'affiché dans le classement : nous les supprimons sous 30 jours, demandons à Unity d'effacer les statistiques d'usage rattachées, et vous le confirmons par e-mail. Procédure détaillée : https://appcraft31.app/privacy/tinta-suppression.html",
          en: 'Uninstalling the game does not erase this data. To have your leaderboard account and scores deleted, email appcraft31@gmail.com with your nickname as shown in the leaderboard: we delete them within 30 days, ask Unity to erase the linked usage statistics, and confirm by email. Full procedure: https://appcraft31.app/privacy/tinta-suppression.html',
        },
      ],
    },
    forChildren: false,
    updated: '2026-12-10',
  },

  // Contrée 1.4.0 (14) — relu dans ~/StudioProjects/AppStore/Contree (`main`,
  // d906d3f) le 29 novembre 2026. `project.yml` : GoogleMobileAds 13, UMP,
  // adaptateurs de médiation Liftoff Monetize et Unity Ads, FirebaseAnalytics
  // + FirebaseAnalyticsIdentitySupport (IDFA si ATT accepté) + Crashlytics,
  // iPhone seul (`TARGETED_DEVICE_FAMILY` 1). `Ads/AdsManager.swift` : UMP puis
  // ATT au lancement, interstitiel (une manche sur deux, 90 s minimum,
  // `AdConfig.swift`) et vidéo récompensée (pause de 30 min sans pub, pièces,
  // double gain, indice), aucune bannière, aucun `presentPrivacyOptionsForm`
  // (`umpReopen: false`), aucune `RequestConfiguration` (`familyContent:
  // false`). Médiation décrite dans `ads.notes`, pas dans `mediation` : le
  // relais du consentement n'a pas été vérifié sur appareil.
  // `Ads/AdRevenueReporter.swift` : revenu de chaque impression envoyé à
  // Firebase. `Engine/AnalyticsService.swift` : aucun interrupteur dans l'app.
  // `Store/StoreManager.swift` : removeads + 3 packs de pièces. Game Center :
  // `GameCenterManager.swift` (connexion au lancement) et `MatchManager.swift`
  // (GKMatch, partie rapide ou privée par code, aucun chat) ; aucun classement.
  contree: {
    platforms: ['iOS'],
    localData: [
      { fr: 'partie et manche en cours', en: 'game and round in progress' },
      { fr: 'statistiques de vos parties', en: 'your game statistics' },
      { fr: 'pièces, dos de cartes et cosmétiques achetés', en: 'coins, card backs and cosmetics bought' },
      { fr: 'progression du tutoriel', en: 'tutorial progress' },
      {
        fr: 'réglages, état de l’achat « Sans publicité », fin de la pause publicitaire et compteurs de la demande de note',
        en: 'settings, “Ad-free” purchase status, end of the ad break and rating request counters',
      },
    ],
    ads: {
      network: 'Google AdMob',
      formats: ['interstitial', 'rewarded'],
      ump: true,
      att: true,
      umpReopen: false,
      familyContent: false,
      // Pas de `removedBy` : « Sans publicité » retire l'interstitiel, mais les
      // vidéos récompensées facultatives (pièces, double gain, indice) restent.
      notes: [
        {
          fr: "Une annonce plein écran (interstitiel) peut s'afficher entre deux manches, au plus une manche sur deux et une fois toutes les 90 secondes, jamais pendant le jeu ; l'achat « Sans publicité » la supprime. La vidéo récompensée est toujours facultative : elle ne se lance que si vous touchez son bouton (une demi-heure sans publicité, des pièces, doubler le gain d'une victoire, un indice). Le jeu n'affiche pas de bannière.",
          en: 'A full-screen ad (interstitial) may appear between two rounds, at most every other round and once every 90 seconds, never during play; the “Ad-free” purchase removes it. The rewarded video is always optional: it only starts if you tap its button (half an hour without ads, coins, doubling a win’s reward, a hint). The game shows no banners.',
        },
        {
          fr: "Le jeu intègre aussi, par la médiation AdMob, les SDK Unity Ads (Unity Technologies) et Liftoff Monetize (Vungle). Pour les enchères et les annonces qu'ils diffusent, ils peuvent traiter l'adresse IP, des informations sur l'appareil, des identifiants publicitaires ou liés à l'application et les interactions avec les annonces. Leurs politiques, où vous pouvez aussi exercer vos droits : https://unity.com/legal/game-player-and-app-user-privacy-policy et https://liftoff.io/privacy-policy/",
          en: 'Through AdMob mediation, the game also includes the Unity Ads (Unity Technologies) and Liftoff Monetize (Vungle) SDKs. For auctions and the ads they serve, they may process IP address, device information, advertising or app-related identifiers and interactions with ads. Their policies, under which you can also exercise your rights: https://unity.com/legal/game-player-and-app-user-privacy-policy and https://liftoff.io/privacy-policy/',
        },
      ],
    },
    purchases: [
      { kind: 'non-consumable', what: { fr: 'le retrait des annonces plein écran (« Sans publicité »)', en: 'the removal of full-screen ads (“Ad-free”)' }, productId: 'com.appcraft31.contree.removeads' },
      { kind: 'consumable', what: { fr: 'des pièces pour la boutique de dos de cartes (3 packs)', en: 'coins for the card back shop (3 packs)' }, productId: 'com.appcraft31.contree.coins.small' },
    ],
    analytics: {
      vendors: ['Firebase Analytics', 'Firebase Crashlytics'],
      optOut: false,
      anonymous: false,
      purpose: {
        fr: "comprendre comment le jeu est joué, l'améliorer et corriger ses plantages : parties et manches jouées, tutoriel, recherche et lancement de parties en ligne, pièces gagnées, achats et offre « Sans publicité », annonces demandées, affichées ou manquées, avec le revenu de chaque impression publicitaire, ainsi que les données automatiques de Firebase (identifiant d'instance, appareil, système, version, pays, sessions). Ces mesures servent aussi à suivre les revenus publicitaires du jeu. L'identifiant publicitaire de l'appareil (IDFA) ne leur est associé que si vous avez accepté la demande de suivi",
        en: 'understanding how the game is played, improving it and fixing crashes: games and rounds played, tutorial, online game searches and starts, coins earned, purchases and the “Ad-free” offer, ads requested, shown or missed, with the revenue of each ad impression, plus Firebase’s automatic data (instance identifier, device, operating system, version, country, sessions). These measurements are also used to track the game’s ad revenue. The device advertising identifier (IDFA) is only associated with them if you accepted the tracking request',
      },
    },
    network: {
      purpose: {
        fr: "charger les annonces et leur écran de consentement (Google, Unity Ads, Liftoff), envoyer les statistiques d'usage et les rapports de plantage à Firebase (Google), traiter les achats (Apple) et, avec Game Center, trouver des adversaires et jouer en ligne. La partie en solo contre l'ordinateur se joue hors ligne",
        en: 'loading ads and their consent form (Google, Unity Ads, Liftoff), sending usage statistics and crash reports to Firebase (Google), processing purchases (Apple) and, with Game Center, finding opponents and playing online. Solo games against the computer can be played offline',
      },
    },
    accounts: {
      service: 'Game Center',
      what: 'le multijoueur en ligne',
      bodyTitle: 'service',
      body: [
        {
          fr: "Contrée ne vous demande jamais de créer un compte. Au lancement, le jeu se connecte au compte Game Center déjà ouvert sur votre iPhone, s'il y en a un ; vous pouvez jouer en solo sans Game Center.",
          en: 'Contrée never asks you to create an account. At launch, the game connects to the Game Center account already signed in on your iPhone, if there is one; you can play solo without Game Center.',
        },
        {
          fr: "En ligne (partie rapide ou partie privée par code), Game Center, le service d'Apple, met les joueurs en relation : les autres joueurs de la table voient votre pseudonyme Game Center, et seuls les coups de jeu (enchères, cartes jouées) transitent entre les appareils. Il n'y a ni chat, ni message libre, ni classement. Ces échanges sont traités par Apple selon sa propre politique de confidentialité.",
          en: 'Online (quick game or private game with a code), Game Center, Apple’s service, connects the players: the other players at the table see your Game Center nickname, and only game moves (bids, cards played) travel between devices. There is no chat, no free-text message and no leaderboard. These exchanges are handled by Apple under its own privacy policy.',
        },
      ],
    },
    forChildren: false,
    updated: '2026-11-29',
  },

  // SquareLink 3.0 (Unity, slug historique `combo`) — lu dans
  // ~/StudioProjects/AppStore/squareLink/unity le 27 novembre 2026.
  // `AdMobAds.cs` : UMP puis ATT (`TrackingGate`), SDK lancé après la réponse ;
  // interstitiel (fin de partie, au plus toutes les 90 s, `AdPolicy`) et vidéo
  // récompensée (« Continuer », « Recommencer », indice), pas de bannière.
  // Premier lancement : consentement et ATT attendent la première tuile ou la
  // fin de l'introduction (`DeferStartUntilFirstMove`, d'où `attDetail`).
  // Rangée « Confidentialité » des Réglages (`ShowPrivacyOptionsForm`) quand UMP
  // l'exige (`umpReopen: true`) ; aucune `RequestConfiguration`
  // (`familyContent: false`). Médiation Unity Ads et Liftoff (Vungle) décrite
  // dans `ads.notes` et non dans `mediation` : le relais du consentement n'a pas
  // été vérifié sur appareil. `FirebaseAnalyticsSink.cs` : Firebase Analytics +
  // Crashlytics en build release, indépendamment d'UMP et d'ATT (pas d'IDFA).
  // `UgsAnalyticsSink.cs` : Unity Analytics démarré avec le consentement TCF
  // (ou hors RGPD), arrêté s'il est retiré. `UgsLeaderboard.cs` : connexion
  // anonyme Unity, pseudo généré par UGS, classements `infinite` et
  // `player_level`. Pas de suppression dans le jeu : demande par e-mail.
  // Achats (`PurchasesState.cs`) : removeads et cosmetics.pack ; le mode infini
  // n'est plus vendu. Game Center n'est plus utilisé.
  combo: {
    platforms: ['iOS', 'Android'],
    localData: [
      { fr: 'progression du mode Voyage (niveaux terminés, étoiles, meilleurs scores), records du mode Infini et niveau du joueur', en: 'Travel mode progress (completed levels, stars, best scores), Infinite mode records and player level' },
      { fr: 'défi du jour et partie en cours', en: 'daily challenge and game in progress' },
      { fr: 'cosmétiques choisis et achats', en: 'chosen cosmetics and purchases' },
      { fr: "scores en attente d'envoi au classement", en: 'scores waiting to be sent to the leaderboard' },
      { fr: 'réglages (sons, vibrations, apparence) et compteurs de sessions', en: 'settings (sounds, vibrations, appearance) and session counters' },
    ],
    notes: [
      {
        fr: "Ces données peuvent figurer dans la sauvegarde de votre appareil (iCloud ou compte Google), si elle est activée. Vos scores du classement mondial et des statistiques d'usage sont par ailleurs envoyés, comme décrit plus bas.",
        en: 'This data may be included in your device backup (iCloud or Google account), if enabled. Your global leaderboard scores and usage statistics are also sent, as described below.',
      },
      {
        fr: "Le jeu vous propose de temps en temps de le noter, par l'outil de notation de l'App Store ou de Google Play : la note et l'avis éventuel vont directement à Apple ou à Google, pas à nous.",
        en: 'From time to time the game offers to let you rate it, through the App Store or Google Play rating tool: the rating and any review go straight to Apple or Google, not to us.',
      },
    ],
    ads: {
      network: 'Google AdMob',
      formats: ['interstitial', 'rewarded'],
      ump: true,
      att: true,
      attDetail: {
        fr: "Sur iOS, le système vous demande si vous autorisez le suivi de votre activité ; au premier lancement, cette demande attend votre première tuile posée ou la fin de l'introduction. Si vous refusez, aucun identifiant publicitaire (IDFA) n'est partagé et les annonces ne sont pas personnalisées.",
        en: 'On iOS, the system asks whether you allow tracking of your activity; on first launch, this request waits until you place your first tile or finish the introduction. If you decline, no advertising identifier (IDFA) is shared and ads are not personalised.',
      },
      umpReopen: true,
      familyContent: false,
      notes: [
        {
          fr: "Le SDK publicitaire ne charge aucune annonce avant vos réponses à l'écran de consentement (là où le RGPD s'applique) et, sur iOS, à la demande de suivi. Là où le consentement est requis, la rangée « Confidentialité » des Réglages du jeu rouvre ce formulaire.",
          en: 'The ad SDK loads no ads until you have answered the consent form (where the GDPR applies) and, on iOS, the tracking request. Where consent is required, the “Privacy” row in the game Settings reopens this form.',
        },
        {
          fr: "Une annonce plein écran (interstitiel) peut s'afficher en fin de partie, quand vous rejouez ou revenez au menu, au plus une fois toutes les 90 secondes ; l'achat « Sans publicité » la supprime. La vidéo récompensée est toujours facultative : elle ne se lance que si vous touchez son bouton (continuer ou recommencer une partie, obtenir une indication). Le jeu n'affiche pas de bannière.",
          en: 'A full-screen ad (interstitial) may be shown at the end of a game, when you play again or go back to the menu, at most once every 90 seconds; the “Remove Ads” purchase removes it. The rewarded video is always optional: it only starts if you tap its button (to continue or restart a game, or get a hint). The game shows no banners.',
        },
        {
          fr: "Le jeu intègre aussi, par la médiation AdMob, les SDK Unity Ads (Unity Technologies) et Liftoff Monetize (Vungle). Pour les enchères et les annonces qu'ils diffusent, ils peuvent traiter l'adresse IP, des informations sur l'appareil, des identifiants publicitaires ou liés à l'application et les interactions avec les annonces. Leurs politiques, où vous pouvez aussi exercer vos droits : https://unity.com/legal/game-player-and-app-user-privacy-policy et https://liftoff.ai/privacy-policy/",
          en: 'Through AdMob mediation, the game also includes the Unity Ads (Unity Technologies) and Liftoff Monetize (Vungle) SDKs. For auctions and the ads they serve, they may process IP address, device information, advertising or app-related identifiers and interactions with ads. Their policies, under which you can also exercise your rights: https://unity.com/legal/game-player-and-app-user-privacy-policy and https://liftoff.ai/privacy-policy/',
        },
        {
          fr: "Sur Android, l'identifiant publicitaire se réinitialise ou se supprime dans les réglages du système ; sur iOS, l'autorisation de suivi se modifie dans Réglages > Confidentialité et sécurité > Suivi.",
          en: 'On Android, the advertising ID can be reset or deleted in the system settings; on iOS, tracking permission is changed in Settings > Privacy & Security > Tracking.',
        },
      ],
    },
    purchases: [
      {
        kind: 'non-consumable',
        what: { fr: 'le retrait des annonces plein écran (« Sans publicité »)', en: 'the removal of full-screen ads (“Remove Ads”)' },
        productId: 'com.appcraft31.squarelink.removeads',
      },
      {
        kind: 'non-consumable',
        what: { fr: 'un pack de cosmétiques (thèmes de tuiles et de plateau, apparences de mascotte)', en: 'a cosmetics pack (tile and board themes, mascot skins)' },
        productId: 'com.appcraft31.squarelink.cosmetics.pack',
      },
    ],
    analytics: {
      vendors: ['Firebase Analytics', 'Firebase Crashlytics', 'Unity Analytics'],
      optOut: false,
      anonymous: false,
      purpose: {
        fr: "comprendre comment le jeu est joué, l'améliorer et corriger ses plantages : parties commencées et terminées (mode, score, tuiles posées, séries), introduction et tutoriel, écrans vus, annonces proposées, vues ou en échec (et leur revenu estimé), achat « Sans publicité », ainsi que les données automatiques de Firebase et d'Unity (identifiant propre à l'installation, appareil, système, version du jeu, pays, sessions) et les rapports de plantage avec leurs diagnostics. Aucun nom, adresse e-mail ni identifiant publicitaire n'y est associé : Firebase utilise un identifiant d'instance, Unity un identifiant d'installation et l'identifiant de joueur Unity. Firebase Analytics et Crashlytics fonctionnent quel que soit votre choix publicitaire, et le jeu ne propose pas de réglage pour les couper. Unity Analytics, lui, ne démarre là où le RGPD s'applique qu'avec votre consentement donné dans l'écran de consentement, et s'arrête si vous le retirez (rangée « Confidentialité » des Réglages) ; ailleurs, il fonctionne sans demande préalable. Google (https://policies.google.com/privacy) et Unity Technologies (https://unity.com/legal/game-player-and-app-user-privacy-policy) traitent ces données",
        en: 'understanding how the game is played, improving it and fixing crashes: games started and finished (mode, score, tiles placed, streaks), introduction and tutorial, screens viewed, ads offered, shown or failed (and their estimated revenue), the “Remove Ads” purchase, plus Firebase’s and Unity’s automatic data (installation identifier, device, operating system, game version, country, sessions) and crash reports with their diagnostics. No name, email address or advertising identifier is attached: Firebase uses an instance identifier, Unity an installation identifier and the Unity player identifier. Firebase Analytics and Crashlytics run whatever your advertising choice, and the game has no setting to turn them off. Unity Analytics, where the GDPR applies, only starts with the consent you give in the consent form, and stops if you withdraw it (“Privacy” row in Settings); elsewhere, it runs without prior request. Google (https://policies.google.com/privacy) and Unity Technologies (https://unity.com/legal/game-player-and-app-user-privacy-policy) process this data',
      },
    },
    network: {
      purpose: {
        fr: "charger les annonces et l'écran de consentement (Google, Unity Ads, Liftoff), envoyer les statistiques d'usage et les rapports de plantage (Firebase, Unity Analytics), publier et afficher le classement mondial (Unity Gaming Services) et traiter les achats (Apple, Google). Le jeu se joue hors ligne ; sans réseau, seul le classement est indisponible et les scores attendent sur l'appareil",
        en: 'loading ads and the consent form (Google, Unity Ads, Liftoff), sending usage statistics and crash reports (Firebase, Unity Analytics), posting and showing the global leaderboard (Unity Gaming Services) and processing purchases (Apple, Google). The game plays offline; without a network, only the leaderboard is unavailable and scores wait on the device',
      },
    },
    accounts: {
      service: 'Unity Gaming Services',
      what: 'le classement mondial',
      bodyTitle: 'service',
      body: [
        {
          fr: "SquareLink ne vous demande jamais de créer un compte, ni adresse e-mail, ni mot de passe. Il ne propose ni messagerie ni contenu à saisir, et n'utilise plus Game Center.",
          en: 'SquareLink never asks you to create an account, nor for an email address or a password. It has no chat or user-entered content, and no longer uses Game Center.',
        },
        {
          fr: "Classement mondial. SquareLink utilise Unity Authentication et Unity Leaderboards, des services de Unity Technologies. Le jeu se connecte automatiquement à un compte de joueur anonyme : un identifiant de joueur Unity, conservé sur l'appareil, et un pseudo généré automatiquement par Unity, sans lien avec votre identité et non modifiable.",
          en: 'Global leaderboard. SquareLink uses Unity Authentication and Unity Leaderboards, services provided by Unity Technologies. The game automatically signs in to an anonymous player account: a Unity player identifier, kept on the device, and a nickname generated automatically by Unity, unrelated to your identity and not editable.',
        },
        {
          fr: "Le jeu envoie votre meilleur score du mode Infini et votre niveau de joueur. Sans connexion, l'envoi attend sur l'appareil. Votre pseudo, votre rang, votre meilleur score et votre niveau sont visibles des autres joueurs.",
          en: 'The game sends your best Infinite mode score and your player level. Without a connection, it waits on your device. Your nickname, rank, best score and level are visible to other players.',
        },
        {
          fr: "Unity reçoit aussi les informations techniques nécessaires à la connexion, dont votre adresse IP, et les traite selon sa politique de confidentialité : https://unity.com/legal/privacy-policy",
          en: 'Unity also receives the technical information needed for the connection, including your IP address, and processes it under its privacy policy: https://unity.com/legal/privacy-policy',
        },
        {
          fr: "Le jeu ne propose pas de suppression intégrée, et désinstaller le jeu n'efface pas ces données. Pour faire supprimer votre compte de classement anonyme, vos scores et les données d'analyse associées, écrivez à appcraft31@gmail.com en indiquant votre pseudo tel qu'affiché dans le classement : nous les supprimons sous 30 jours, demandons à Unity d'effacer les statistiques d'usage rattachées, et vous le confirmons par e-mail. Procédure détaillée : https://appcraft31.app/privacy/combo-suppression.html",
          en: 'The game has no built-in deletion, and uninstalling it does not erase this data. To have your anonymous leaderboard account, your scores and the related analytics data deleted, email appcraft31@gmail.com with your nickname as shown in the leaderboard: we delete them within 30 days, ask Unity to erase the linked usage statistics, and confirm by email. Full procedure: https://appcraft31.app/privacy/combo-suppression.html',
        },
      ],
    },
    forChildren: false,
    updated: '2026-11-27',
  },

  // GraviWords 2.0.1 (iOS) — relu dans le code Swift le 22 novembre 2026.
  // `RewardedAdManager.swift` : vidéo récompensée seulement, ni UMP ni restriction de contenu.
  // `ContentView.startTrackingFlow` : ATT après la première partie, puis Firebase Analytics et
  // AdMob, quelle que soit la réponse (`anonymous: false`, `optOut: false`).
  // Conservation lue dans la propriété GA4 540122450 : événements 2 mois, utilisateurs 14 mois.
  // GraviWords 3.0 (Unity, iOS et Android) — relu le 23 novembre 2026 dans le dépôt graviword, dossier unity/.
  // `AdMobRewardedAds.cs` : UMP sur Android seulement, iOS inchangé. Pas de google-services.json : aucune
  // mesure sur Android. `UnityLeaderboards.cs` + Cloud Code `delete_player_data` : compte anonyme Unity,
  // record et score du défi publiés, suppression dans le jeu. Play Jeux ne démarre qu'avec un projet
  // (`AndroidIds.PlayGamesProject`) ; Game Center ne garde que les succès en 3.0.
  // Textes des classements validés par Nicolas le 23/11/2026 (docs/confidentialite/3-classements-proposition.md).
  // Pubs 3.0 (branche feat/unity-pubs, docs/confidentialite/4-pubs-proposition.md) : `GameConfig.CoinAdsPerDay` = 5,
  // interstitiel toutes les 2 parties (`GameState.InterstitialDue`), Unity Ads 4.21 par la médiation AdMob
  // (adaptateur 3.22.0, enchères). Décrit en note et non dans `mediation` : la phrase type affirme que le choix
  // de l'écran de consentement est relayé, or iOS n'a pas d'UMP et le relais n'est pas vérifié sur Android.
  // 10 décembre 2026 : médiation AdMob → Liftoff Monetize (adaptateur 5.7.10, après la 3.0.0)
  // décrite dans une note `ads.notes` distincte, la note Unity Ads restant datée de la 3.0.
  graviwords: {
    platforms: ['iOS', 'Android'],
    cloudSync: true,
    localData: [
      { fr: 'pièces et pouvoirs débloqués', en: 'coins and unlocked powers' },
      { fr: 'record, score et série du défi du jour', en: 'best score, daily challenge score and streak' },
      { fr: 'succès déjà signalés', en: 'achievements already reported' },
      { fr: 'réglages', en: 'settings' },
    ],
    notes: [
      {
        fr: "Ces données peuvent figurer dans la sauvegarde de votre appareil, si elle est activée. Certains résultats de jeu sont aussi transmis, comme décrit plus bas : sur iOS à Game Center et à Firebase Analytics, sur Android à Google Play Jeux et, à partir de la version 3.0, aux classements en ligne de Unity. Sur Android, la copie se supprime depuis les réglages de sauvegarde du compte Google.",
        en: 'This data may be included in your device backup, if enabled. Some gameplay results are also sent, as described below: on iOS to Game Center and Firebase Analytics, on Android to Google Play Games and, from version 3.0, to Unity’s online leaderboards. On Android, the copy is deleted from the Google account backup settings.',
      },
    ],
    ads: {
      network: 'Google AdMob',
      formats: ['rewarded', 'interstitial'],
      ump: false,
      att: true,
      attDetail: {
        fr: "Sur iOS, le système vous demande, après votre première partie, si vous autorisez le suivi de votre activité. La publicité et la mesure d'audience démarrent après votre réponse, quelle qu'elle soit. Si vous refusez, l'identifiant publicitaire (IDFA) n'est pas communiqué.",
        en: 'On iOS, the system asks after your first game whether you allow tracking of your activity. Ads and analytics start once you have answered, whatever your answer. If you decline, the advertising identifier (IDFA) is not shared.',
      },
      familyContent: false,
      notes: [
        {
          fr: "Les vidéos sont facultatives et ne se lancent que si vous touchez leur bouton : 5 par jour au plus pour gagner des pièces, et le sauvetage en fin de partie. Jusqu'à la version 2.0.1, ce sont les seules annonces du jeu. À partir de la version 3.0, une annonce plein écran (interstitiel) s'affiche aussi toutes les deux parties, en quittant l'écran de fin de partie. Google peut aussi traiter l'adresse IP, dont se déduit une position approximative, et des diagnostics, à des fins de publicité, d'analyse et de prévention de la fraude.",
          en: 'Videos are optional and only start when you tap their button: up to 5 a day to earn coins, plus the rescue at the end of a game. Up to version 2.0.1, these are the only ads in the game. From version 3.0, a full-screen ad (interstitial) is also shown every two games, when leaving the game-over screen. Google may also process the IP address, from which an approximate location is derived, and diagnostics, for advertising, analytics and fraud prevention.',
        },
        {
          fr: "À partir de la version 3.0, le jeu intègre aussi le SDK Unity Ads (Unity Technologies), qui participe aux enchères de la médiation AdMob. Pour ces enchères et pour les annonces qu'il diffuse, Unity peut traiter l'adresse IP, des informations sur l'appareil, des identifiants publicitaires ou liés à l'application et les interactions avec les annonces. Politique d'Unity, auprès de qui vous pouvez aussi exercer vos droits : https://unity.com/legal/game-player-and-app-user-privacy-policy",
          en: 'From version 3.0, the game also includes the Unity Ads SDK (Unity Technologies), which bids through AdMob mediation. For these auctions and for the ads it serves, Unity may process IP address, device information, advertising or app-related identifiers and interactions with ads. Unity’s policy, under which you can also exercise your rights: https://unity.com/legal/game-player-and-app-user-privacy-policy',
        },
        {
          fr: "Le jeu intègre aussi, par la médiation AdMob, le SDK Liftoff Monetize (Vungle). Pour les enchères et les annonces qu'il diffuse, il peut traiter l'adresse IP, des informations sur l'appareil, des identifiants publicitaires ou liés à l'application et les interactions avec les annonces. Sa politique, où vous pouvez aussi exercer vos droits : https://liftoff.ai/privacy-policy/",
          en: "Through AdMob mediation, the game also includes the Liftoff Monetize (Vungle) SDK. For auctions and the ads it serves, it may process IP address, device information, advertising or app-related identifiers and interactions with ads. Its policy, under which you can also exercise your rights: https://liftoff.ai/privacy-policy/",
        },
        {
          fr: "Sur Android, un formulaire Google recueille vos choix lorsque la loi l'exige ; ils se modifient alors dans Réglages > Choix publicitaires. L'identifiant publicitaire se réinitialise ou se supprime dans les réglages Android.",
          en: 'On Android, a Google form collects your choices where the law requires it; you can then change them in Settings > Ad privacy choices. The advertising ID can be reset or deleted in Android settings.',
        },
      ],
    },
    purchases: [
      {
        kind: 'consumable',
        what: { fr: 'des pièces pour la boutique de pouvoirs (3 paliers)', en: 'coins for the power shop (3 tiers)' },
        productId: 'com.appcraft31.graviword.coins.small',
      },
    ],
    analytics: {
      vendors: ['Firebase Analytics (Google)'],
      optOut: false,
      anonymous: false,
      purpose: {
        fr: "comprendre, sur iOS uniquement (aucune mesure sur Android), comment le jeu est joué et l'améliorer : parties, scores, durée, longueur des mots, combos, pouvoirs, défi du jour, tutoriel, partages, ouvertures par lien, vidéos récompensées et achats de pièces, ainsi que les données automatiques de Firebase (identifiant de l'installation, appareil, système, version du jeu, pays, langue, sessions). Les événements de la première partie attendent sur l'appareil votre réponse à la demande de suivi, puis sont envoyés. Les événements sont conservés 2 mois et les données liées à un identifiant 14 mois après la dernière activité ; le jeu ne propose pas de réglage pour couper cette mesure",
        en: 'understanding, on iOS only (no measurement on Android), how the game is played and improving it: games, scores, duration, word length, combos, powers, daily challenge, tutorial, shares, link opens, rewarded videos and coin purchases, plus Firebase’s automatic data (installation identifier, device, operating system, game version, country, language, sessions). Events from the first game wait on the device until you answer the tracking request, then are sent. Events are kept for 2 months and data linked to an identifier for 14 months after the last activity; the game has no setting to turn this measurement off',
      },
    },
    network: {
      purpose: {
        fr: "charger les annonces (Google, Unity Ads à partir de la version 3.0, et Liftoff Monetize), envoyer la mesure d'audience (iOS), les scores et les succès, publier les classements en ligne à partir de la version 3.0, et traiter les achats. Les parties elles-mêmes se jouent hors ligne",
        en: 'loading ads (Google, Unity Ads from version 3.0, and Liftoff Monetize), sending analytics (iOS), scores and achievements, posting the online leaderboards from version 3.0, and processing purchases. The games themselves play offline',
      },
    },
    accounts: {
      service: 'Unity Gaming Services',
      what: 'les classements en ligne',
      bodyTitle: 'service',
      body: [
        {
          fr: "GraviWords ne vous demande jamais de créer un compte, ni adresse e-mail, ni mot de passe.",
          en: 'GraviWords never asks you to create an account, nor for an email address or a password.',
        },
        {
          fr: "Classements en ligne. À partir de la version 3.0, GraviWords utilise Unity Authentication, Unity Leaderboards et Unity Cloud Code, des services de Unity Technologies. À la fin de votre première partie, ou dès que vous ouvrez le classement, Unity crée un compte de joueur anonyme : un identifiant et un pseudo tirés au hasard, sans nom, adresse e-mail ni mot de passe.",
          en: 'Online leaderboards. From version 3.0, GraviWords uses Unity Authentication, Unity Leaderboards and Unity Cloud Code, services provided by Unity Technologies. At the end of your first game, or as soon as you open the leaderboard, Unity creates an anonymous player account: a random identifier and nickname, with no name, email address or password.',
        },
        {
          fr: "À la fin de chaque partie, le jeu envoie votre record et, pour le défi du jour, votre score. Sans connexion, ils attendent sur l'appareil et partent plus tard. Un record obtenu avec une version précédente part aussi. Votre pseudo, votre rang et vos scores sont visibles des autres joueurs. Pour arrêter cet envoi, supprimez votre compte de classement.",
          en: 'After each game, the app sends your best score and, for the daily challenge, that game’s score. Without a connection they wait on your device and are sent later. A best score from an earlier version is sent too. Your nickname, rank and scores are visible to other players. To stop this, delete your leaderboard account.',
        },
        {
          fr: "Unity reçoit aussi les informations techniques nécessaires à la connexion, dont votre adresse IP, et les traite selon sa politique de confidentialité : https://unity.com/legal/privacy-policy",
          en: 'Unity also receives the technical information needed for the connection, including your IP address, and processes it under its privacy policy: https://unity.com/legal/privacy-policy',
        },
        {
          fr: "Le classement des records est conservé sans limite de durée. Celui de chaque défi est remis à zéro chaque semaine sans copie archivée. Désinstaller le jeu n'efface pas ces données.",
          en: 'The best-score leaderboard is kept indefinitely. Each daily leaderboard is reset every week, with no archived copy. Uninstalling the game does not erase this data.',
        },
        {
          fr: "Pour les effacer, touchez « Supprimer mon compte de classement » dans les réglages ou au bas du classement : votre compte, votre pseudo et vos scores en ligne sont supprimés, dès que l'appareil est connecté, et plus aucun score ne part. Si vous revenez depuis le classement, un nouveau compte est créé. Vous pouvez aussi écrire à appcraft31@gmail.com avec votre pseudo et votre score, affichés dans le classement. Marche à suivre : https://appcraft31.app/privacy/graviwords-suppression.html",
          en: 'To erase it, tap "Delete my leaderboard account" in the settings or at the bottom of the leaderboard: your account, nickname and online scores are deleted as soon as the device is online, and no more scores are sent. If you rejoin from the leaderboard, a new account is created. You can also email appcraft31@gmail.com with your nickname and score, as shown in the leaderboard. Step-by-step: https://appcraft31.app/privacy/graviwords-suppression.html',
        },
        {
          fr: "Game Center et Google Play Jeux. Si vous êtes connecté à Game Center (iOS) ou à Google Play Jeux (Android), le service d'Apple ou de Google reçoit vos succès, et jusqu'à la version 2.0.1 vos scores sur iOS, et les associe à votre profil, selon ses propres règles.",
          en: 'Game Center and Google Play Games. If you are signed in to Game Center (iOS) or Google Play Games (Android), Apple’s or Google’s service receives your achievements, and up to version 2.0.1 your scores on iOS, and links them to your profile, under its own rules.',
        },
      ],
    },
    forChildren: false,
    updated: '2026-12-10',
  },

  // Orbis 3.0.2 — lu dans ~/StudioProjects/En_developpement/Orbis_Unity le
  // 22 novembre 2026 (Unity 6, remplace l'app Swift 2.x sous le même identifiant).
  // `AdMobAds.cs` : UMP puis ATT, interstitiel et vidéo récompensée, formulaire
  // rouvrable là où il est requis, aucune restriction de contenu. `ConsentGate` :
  // Firebase Analytics et Unity Analytics exigent les finalités TCF 1, 7 et 8 sous
  // RGPD ; Crashlytics n'attend que la réponse ATT. Unity Ads et Liftoff sont
  // décrits dans `ads.notes` et non dans `mediation` : le relais du consentement
  // n'a pas été vérifié sur appareil. « Supprimer les pubs » ne coupe que les
  // interstitiels (`AdPacing`), d'où une note plutôt que `removedBy`.
  // Sauvegarde : `orbis_save.json` dans persistentDataPath, copié par la
  // sauvegarde iCloud de l'appareil sur iOS (d'où `cloudSync`).
  //
  // Android ajouté le 2 décembre 2026 (`com.appcraft31.orbis`, nouvelle app
  // Google Play, même jeu Unity que la 3.0 iOS). AdMob + UMP, interstitiel et
  // vidéo récompensée, identifiant publicitaire Android (AD_ID) ; pas de
  // médiation Unity Ads ni Liftoff sur Android pour l'instant, pas d'ATT.
  // Firebase (projet orbis-3b4c6) et Unity Analytics avec les mêmes règles de
  // consentement ; `TrackingGate` n'attend rien sur Android, d'où Crashlytics
  // actif sans demande de suivi. Achats par Google Play Billing (Unity IAP),
  // mêmes produits. Sauvegarde dans le stockage privé de l'app, sans iCloud :
  // `rightsUninstallDetail` remplace la phrase type sur la copie iCloud. Rien
  // n'est affirmé sur la sauvegarde Google de l'appareil. Notifications locales
  // (autorisation demandée sur Android 13+). Ni Google Play Jeux ni compte.
  // Fiche « Sécurité des données » : position approximative, historique des
  // achats, interactions, journaux de plantage, diagnostics, identifiants
  // d'appareil ; chiffrées en transit ; partage avec AdMob ; suppression sur
  // demande par e-mail.
  orbis: {
    platforms: ['iOS', 'Android'],
    cloudSync: true,
    localData: [
      { fr: 'progression, meilleurs scores, missions et défi du jour', en: 'progress, best scores, missions and daily challenge' },
      { fr: 'Éclats, coffres, objets débloqués et achats', en: 'Shards, chests, unlocked items and purchases' },
      { fr: 'réglages et rappels programmés', en: 'settings and scheduled reminders' },
    ],
    ads: {
      network: 'Google AdMob',
      formats: ['interstitial', 'rewarded'],
      ump: true,
      att: true,
      familyContent: false,
      notes: [
        {
          fr: "Sur iOS, le jeu intègre aussi, par la médiation AdMob, les SDK Unity Ads (Unity Technologies) et Liftoff Monetize (Vungle). Pour les enchères et les annonces qu'ils diffusent, ils peuvent traiter l'adresse IP, des informations sur l'appareil, des identifiants publicitaires ou liés à l'application et les interactions avec les annonces. Leurs politiques, où vous pouvez aussi exercer vos droits : https://unity.com/legal/game-player-and-app-user-privacy-policy et https://liftoff.ai/privacy-policy/. La version Android n'intègre pas ces deux régies : seul Google AdMob y diffuse les annonces.",
          en: 'On iOS, through AdMob mediation, the game also includes the Unity Ads (Unity Technologies) and Liftoff Monetize (Vungle) SDKs. For auctions and the ads they serve, they may process IP address, device information, advertising or app-related identifiers and interactions with ads. Their policies, under which you can also exercise your rights: https://unity.com/legal/game-player-and-app-user-privacy-policy and https://liftoff.ai/privacy-policy/. The Android version does not include these two networks: only Google AdMob serves ads there.',
          ja: 'iOS 版では、AdMob メディエーションを通じて Unity Ads（Unity Technologies）と Liftoff Monetize（Vungle）の SDK も組み込まれています。これらはオークションと配信する広告のために、IP アドレス、端末に関する情報、広告識別子やアプリに関連する識別子、広告とのやり取りを処理することがあります。各社のポリシー（権利の行使もこちらから可能です）：https://unity.com/legal/game-player-and-app-user-privacy-policy および https://liftoff.ai/privacy-policy/ 。Android 版にはこの 2 社は組み込まれておらず、広告を配信するのは Google AdMob だけです。',
          ko: 'iOS 버전에는 AdMob 미디에이션을 통해 Unity Ads(Unity Technologies)와 Liftoff Monetize(Vungle) SDK도 포함되어 있습니다. 이들은 입찰과 게재하는 광고를 위해 IP 주소, 기기 정보, 광고 식별자나 앱 관련 식별자, 광고와의 상호작용을 처리할 수 있습니다. 각 사의 정책(권리 행사도 가능): https://unity.com/legal/game-player-and-app-user-privacy-policy 및 https://liftoff.ai/privacy-policy/ . Android 버전에는 이 두 광고 네트워크가 포함되어 있지 않으며, 광고는 Google AdMob만 게재합니다.',
          es: 'En iOS, el juego también integra, mediante la mediación de AdMob, los SDK de Unity Ads (Unity Technologies) y Liftoff Monetize (Vungle). Para las subastas y los anuncios que muestran, pueden tratar la dirección IP, información sobre el dispositivo, identificadores publicitarios o vinculados a la aplicación y las interacciones con los anuncios. Sus políticas, donde también puedes ejercer tus derechos: https://unity.com/legal/game-player-and-app-user-privacy-policy y https://liftoff.ai/privacy-policy/. La versión para Android no integra estas dos redes: allí solo Google AdMob muestra anuncios.',
          de: 'Unter iOS enthält das Spiel über die AdMob-Vermittlung außerdem die SDKs von Unity Ads (Unity Technologies) und Liftoff Monetize (Vungle). Für die Auktionen und die von ihnen ausgelieferten Anzeigen können sie die IP-Adresse, Informationen über das Gerät, Werbe- oder App-bezogene Kennungen und Interaktionen mit Anzeigen verarbeiten. Ihre Richtlinien, bei denen Sie auch Ihre Rechte ausüben können: https://unity.com/legal/game-player-and-app-user-privacy-policy und https://liftoff.ai/privacy-policy/. Die Android-Version enthält diese beiden Netzwerke nicht: Dort liefert nur Google AdMob Anzeigen aus.',
        },
        {
          fr: "L'achat « Supprimer les pubs » et le pack de démarrage retirent les publicités entre les parties. Les vidéos facultatives qui donnent une récompense restent proposées.",
          en: 'The “Remove ads” purchase and the starter pack remove the ads shown between games. Optional rewarded videos are still offered.',
        },
      ],
    },
    purchases: [
      { kind: 'consumable', what: { fr: 'des coffres (3 tailles)', en: 'chests (3 sizes)' }, productId: 'orbis.chest.bronze' },
      { kind: 'consumable', what: { fr: "des Éclats, la monnaie du jeu (3 paliers)", en: 'Shards, the in-game currency (3 tiers)' }, productId: 'orbis.shards.500' },
      { kind: 'non-consumable', what: { fr: 'la suppression des publicités entre les parties', en: 'removal of ads between games' }, productId: 'orbis.noads' },
      { kind: 'non-consumable', what: { fr: 'le pack de démarrage (Éclats, objet exclusif, suppression des publicités entre les parties)', en: 'the starter pack (Shards, exclusive item, removal of ads between games)' }, productId: 'orbis.starter' },
    ],
    analytics: {
      vendors: ['Firebase Analytics', 'Firebase Crashlytics', 'Unity Analytics'],
      optOut: false,
      anonymous: false,
      purpose: {
        fr: "comprendre comment le jeu est utilisé, l'améliorer, corriger ses plantages et mesurer ses revenus publicitaires : sessions, identifiants propres à l'installation, modèle et système de l'appareil, langue, pays déduit de l'adresse IP, version du jeu, tutoriel, parties (mode, niveau, durée, score), défis et missions, objets débloqués, rappels, publicités proposées, vues, cliquées ou en échec et revenu de chaque annonce, ainsi que les rapports de plantage",
        en: 'understand how the game is used, improve it, fix crashes and measure its ad revenue: sessions, installation identifiers, device model and operating system, language, country inferred from the IP address, game version, tutorial, games (mode, level, duration, score), challenges and missions, unlocked items, reminders, ads offered, watched, clicked or failed and the revenue of each ad, as well as crash reports',
      },
    },
    network: {
      purpose: {
        fr: "le chargement des publicités (Google, ainsi que Unity Ads et Liftoff sur iOS) et de l'écran de consentement, l'envoi des statistiques (Firebase Analytics, Unity Analytics) et des rapports de plantage (Firebase Crashlytics), les achats (App Store ou Google Play) et, sur iOS, les classements (Game Center). Le jeu lui-même se joue hors ligne",
        en: 'loading ads (Google, plus Unity Ads and Liftoff on iOS) and the consent form, sending statistics (Firebase Analytics, Unity Analytics) and crash reports (Firebase Crashlytics), purchases (App Store or Google Play) and, on iOS, leaderboards (Game Center). The game itself can be played offline',
        ja: '広告（Google、iOS 版ではさらに Unity Ads と Liftoff）と同意画面の読み込み、統計（Firebase Analytics、Unity Analytics）とクラッシュレポート（Firebase Crashlytics）の送信、購入（App Store または Google Play）、そして iOS 版ではランキング（Game Center）。ゲーム自体はオフラインでも遊べます',
        ko: '광고(Google, iOS에서는 Unity Ads와 Liftoff도 포함)와 동의 화면 불러오기, 통계(Firebase Analytics, Unity Analytics)와 비정상 종료 보고서(Firebase Crashlytics) 전송, 구매(App Store 또는 Google Play), 그리고 iOS에서는 순위표(Game Center). 게임 자체는 오프라인으로도 즐길 수 있습니다',
        es: 'cargar los anuncios (Google y, en iOS, también Unity Ads y Liftoff) y la pantalla de consentimiento, enviar las estadísticas (Firebase Analytics, Unity Analytics) y los informes de fallos (Firebase Crashlytics), las compras (App Store o Google Play) y, en iOS, las clasificaciones (Game Center). El juego en sí se puede jugar sin conexión',
        de: 'das Laden der Werbung (Google sowie unter iOS Unity Ads und Liftoff) und des Einwilligungsformulars, das Senden der Statistiken (Firebase Analytics, Unity Analytics) und der Absturzberichte (Firebase Crashlytics), Käufe (App Store oder Google Play) und unter iOS die Bestenlisten (Game Center). Das Spiel selbst lässt sich offline spielen',
      },
    },
    accounts: {
      service: 'Game Center',
      what: 'les classements et les succès',
      bodyTitle: 'service',
      body: [
        {
          fr: "Orbis ne vous demande jamais de créer un compte. Sur iOS, Game Center est utilisé pour les classements et les succès : dans ce cadre, seul votre pseudonyme Game Center et vos scores sont transmis, par le service d'Apple. Sur Android, le jeu n'utilise pas Google Play Jeux et ne propose aucune connexion.",
          en: 'Orbis never asks you to create an account. On iOS, Game Center is used for leaderboards and achievements: only your Game Center nickname and your scores are sent, through Apple’s service. On Android, the game does not use Google Play Games and offers no sign-in.',
          ja: 'Orbis がアカウントの作成を求めることはありません。iOS 版では、ランキングと実績のために Game Center が使われます。その範囲で送信されるのは Game Center のニックネームとスコアだけであり、送信は Apple のサービスを通じて行われます。Android 版では Google Play ゲームは使われず、ログインの仕組みもありません。',
          ko: 'Orbis는 계정 생성을 요구하지 않습니다. iOS에서는 순위표와 업적을 위해 Game Center가 쓰이며, 그 범위에서 전송되는 것은 Game Center 닉네임과 점수뿐이고 전송은 Apple의 서비스를 통해 이루어집니다. Android에서는 Google Play 게임즈를 사용하지 않으며 로그인 기능도 없습니다.',
          es: 'Orbis nunca te pide crear una cuenta. En iOS, Game Center se usa para las clasificaciones y los logros: en ese marco solo se transmiten tu apodo de Game Center y tus puntuaciones, a través del servicio de Apple. En Android, el juego no usa Google Play Juegos y no ofrece ningún inicio de sesión.',
          de: 'Orbis verlangt nie, ein Konto anzulegen. Unter iOS wird Game Center für Bestenlisten und Erfolge genutzt: In diesem Rahmen werden nur Ihr Game-Center-Spitzname und Ihre Punktzahlen übermittelt, über den Dienst von Apple. Unter Android nutzt das Spiel Google Play Spiele nicht und bietet keine Anmeldung an.',
        },
      ],
    },
    extraSections: [
      {
        id: 'android',
        title: { fr: 'Android et Google Play', en: 'Android and Google Play', ja: 'Android と Google Play', ko: 'Android와 Google Play', es: 'Android y Google Play', de: 'Android und Google Play' },
        body: [
          {
            fr: "La version Android d'Orbis (com.appcraft31.orbis, distribuée sur Google Play) est le même jeu que la version iOS. Les rubriques ci-dessus s'y appliquent, avec les différences suivantes.",
            en: 'The Android version of Orbis (com.appcraft31.orbis, distributed on Google Play) is the same game as the iOS version. The sections above apply to it, with the following differences.',
            ja: 'Orbis の Android 版（com.appcraft31.orbis、Google Play で配信）は iOS 版と同じゲームです。上記の各項目が適用されますが、次の点が異なります。',
            ko: 'Orbis의 Android 버전(com.appcraft31.orbis, Google Play에서 배포)은 iOS 버전과 같은 게임입니다. 위의 각 항목이 적용되며, 다음과 같은 차이가 있습니다.',
            es: 'La versión para Android de Orbis (com.appcraft31.orbis, distribuida en Google Play) es el mismo juego que la versión para iOS. Los apartados anteriores se le aplican, con las siguientes diferencias.',
            de: 'Die Android-Version von Orbis (com.appcraft31.orbis, über Google Play vertrieben) ist dasselbe Spiel wie die iOS-Version. Die obigen Abschnitte gelten auch für sie, mit folgenden Unterschieden.',
          },
          {
            fr: "Pour en savoir plus : politique de confidentialité de Google (https://policies.google.com/privacy), utilisation par Google des données des sites et applications partenaires (https://policies.google.com/technologies/partner-sites), confidentialité de Firebase (https://firebase.google.com/support/privacy) et politique d'Unity (https://unity.com/legal/game-player-and-app-user-privacy-policy).",
            en: 'To learn more: Google’s privacy policy (https://policies.google.com/privacy), how Google uses information from sites or apps that use its services (https://policies.google.com/technologies/partner-sites), Firebase privacy (https://firebase.google.com/support/privacy) and Unity’s policy (https://unity.com/legal/game-player-and-app-user-privacy-policy).',
            ja: '詳しくは、Google のプライバシーポリシー（https://policies.google.com/privacy）、Google のサービスを使用するサイトやアプリから収集した情報の Google による使用（https://policies.google.com/technologies/partner-sites）、Firebase のプライバシー（https://firebase.google.com/support/privacy）、Unity のポリシー（https://unity.com/legal/game-player-and-app-user-privacy-policy）をご覧ください。',
            ko: '자세한 내용: Google 개인정보처리방침(https://policies.google.com/privacy), Google 서비스를 사용하는 사이트 또는 앱의 정보를 Google이 사용하는 방법(https://policies.google.com/technologies/partner-sites), Firebase 개인정보 보호(https://firebase.google.com/support/privacy), Unity 정책(https://unity.com/legal/game-player-and-app-user-privacy-policy).',
            es: 'Para saber más: política de privacidad de Google (https://policies.google.com/privacy), cómo usa Google la información de los sitios o aplicaciones que utilizan sus servicios (https://policies.google.com/technologies/partner-sites), privacidad de Firebase (https://firebase.google.com/support/privacy) y política de Unity (https://unity.com/legal/game-player-and-app-user-privacy-policy).',
            de: 'Mehr dazu: Datenschutzerklärung von Google (https://policies.google.com/privacy), wie Google Daten von Websites oder Apps verwendet, die Google-Dienste nutzen (https://policies.google.com/technologies/partner-sites), Datenschutz bei Firebase (https://firebase.google.com/support/privacy) und Richtlinie von Unity (https://unity.com/legal/game-player-and-app-user-privacy-policy).',
          },
        ],
        items: [
          {
            fr: "Publicité : les annonces (interstitiels entre les parties et vidéos récompensées facultatives) sont diffusées par Google AdMob seul, sans autre régie. Google peut utiliser l'identifiant publicitaire Android, que vous pouvez réinitialiser ou supprimer dans les réglages de l'appareil (Google → Annonces). L'écran de consentement Google (RGPD) est le même que sur iOS ; il n'y a pas de demande de suivi App Tracking Transparency, propre à iOS.",
            en: 'Advertising: ads (interstitials between games and optional rewarded videos) are served by Google AdMob alone, with no other network. Google may use the Android advertising ID, which you can reset or delete in the device settings (Google → Ads). The Google consent form (GDPR) is the same as on iOS; there is no App Tracking Transparency prompt, which is specific to iOS.',
            ja: '広告：広告（ゲームの合間のインタースティシャル広告と任意のリワード動画）は Google AdMob のみが配信し、ほかの広告ネットワークは使われません。Google は Android の広告 ID を使用することがあり、この ID は端末の設定（Google → 広告）でリセットまたは削除できます。Google の同意画面（GDPR）は iOS 版と同じです。iOS 固有の App Tracking Transparency の確認はありません。',
            ko: '광고: 광고(판과 판 사이의 전면 광고와 선택형 보상형 동영상)는 다른 광고 네트워크 없이 Google AdMob만 게재합니다. Google은 Android 광고 ID를 사용할 수 있으며, 이 ID는 기기 설정(Google → 광고)에서 재설정하거나 삭제할 수 있습니다. Google 동의 화면(GDPR)은 iOS와 같으며, iOS 전용인 App Tracking Transparency 요청은 없습니다.',
            es: 'Publicidad: los anuncios (intersticiales entre partidas y vídeos con recompensa opcionales) los muestra únicamente Google AdMob, sin ninguna otra red. Google puede usar el ID de publicidad de Android, que puedes restablecer o eliminar en los ajustes del dispositivo (Google → Anuncios). La pantalla de consentimiento de Google (RGPD) es la misma que en iOS; no hay solicitud de App Tracking Transparency, propia de iOS.',
            de: 'Werbung: Die Anzeigen (Interstitials zwischen den Partien und freiwillige Videos mit Belohnung) werden ausschließlich von Google AdMob ausgeliefert, ohne weiteres Netzwerk. Google kann die Android-Werbe-ID verwenden, die Sie in den Geräteeinstellungen (Google → Anzeigen) zurücksetzen oder löschen können. Das Einwilligungsformular von Google (DSGVO) ist dasselbe wie unter iOS; eine Abfrage per App Tracking Transparency, die es nur unter iOS gibt, entfällt.',
          },
          {
            fr: "Mesure d'audience : Firebase Analytics et Unity Analytics suivent les mêmes règles que sur iOS. Là où un consentement est requis, ils ne collectent qu'avec votre accord donné dans l'écran de consentement. Les rapports de plantage (Firebase Crashlytics) sont envoyés quel que soit ce choix.",
            en: 'Analytics: Firebase Analytics and Unity Analytics follow the same rules as on iOS. Where consent is required, they only collect with the agreement you give in the consent form. Crash reports (Firebase Crashlytics) are sent whatever that choice.',
            ja: '利用状況の計測：Firebase Analytics と Unity Analytics には iOS 版と同じルールが適用されます。同意が必要な地域では、同意画面で同意した場合にのみ収集が行われます。クラッシュレポート（Firebase Crashlytics）は、この選択にかかわらず送信されます。',
            ko: '이용 통계: Firebase Analytics와 Unity Analytics에는 iOS와 같은 규칙이 적용됩니다. 동의가 필요한 지역에서는 동의 화면에서 동의하신 경우에만 수집합니다. 비정상 종료 보고서(Firebase Crashlytics)는 이 선택과 관계없이 전송됩니다.',
            es: 'Medición de audiencia: Firebase Analytics y Unity Analytics siguen las mismas reglas que en iOS. Donde se requiere consentimiento, solo recogen datos con el acuerdo que des en la pantalla de consentimiento. Los informes de fallos (Firebase Crashlytics) se envían sea cual sea esa elección.',
            de: 'Reichweitenmessung: Für Firebase Analytics und Unity Analytics gelten dieselben Regeln wie unter iOS. Wo eine Einwilligung erforderlich ist, erheben sie Daten nur mit der Zustimmung, die Sie im Einwilligungsformular geben. Absturzberichte (Firebase Crashlytics) werden unabhängig von dieser Entscheidung gesendet.',
          },
          {
            fr: "Achats intégrés : ils passent par Google Play Billing. Les produits sont les mêmes que sur iOS (coffres, Éclats, suppression des publicités, pack de démarrage). Les données de paiement sont traitées par Google Play ; nous ne les recevons pas.",
            en: 'In-app purchases: they go through Google Play Billing. The products are the same as on iOS (chests, Shards, ad removal, starter pack). Payment data is processed by Google Play; we do not receive it.',
            ja: 'アプリ内購入：Google Play Billing を通じて行われます。商品は iOS 版と同じです（宝箱、星のかけら、広告の削除、スターターパック）。支払いデータは Google Play が処理し、当方が受け取ることはありません。',
            ko: '인앱 구매: Google Play 결제 시스템(Google Play Billing)을 통해 이루어집니다. 상품은 iOS와 같습니다(상자, 별조각, 광고 제거, 스타터 팩). 결제 데이터는 Google Play가 처리하며, 저희는 받지 않습니다.',
            es: 'Compras integradas: se realizan a través de Google Play Billing. Los productos son los mismos que en iOS (cofres, Fragmentos estelares, eliminación de anuncios, pack de inicio). Los datos de pago los trata Google Play; nosotros no los recibimos.',
            de: 'In-App-Käufe: Sie laufen über Google Play Billing. Die Produkte sind dieselben wie unter iOS (Truhen, Sternsplitter, Entfernen der Werbung, Starterpaket). Die Zahlungsdaten verarbeitet Google Play; wir erhalten sie nicht.',
          },
          {
            fr: "Sauvegarde : la progression est enregistrée uniquement sur l'appareil, dans le stockage privé de l'application. Il n'y a pas d'iCloud sur Android ; désinstaller le jeu efface ces données.",
            en: 'Saving: progress is stored only on the device, in the app’s private storage. There is no iCloud on Android; uninstalling the game erases this data.',
            ja: 'セーブ：進行状況は端末上のアプリ専用ストレージにのみ保存されます。Android には iCloud はなく、ゲームを削除するとこのデータは消えます。',
            ko: '저장: 진행 상황은 기기 안의 앱 전용 저장 공간에만 저장됩니다. Android에는 iCloud가 없으며, 게임을 삭제하면 이 데이터는 지워집니다.',
            es: 'Guardado: el progreso se guarda únicamente en el dispositivo, en el almacenamiento privado de la aplicación. En Android no hay iCloud; desinstalar el juego borra estos datos.',
            de: 'Speichern: Der Fortschritt wird nur auf dem Gerät gespeichert, im privaten Speicher der App. Unter Android gibt es kein iCloud; wenn Sie das Spiel deinstallieren, werden diese Daten gelöscht.',
          },
          {
            fr: "Notifications : le rappel du défi du jour est une notification locale, programmée sur l'appareil. Sur Android 13 et versions ultérieures, le jeu vous demande l'autorisation d'afficher des notifications ; vous pouvez la retirer à tout moment dans les réglages de l'appareil.",
            en: 'Notifications: the daily challenge reminder is a local notification, scheduled on the device. On Android 13 and later, the game asks for permission to show notifications; you can revoke it at any time in the device settings.',
            ja: '通知：デイリーチャレンジのリマインダーは、端末上で予約されるローカル通知です。Android 13 以降では、ゲームが通知の表示の許可を求めます。この許可は端末の設定からいつでも取り消せます。',
            ko: '알림: 오늘의 도전 알림은 기기에서 예약되는 로컬 알림입니다. Android 13 이상에서는 게임이 알림 표시 권한을 요청하며, 이 권한은 기기 설정에서 언제든지 철회할 수 있습니다.',
            es: 'Notificaciones: el recordatorio del reto del día es una notificación local, programada en el dispositivo. En Android 13 y versiones posteriores, el juego te pide permiso para mostrar notificaciones; puedes retirarlo en cualquier momento en los ajustes del dispositivo.',
            de: 'Benachrichtigungen: Die Erinnerung an die Tagesherausforderung ist eine lokale Benachrichtigung, die auf dem Gerät geplant wird. Ab Android 13 bittet das Spiel um die Erlaubnis, Benachrichtigungen anzuzeigen; Sie können sie jederzeit in den Geräteeinstellungen widerrufen.',
          },
          {
            fr: "Ce que le jeu n'utilise pas : ni compte ni connexion, ni Google Play Jeux, ni position précise, ni caméra, ni micro, ni contacts.",
            en: 'What the game does not use: no account or sign-in, no Google Play Games, no precise location, camera, microphone or contacts.',
            ja: 'ゲームが使わないもの：アカウントやログイン、Google Play ゲーム、正確な位置情報、カメラ、マイク、連絡先は使いません。',
            ko: '게임이 사용하지 않는 것: 계정이나 로그인, Google Play 게임즈, 정확한 위치, 카메라, 마이크, 연락처를 사용하지 않습니다.',
            es: 'Lo que el juego no usa: ni cuenta ni inicio de sesión, ni Google Play Juegos, ni ubicación precisa, ni cámara, ni micrófono, ni contactos.',
            de: 'Was das Spiel nicht nutzt: weder Konto noch Anmeldung, weder Google Play Spiele noch genauen Standort, Kamera, Mikrofon oder Kontakte.',
          },
          {
            fr: "Fiche « Sécurité des données » de Google Play : elle déclare la collecte de la position approximative, de l'historique des achats, des interactions avec l'application, des journaux de plantage, des diagnostics et des identifiants de l'appareil. Ces données sont chiffrées pendant leur transfert, et certaines sont partagées avec des partenaires publicitaires (Google AdMob). Vous pouvez en demander la suppression en écrivant à appcraft31@gmail.com.",
            en: 'Google Play “Data safety” section: it declares the collection of approximate location, purchase history, app interactions, crash logs, diagnostics and device identifiers. This data is encrypted in transit, and some of it is shared with advertising partners (Google AdMob). You can ask for it to be deleted by writing to appcraft31@gmail.com.',
            ja: 'Google Play の「データ セーフティ」欄：おおよその位置情報、購入履歴、アプリ内のアクション、クラッシュログ、診断情報、端末の識別子の収集を申告しています。これらのデータは転送時に暗号化され、一部は広告パートナー（Google AdMob）と共有されます。削除を希望される場合は appcraft31@gmail.com までご連絡ください。',
            ko: 'Google Play ‘데이터 보안’ 항목: 대략적인 위치, 구매 기록, 앱 상호작용, 비정상 종료 로그, 진단 정보, 기기 식별자의 수집을 신고하고 있습니다. 이 데이터는 전송 중에 암호화되며, 일부는 광고 파트너(Google AdMob)와 공유됩니다. 삭제를 원하시면 appcraft31@gmail.com으로 연락해 주십시오.',
            es: 'Apartado «Seguridad de los datos» de Google Play: declara la recogida de la ubicación aproximada, el historial de compras, las interacciones con la aplicación, los registros de fallos, los diagnósticos y los identificadores del dispositivo. Estos datos se cifran durante la transferencia y algunos se comparten con socios publicitarios (Google AdMob). Puedes pedir que se eliminen escribiendo a appcraft31@gmail.com.',
            de: 'Abschnitt „Datensicherheit“ bei Google Play: Er gibt die Erhebung des ungefähren Standorts, des Kaufverlaufs, der App-Interaktionen, der Absturzprotokolle, der Diagnosedaten und der Gerätekennungen an. Diese Daten werden bei der Übertragung verschlüsselt, und einige werden mit Werbepartnern (Google AdMob) geteilt. Sie können ihre Löschung beantragen, indem Sie an appcraft31@gmail.com schreiben.',
          },
        ],
      },
    ],
    rightsUninstallDetail: {
      fr: "Désinstaller l'application efface les données enregistrées sur l'appareil. Sur iOS, leur copie iCloud, elle, se supprime depuis les réglages iCloud de votre appareil (gestion du stockage).",
      en: 'Uninstalling the app erases the data stored on the device. On iOS, its iCloud copy is deleted from your device’s iCloud settings (Manage Storage).',
      ja: 'アプリを削除すると、端末に保存されたデータは消えます。iOS 版では、iCloud 上のコピーは端末の iCloud 設定（ストレージの管理）から削除できます。',
      ko: '앱을 삭제하면 기기에 저장된 데이터가 지워집니다. iOS에서는 iCloud 사본을 기기의 iCloud 설정(저장 공간 관리)에서 삭제할 수 있습니다.',
      es: 'Desinstalar la aplicación borra los datos guardados en el dispositivo. En iOS, su copia en iCloud se elimina desde los ajustes de iCloud del dispositivo (gestión del almacenamiento).',
      de: 'Wenn Sie die App deinstallieren, werden die auf dem Gerät gespeicherten Daten gelöscht. Unter iOS löschen Sie die iCloud-Kopie in den iCloud-Einstellungen Ihres Geräts (Speicher verwalten).',
    },
    forChildren: false,
    updated: '2026-12-02',
    notes: [
      {
        fr: "Sur iOS, ces données peuvent être copiées par la sauvegarde iCloud de l'appareil, si elle est activée. Sur Android, elles restent dans le stockage privé de l'application, sans iCloud (voir la rubrique « Android et Google Play »).",
        en: 'On iOS, this data may be copied by the device’s iCloud backup, if enabled. On Android, it stays in the app’s private storage, without iCloud (see the “Android and Google Play” section).',
        ja: 'iOS 版では、これらのデータは端末の iCloud バックアップが有効な場合、そこにコピーされることがあります。Android 版では iCloud はなく、アプリ専用ストレージに保存されます（「Android と Google Play」の項目を参照）。',
        ko: 'iOS에서는 기기의 iCloud 백업이 켜져 있으면 이 데이터가 복사될 수 있습니다. Android에서는 iCloud 없이 앱 전용 저장 공간에 보관됩니다(‘Android와 Google Play’ 항목 참조).',
        es: 'En iOS, estos datos pueden copiarse en la copia de seguridad de iCloud del dispositivo, si está activada. En Android, se quedan en el almacenamiento privado de la aplicación, sin iCloud (consulta el apartado «Android y Google Play»).',
        de: 'Unter iOS können diese Daten von der iCloud-Sicherung des Geräts kopiert werden, sofern sie aktiviert ist. Unter Android bleiben sie im privaten Speicher der App, ohne iCloud (siehe Abschnitt „Android und Google Play“).',
      },
      {
        fr: "À partir de la version 3.0.2, Firebase Analytics et Unity Analytics ne démarrent qu'après votre réponse à l'écran de consentement et, sur iOS, à la demande de suivi. Là où le RGPD s'applique, ils exigent votre accord au stockage sur l'appareil et à la mesure des annonces et des contenus. Vous pouvez le retirer dans Réglages → Confidentialité : la collecte s'arrête, sans effacer les données déjà envoyées, dont vous pouvez demander la suppression en nous écrivant. Là où aucun consentement n'est requis, le jeu ne propose pas de réglage pour couper ces statistiques. Sur iOS, les rapports de plantage (Crashlytics) partent après la réponse à la demande de suivi, quel que soit votre choix.",
        en: 'From version 3.0.2, Firebase Analytics and Unity Analytics only start after you answer the consent form and, on iOS, the tracking prompt. Where GDPR applies, they require your agreement to storage on the device and to measurement of ads and content. You can withdraw it in Settings → Privacy: collection stops, without erasing data already sent, which you can ask us to delete by writing to us. Where no consent is required, the game offers no setting to turn these statistics off. On iOS, crash reports (Crashlytics) are sent after you answer the tracking prompt, whatever your choice.',
        ja: 'バージョン 3.0.2 以降、Firebase Analytics と Unity Analytics は、同意画面と（iOS 版では）トラッキングの確認に回答したあとにのみ開始されます。GDPR が適用される地域では、端末への保存と、広告およびコンテンツの効果測定への同意が必要です。同意は「設定 → プライバシー」から取り消せます。収集は止まりますが、すでに送信されたデータは消去されません。その削除は当方への連絡で依頼できます。同意が不要な地域では、これらの統計を停止する設定はありません。iOS 版では、クラッシュレポート（Crashlytics）はトラッキングの確認に回答したあと、選択にかかわらず送信されます。',
        ko: '버전 3.0.2부터 Firebase Analytics와 Unity Analytics는 동의 화면과 (iOS에서는) 추적 요청에 응답하신 뒤에만 시작됩니다. GDPR이 적용되는 지역에서는 기기 내 저장과 광고·콘텐츠 측정에 대한 동의가 필요합니다. 동의는 설정 → 개인정보 보호에서 철회할 수 있으며, 수집은 중단되지만 이미 전송된 데이터는 지워지지 않습니다. 그 삭제는 저희에게 연락하여 요청하실 수 있습니다. 동의가 필요하지 않은 지역에서는 이 통계를 끄는 설정이 없습니다. iOS에서는 비정상 종료 보고서(Crashlytics)가 추적 요청에 응답하신 뒤 선택과 관계없이 전송됩니다.',
        es: 'A partir de la versión 3.0.2, Firebase Analytics y Unity Analytics solo se inician después de que respondas a la pantalla de consentimiento y, en iOS, a la solicitud de seguimiento. Donde se aplica el RGPD, requieren tu acuerdo para el almacenamiento en el dispositivo y la medición de anuncios y contenidos. Puedes retirarlo en Ajustes → Privacidad: la recogida se detiene, sin borrar los datos ya enviados, cuya eliminación puedes pedirnos por escrito. Donde no se requiere consentimiento, el juego no ofrece ningún ajuste para desactivar estas estadísticas. En iOS, los informes de fallos (Crashlytics) se envían después de responder a la solicitud de seguimiento, sea cual sea tu elección.',
        de: 'Ab Version 3.0.2 starten Firebase Analytics und Unity Analytics erst, nachdem Sie auf das Einwilligungsformular und unter iOS auf die Tracking-Abfrage geantwortet haben. Wo die DSGVO gilt, benötigen sie Ihre Zustimmung zur Speicherung auf dem Gerät und zur Messung von Anzeigen und Inhalten. Sie können sie unter Einstellungen → Datenschutz widerrufen: Die Erhebung endet, ohne bereits gesendete Daten zu löschen, deren Löschung Sie bei uns schriftlich beantragen können. Wo keine Einwilligung erforderlich ist, bietet das Spiel keine Einstellung, um diese Statistiken abzuschalten. Unter iOS werden Absturzberichte (Crashlytics) nach der Antwort auf die Tracking-Abfrage gesendet, unabhängig von Ihrer Wahl.',
      },
    ],
  },

  // Mêliz 3.0 — relu le 13 novembre 2026 dans ~/StudioProjects/Multistore/meliz/unity
  // (Unity 6, remplace les apps natives 2.5 iOS et Android, `com.appcraft31.meliz`).
  // `App/Services/Native/AdMobAds.cs` : interstitiel et vidéo récompensée (pas de bannière),
  // UMP puis ATT non bloquante, `ShowPrivacyOptionsForm` dans Réglages → Confidentialité,
  // aucun `MaxAdContentRating` ni traitement enfants ; médiation Liftoff (Vungle) et Unity Ads,
  // consentement relayé par la TCF. `FirebaseSink.cs` + `UgsAnalyticsSink` : Firebase
  // Analytics et Unity Analytics reçoivent les mêmes 44 événements, après UMP ; « Effacer mes
  // statistiques d'usage » (là où UMP exige le bouton Confidentialité) coupe les deux et
  // demande l'effacement à Unity. `UgsLeaderboards.cs` / `UgsDailyOnline.cs` : session
  // anonyme Unity Authentication, pseudo généré par UGS et modifiable, classements (étoiles,
  // contre-la-montre Labymel, défi du jour par OS), Cloud Code `daily-*` et Cloud Save
  // protégé (temps, indices, heure de départ, décalage horaire, OS), Remote Config.
  // Achats : Unity IAP (RevenueCat retiré en 3.0). Notifications locales uniquement.
  meliz: {
    platforms: ['iOS', 'Android', 'Web'],
    localData: [
      { fr: 'progression, étoiles, pièces, chapitres débloqués et partie en cours', en: 'progress, stars, coins, unlocked chapters and the game in progress' },
      { fr: 'meilleurs scores, statistiques et réalisations', en: 'best scores, statistics and achievements' },
      { fr: 'carnet de mots', en: 'word book' },
      { fr: 'réglages et rappels programmés', en: 'settings and scheduled reminders' },
    ],
    ads: {
      network: 'Google AdMob',
      formats: ['interstitial', 'rewarded'],
      ump: true,
      att: true,
      removedBy: 'Sans publicité',
      familyContent: false,
      mediation: [
        { name: 'Liftoff Monetize (VungleAdsSDK)', privacyUrl: 'https://liftoff.ai/privacy-policy/' },
        { name: 'Unity Ads', privacyUrl: 'https://unity.com/legal/game-player-and-app-user-privacy-policy' },
      ],
    },
    purchases: [
      { kind: 'non-consumable', what: 'le retrait de la publicité', productId: 'com.appcraft31.meliz.removeads' },
      { kind: 'consumable', what: 'des pièces (3 paliers)', productId: 'com.appcraft31.meliz.coins.small' },
    ],
    analytics: {
      vendors: ['Firebase Analytics', 'Unity Analytics'],
      optOut: false,
      anonymous: false,
      purpose: {
        fr: "comprendre comment le jeu est utilisé et l'améliorer : écrans vus, parties lancées et terminées (mode, thème, difficulté, durée, score), mots mystère, carnet, défi du jour (rang et nombre de participants), réalisations, pièces gagnées ou dépensées, rappels, publicités proposées, vues ou indisponibles, achats et choix de consentement, accompagnés du modèle et du système de l'appareil, de la langue, du pays déduit de l'adresse IP et de la version du jeu",
        en: 'understand how the game is used and improve it: screens viewed, games started and finished (mode, theme, difficulty, duration, score), mystery words, word book, daily challenge (rank and number of players), achievements, coins earned or spent, reminders, ads offered, watched or unavailable, purchases and consent choices, along with the device model and operating system, language, country inferred from the IP address and game version',
        es: 'entender cómo se usa el juego y mejorarlo: pantallas vistas, partidas iniciadas y terminadas (modo, tema, dificultad, duración, puntuación), palabras misteriosas, cuaderno, reto diario (puesto y número de participantes), logros, monedas ganadas o gastadas, recordatorios, anuncios ofrecidos, vistos o no disponibles, compras y elecciones de consentimiento, junto con el modelo y el sistema del dispositivo, el idioma, el país deducido de la dirección IP y la versión del juego',
        de: 'zu verstehen, wie das Spiel genutzt wird, und es zu verbessern: aufgerufene Bildschirme, begonnene und beendete Partien (Modus, Thema, Schwierigkeit, Dauer, Punktzahl), Lösungswörter, Wörterheft, tägliches Rätsel (Platz und Teilnehmerzahl), Erfolge, verdiente oder ausgegebene Münzen, Erinnerungen, angebotene, angesehene oder nicht verfügbare Werbung, Käufe und Einwilligungsentscheidungen, jeweils mit Gerätemodell und Betriebssystem, Sprache, aus der IP-Adresse abgeleitetem Land und Spielversion',
      },
    },
    network: {
      purpose: {
        fr: "le chargement des publicités (Google et, par la médiation, Liftoff et Unity Ads) et de leur écran de consentement, l'envoi des statistiques d'usage (Firebase Analytics et Unity Analytics), la vérification des achats par l'App Store ou Google Play, ainsi que les classements et le défi du jour (Unity Gaming Services). Aucun autre serveur n'est contacté. Les grilles se jouent hors ligne : sans connexion, seuls les classements et le défi du jour classé sont indisponibles",
        en: 'loading ads (Google and, through mediation, Liftoff and Unity Ads) and their consent form, sending usage statistics (Firebase Analytics and Unity Analytics), verifying purchases with the App Store or Google Play, and for the leaderboards and the daily challenge (Unity Gaming Services). No other server is contacted. Grids can be played offline: without a connection, only the leaderboards and the ranked daily challenge are unavailable',
        es: 'cargar los anuncios (Google y, mediante la mediación, Liftoff y Unity Ads) y su pantalla de consentimiento, enviar las estadísticas de uso (Firebase Analytics y Unity Analytics), verificar las compras con App Store o Google Play, así como las clasificaciones y el reto diario (Unity Gaming Services). No se contacta con ningún otro servidor. Las sopas de letras se juegan sin conexión: sin red solo dejan de estar disponibles las clasificaciones y el reto diario con clasificación',
        de: 'das Laden der Werbung (Google und, über die Mediation, Liftoff und Unity Ads) und ihres Einwilligungsformulars, das Senden von Nutzungsstatistiken (Firebase Analytics und Unity Analytics), die Prüfung der Käufe über den App Store oder Google Play sowie für die Bestenlisten und das tägliche Rätsel (Unity Gaming Services). Kein anderer Server wird kontaktiert. Die Gitter laufen offline: Ohne Verbindung sind nur die Bestenlisten und das tägliche Rätsel mit Rangliste nicht verfügbar',
      },
    },
    accounts: {
      service: 'Unity Gaming Services',
      what: 'les classements et le défi du jour',
      bodyTitle: 'service',
      body: [
        {
          fr: "Mêliz ne vous demande ni compte, ni adresse e-mail, ni numéro de téléphone. Pour les classements et le défi du jour, le jeu ouvre une session anonyme auprès de Unity Gaming Services, un service de Unity Technologies : un identifiant de joueur créé automatiquement, sans lien avec votre identité. L'appareil garde le jeton de cette session pour vous reconnaître d'une partie à l'autre.",
          en: 'Mêliz never asks for an account, an email address or a phone number. For the leaderboards and the daily challenge, the game opens an anonymous session with Unity Gaming Services, a Unity Technologies service: a player identifier created automatically, with no link to your identity. The device keeps this session’s token so you are recognised from one game to the next.',
          es: 'Mêliz nunca te pide una cuenta, una dirección de correo ni un número de teléfono. Para las clasificaciones y el reto diario, el juego abre una sesión anónima en Unity Gaming Services, un servicio de Unity Technologies: un identificador de jugador creado automáticamente, sin relación con tu identidad. El dispositivo guarda el token de esa sesión para reconocerte de una partida a otra.',
          de: 'Mêliz verlangt weder ein Konto noch eine E-Mail-Adresse oder Telefonnummer. Für die Bestenlisten und das tägliche Rätsel eröffnet das Spiel eine anonyme Sitzung bei Unity Gaming Services, einem Dienst von Unity Technologies: eine automatisch erzeugte Spieler-ID ohne Bezug zu deiner Identität. Das Gerät speichert das Token dieser Sitzung, damit du von Partie zu Partie wiedererkannt wirst.',
        },
        {
          fr: "Sont transmis à Unity et visibles des autres joueurs, dans les classements : votre pseudo (tiré au hasard par Unity, modifiable dans l'écran des classements), votre total d'étoiles, vos scores au contre-la-montre Labymel et votre temps au défi du jour, classé avec les joueurs du même système (iPhone et iPad, ou Android). Pour vérifier chaque défi du jour, le jeu envoie aussi l'heure de début, la durée, le nombre d'indices et de mots, la date et le décalage horaire de l'appareil ; le serveur garde ce résultat et les pièces gagnées pour éviter qu'une récompense soit versée deux fois.",
          en: 'Sent to Unity and visible to other players, in the leaderboards: your nickname (picked at random by Unity, editable on the leaderboards screen), your star total, your Labymel time attack scores and your daily challenge time, ranked with players on the same system (iPhone and iPad, or Android). To check each daily challenge, the game also sends the start time, duration, number of hints and words, the date and the device’s time zone offset; the server keeps this result and the coins earned so that a reward is never paid twice.',
          es: 'Se envían a Unity y son visibles para los demás jugadores, en las clasificaciones: tu apodo (elegido al azar por Unity, modificable en la pantalla de clasificaciones), tu total de estrellas, tus puntuaciones en la contrarreloj de Labymel y tu tiempo en el reto diario, clasificado con los jugadores del mismo sistema (iPhone y iPad, o Android). Para verificar cada reto diario, el juego envía también la hora de inicio, la duración, el número de pistas y de palabras, la fecha y la diferencia horaria del dispositivo; el servidor guarda ese resultado y las monedas ganadas para que una recompensa nunca se pague dos veces.',
          de: 'An Unity übermittelt und für andere Spieler in den Bestenlisten sichtbar sind: dein Spitzname (von Unity zufällig gewählt, im Bestenlisten-Bildschirm änderbar), deine Sternesumme, deine Punktzahlen im Labymel-Zeitrennen und deine Zeit beim täglichen Rätsel, gewertet mit Spielern desselben Systems (iPhone und iPad oder Android). Zur Prüfung jedes täglichen Rätsels sendet das Spiel außerdem Startzeit, Dauer, Anzahl der Hinweise und Wörter, das Datum und die Zeitverschiebung des Geräts; der Server speichert dieses Ergebnis und die verdienten Münzen, damit eine Belohnung nie doppelt ausgezahlt wird.',
        },
        {
          fr: "Ces données servent uniquement au fonctionnement du jeu et sont traitées par Unity Technologies pour le compte du studio (politique de Unity : https://unity.com/legal/game-player-and-app-user-privacy-policy). Pour faire supprimer vos données en ligne (pseudo, scores, résultats du défi), écrivez-nous en indiquant votre pseudo : elles seront effacées sous 30 jours.",
          en: 'This data is used solely to run the game and is processed by Unity Technologies on the studio’s behalf (Unity’s policy: https://unity.com/legal/game-player-and-app-user-privacy-policy). To have your online data deleted (nickname, scores, challenge results), write to us with your nickname: it will be erased within 30 days.',
          es: 'Estos datos solo sirven para el funcionamiento del juego y los trata Unity Technologies por cuenta del estudio (política de Unity: https://unity.com/legal/game-player-and-app-user-privacy-policy). Para que borremos tus datos en línea (apodo, puntuaciones, resultados del reto), escríbenos indicando tu apodo: se eliminarán en un plazo de 30 días.',
          de: 'Diese Daten dienen ausschließlich dem Betrieb des Spiels und werden von Unity Technologies im Auftrag des Studios verarbeitet (Datenschutzrichtlinie von Unity: https://unity.com/legal/game-player-and-app-user-privacy-policy). Wenn deine Online-Daten (Spitzname, Punktzahlen, Rätselergebnisse) gelöscht werden sollen, schreib uns mit deinem Spitznamen: Sie werden innerhalb von 30 Tagen gelöscht.',
        },
      ],
    },
    forChildren: false,
    updated: '2026-11-13',
    notes: [
      {
        fr: "Les statistiques d'usage ne partent qu'après la réponse à l'écran de consentement. Dans l'Espace économique européen et au Royaume-Uni, Unity Analytics n'est activé que si vous acceptez la mesure d'audience. Firebase Analytics et Unity Analytics peuvent associer ces statistiques à l'identifiant publicitaire de l'appareil si vous l'avez autorisé. Là où l'écran de consentement est requis, Réglages → Confidentialité propose « Effacer mes statistiques d'usage » : le jeu coupe alors les deux services et demande à Unity d'effacer les statistiques déjà envoyées. Mêliz n'a accès ni à vos contacts, ni à vos photos, ni au micro, ni à la caméra, ni à votre position, et nous ne vendons pas vos données. Les rappels sont des notifications programmées sur l'appareil, sans serveur.",
        en: 'Usage statistics are only sent after you answer the consent form. In the European Economic Area and the United Kingdom, Unity Analytics is only turned on if you accept audience measurement. Firebase Analytics and Unity Analytics may link these statistics to the device’s advertising identifier if you have allowed it. Where the consent form is required, Settings → Privacy offers “Delete my usage statistics”: the game then turns both services off and asks Unity to erase the statistics already sent. Mêliz has no access to your contacts, photos, microphone, camera or location, and we do not sell your data. Reminders are notifications scheduled on the device, with no server.',
        es: 'Las estadísticas de uso solo se envían después de responder a la pantalla de consentimiento. En el Espacio Económico Europeo y el Reino Unido, Unity Analytics solo se activa si aceptas la medición de audiencia. Firebase Analytics y Unity Analytics pueden asociar estas estadísticas al identificador publicitario del dispositivo si lo has autorizado. Donde la pantalla de consentimiento es obligatoria, Ajustes → Privacidad ofrece «Borrar mis estadísticas de uso»: el juego desactiva entonces los dos servicios y pide a Unity que borre las estadísticas ya enviadas. Mêliz no tiene acceso a tus contactos, fotos, micrófono, cámara ni a tu ubicación, y no vendemos tus datos. Los recordatorios son notificaciones programadas en el dispositivo, sin servidor.',
        de: 'Nutzungsstatistiken werden erst nach deiner Antwort auf das Einwilligungsformular gesendet. Im Europäischen Wirtschaftsraum und im Vereinigten Königreich wird Unity Analytics nur aktiviert, wenn du der Reichweitenmessung zustimmst. Firebase Analytics und Unity Analytics können diese Statistiken mit der Werbe-ID des Geräts verknüpfen, wenn du das erlaubt hast. Wo das Einwilligungsformular erforderlich ist, bietet Einstellungen → Datenschutz „Meine Nutzungsstatistiken löschen“: Das Spiel schaltet dann beide Dienste ab und bittet Unity, die bereits gesendeten Statistiken zu löschen. Mêliz hat keinen Zugriff auf deine Kontakte, Fotos, dein Mikrofon, deine Kamera oder deinen Standort, und wir verkaufen deine Daten nicht. Erinnerungen sind auf dem Gerät geplante Benachrichtigungen, ohne Server.',
      },
      {
        fr: 'La version jouable dans le navigateur conserve vos scores dans le stockage local de votre navigateur, et nulle part ailleurs.',
        en: 'The browser version keeps your scores in your browser’s local storage, and nowhere else.',
      },
    ],
  },

  // Mots Fléchés Rétro — relu le 31 décembre 2026 dans
  // ~/StudioProjects/AppStore/mot_fleche/mot_fleche_ios, pour deux versions :
  // - 2.5.4 (build 17, Swift, en ligne sur l'App Store ; commit 6090f18) :
  //   `ConsentManager.swift` ajoute UMP avant l'ATT et l'interrupteur
  //   « Statistiques d'usage » de `StatsView.swift` (Carnet de bord), absents de
  //   la 2.5.3. Firebase coupé au départ (Info.plist), activé selon le
  //   consentement. Classements Game Center.
  // - 3.0 (Unity, dossier `unity/`, iOS et première version Android ; commit
  //   08f7328) : mêmes SDK et même consentement, plus Unity Analytics
  //   (`UnityTelemetry.cs`, `docs/unity-analytics.md`) et les classements Unity
  //   Gaming Services à la place de Game Center (`UnityRankings.cs`, connexion
  //   anonyme dès le lancement par `AppRoot.StartServices`). Interstitiel :
  //   `InterstitialPolicy` (`Policies.cs`).
  // Aucune des deux ne transmet explicitement le choix à Unity Ads et Liftoff :
  // médiation décrite en note plutôt que dans `mediation`, dont la phrase type
  // l'affirme. `removeads` ne retire que l'interstitiel, d'où pas de `removedBy`.
  motfleche: {
    platforms: ['iOS', 'iPadOS', 'Android'],
    localData: [
      { fr: 'statistiques par difficulté (grilles terminées, meilleur score, indices utilisés, mots secrets trouvés)', en: 'statistics per difficulty level (grids completed, best score, hints used, secret words found)' },
      { fr: 'étoiles gagnées, solde d’étoiles et thèmes débloqués', en: 'stars earned, star balance and unlocked themes' },
      { fr: 'série et temps du défi du jour, records du contre-la-montre et du marathon', en: 'daily challenge streak and time, time attack and marathon records' },
      { fr: 'compteurs de grilles résolues ou abandonnées, et l’état de la dernière grille commencée, pour les statistiques d’usage', en: 'counts of grids solved or abandoned, and the state of the last grid started, for usage statistics' },
      { fr: 'achat du retrait de la publicité, réglage des rappels et date de la dernière demande d’avis', en: 'ad removal purchase, reminder setting and date of the last review request' },
    ],
    ads: {
      network: 'Google AdMob',
      formats: ['interstitial', 'rewarded'],
      ump: true,
      umpReopen: true,
      att: true,
      familyContent: false,
      notes: [
        {
          fr: "Le jeu intègre aussi, par la médiation AdMob, les SDK Unity Ads (Unity Technologies) et Liftoff Monetize (Vungle). Lorsqu'une annonce leur est attribuée, ils peuvent traiter l'adresse IP, des informations sur l'appareil, des identifiants publicitaires ou liés à l'application et les interactions avec l'annonce. Leurs politiques, où vous pouvez aussi exercer vos droits : https://unity.com/legal/game-player-and-app-user-privacy-policy et https://liftoff.ai/privacy-policy/",
          en: 'Through AdMob mediation, the game also includes the Unity Ads (Unity Technologies) and Liftoff Monetize (Vungle) SDKs. When an ad is assigned to them, they may process IP address, device information, advertising or app-related identifiers and interactions with the ad. Their policies, under which you can also exercise your rights: https://unity.com/legal/game-player-and-app-user-privacy-policy and https://liftoff.ai/privacy-policy/',
        },
        {
          fr: "L'écran de consentement est présent à partir de la version 2.5.4 ; les versions précédentes, sur iPhone et iPad, ne l'affichent pas. Il se rouvre avec le bouton « Confidentialité des publicités » du Carnet de bord, qui apparaît là où cet accès est exigé.",
          en: 'The consent form is included from version 2.5.4 onwards; earlier versions, on iPhone and iPad, do not show it. You can reopen it with the “Confidentialité des publicités” (ad privacy) button in the Carnet de bord (logbook), which appears where such access is required.',
        },
        {
          fr: "À partir de la version 3.0, une publicité plein écran peut s'afficher avant une nouvelle grille : au plus une toutes les deux grilles gagnées, avec au moins 90 secondes d'écart, et jamais en contre-la-montre. Dans les versions 2.x, elle s'affiche en quittant une grille ou entre deux grilles du marathon, au plus une fois toutes les 90 secondes.",
          en: 'From version 3.0 onwards, a full-screen ad may appear before a new grid: at most one for every two grids won, at least 90 seconds apart, and never in time attack. In versions 2.x, it appears when you leave a grid or between two marathon grids, at most once every 90 seconds.',
        },
        {
          fr: "L'achat « Sans publicité » supprime définitivement ces publicités plein écran ; les vidéos facultatives qui donnent un indice ou des étoiles restent proposées.",
          en: 'The “Sans publicité” (no ads) purchase removes these full-screen ads for good; optional videos that give a hint or stars are still offered.',
        },
      ],
    },
    purchases: [
      { kind: 'consumable', what: { fr: 'des étoiles pour débloquer des thèmes (4 paliers, de 50 à 1 000 étoiles)', en: 'stars to unlock themes (4 tiers, from 50 to 1,000 stars)' }, productId: 'com.appcraft31.motfleche.stars.handful' },
      { kind: 'non-consumable', what: { fr: 'le retrait des publicités entre les grilles', en: 'removal of the ads shown between grids' }, productId: 'com.appcraft31.motfleche.removeads' },
    ],
    analytics: {
      vendors: ['Firebase Analytics', 'Firebase Crashlytics', 'Unity Analytics'],
      optOut: true,
      // Identifiants d'installation Firebase et Unity : pseudonymes, même sans IDFA.
      anonymous: false,
      purpose: {
        fr: "comprendre comment le jeu est joué, l'améliorer et corriger ses plantages : grilles commencées, mises en pause, reprises, terminées ou abandonnées (mode, difficulté, résultat, score, durée, part de la grille remplie, indices), défi du jour réussi et série, parties de marathon, vidéos récompensées regardées, avec des mesures automatiques (sessions, modèle et système de l'appareil, langue, pays, version du jeu, identifiant propre à l'installation) et les rapports de plantage. Unity Analytics n'est présent qu'à partir de la version 3.0 ; il reçoit aussi l'ouverture de la boutique, les achats effectués (produit et prix) et les publicités affichées (emplacement, régie, revenu, échec) (https://unity.com/legal/game-player-and-app-user-privacy-policy). Ces données ne contiennent pas les lettres que vous tapez. À partir de la version 2.5.4, là où l'écran de consentement s'applique, rien n'est envoyé à ce titre avant votre réponse, ni si vous refusez ; ailleurs, l'envoi est actif par défaut. Le réglage est l'interrupteur « Statistiques d'usage » du Carnet de bord ; les versions antérieures à la 2.5.4 n'ont pas ce réglage et envoient ces statistiques dès le lancement",
        en: 'understand how the game is played, improve it and fix its crashes: grids started, paused, resumed, completed or abandoned (mode, difficulty, result, score, duration, share of the grid filled, hints), daily challenge completed and streak, marathon runs, rewarded videos watched, along with automatic measurements (sessions, device model and operating system, language, country, game version, an installation identifier) and crash reports. Unity Analytics is only included from version 3.0 onwards; it also receives shop openings, purchases made (product and price) and ads shown (placement, network, revenue, failure) (https://unity.com/legal/game-player-and-app-user-privacy-policy). This data does not contain the letters you type. From version 2.5.4 onwards, where the consent form applies, nothing is sent for this purpose before you answer, or if you refuse; elsewhere, sending is on by default. The setting is the “Statistiques d’usage” (usage statistics) switch in the Carnet de bord (logbook); versions earlier than 2.5.4 do not have this setting and send these statistics from launch',
      },
    },
    network: {
      purpose: {
        fr: "le chargement des publicités (Google, Unity Ads, Liftoff) et de leur écran de consentement, l'envoi des statistiques (Firebase Analytics et, à partir de la version 3.0, Unity Analytics) et des rapports de plantage (Firebase Crashlytics), les achats (App Store ou Google Play), les classements (Game Center jusqu'à la version 2.x, Unity Gaming Services à partir de la 3.0) et les éventuelles informations techniques du moteur Unity (à partir de la 3.0). Les grilles se jouent hors ligne",
        en: 'loading ads (Google, Unity Ads, Liftoff) and their consent form, sending statistics (Firebase Analytics and, from version 3.0 onwards, Unity Analytics) and crash reports (Firebase Crashlytics), purchases (App Store or Google Play), leaderboards (Game Center up to version 2.x, Unity Gaming Services from 3.0 onwards) and any technical information from the Unity engine (from 3.0 onwards). Grids can be played offline',
      },
    },
    accounts: {
      service: 'Unity Gaming Services',
      what: 'les classements',
      bodyTitle: 'service',
      body: [
        {
          fr: "Mots Fléchés ne vous demande jamais de créer un compte, ni de donner un nom, une adresse e-mail ou un numéro de téléphone.",
          en: 'Mots Fléchés never asks you to create an account, or to give a name, an email address or a phone number.',
        },
        {
          fr: "À partir de la version 3.0 (iPhone, iPad et Android), les classements en ligne passent par Unity Gaming Services, un service de Unity Technologies. Au lancement, le jeu y ouvre une session anonyme : Unity crée un identifiant de joueur et un pseudonyme tiré au hasard, sans lien avec votre identité, et l'appareil garde le jeton de cette session pour vous reconnaître. Sont transmis à Unity et visibles des autres joueurs : ce pseudonyme, vos scores, votre temps à la grille du jour, votre série et votre score au marathon. Politique de Unity : https://unity.com/legal/game-player-and-app-user-privacy-policy",
          en: 'From version 3.0 onwards (iPhone, iPad and Android), online leaderboards go through Unity Gaming Services, a Unity Technologies service. At launch, the game opens an anonymous session there: Unity creates a player identifier and a random nickname, with no link to your identity, and the device keeps this session’s token to recognise you. Sent to Unity and visible to other players: that nickname, your scores, your daily grid time, your streak and your marathon score. Unity’s policy: https://unity.com/legal/game-player-and-app-user-privacy-policy',
        },
        {
          fr: "Dans les versions 2.x, sur iPhone et iPad seulement, les classements passent par Game Center : votre pseudonyme Game Center et vos scores sont transmis par le service d'Apple.",
          en: 'In versions 2.x, on iPhone and iPad only, leaderboards go through Game Center: your Game Center nickname and your scores are transmitted by Apple’s service.',
        },
      ],
    },
    rightsUninstallDetail: {
      fr: "Désinstaller l'application efface les données enregistrées sur l'appareil. Les scores déjà publiés dans les classements en ligne et les statistiques déjà envoyées ne disparaissent pas avec elle : pour demander l'effacement de vos scores Unity, écrivez-nous en indiquant le pseudonyme affiché dans le classement.",
      en: 'Uninstalling the app erases the data stored on the device. Scores already published in the online leaderboards and statistics already sent do not disappear with it: to request the deletion of your Unity scores, write to us with the nickname shown in the leaderboard.',
    },
    forChildren: false,
    updated: '2026-12-31',
    notes: [
      {
        fr: "Cette politique couvre les versions 2.x, publiées sur iPhone et iPad, et la version 3.0, qui est aussi la première sur Android. Les différences entre versions sont signalées dans chaque rubrique.",
        en: 'This policy covers versions 2.x, released on iPhone and iPad, and version 3.0, which is also the first on Android. Differences between versions are pointed out in each section.',
      },
      {
        fr: "Les rappels de la grille du jour sont des notifications locales : programmées par l'appareil, sans serveur. L'autorisation vous est demandée, et vous pouvez la retirer à tout moment dans les réglages de l'appareil.",
        en: 'Daily grid reminders are local notifications: scheduled by the device, with no server involved. You are asked for permission, and you can withdraw it at any time in the device settings.',
      },
    ],
  },

  // randompix — relu le 9 novembre 2026 pour la 2.3.0 (~/StudioProjects/Multistore/randompix,
  // iOS + Android `com.appcraft31.randompix`). `supabase_flutter` : connexion
  // anonyme (`signInAnonymously`), profil de jeu, amis, salons, défi quotidien
  // des groupes (migration 0013, photos ≤ 24 h) et duel du jour entre amis
  // (migration 0015, bucket privé `duels`, photos ≤ 48 h, purge par
  // `storage-purge`). `firebase_messaging` + edge function `send-push` :
  // notifications. `firebase_analytics` (collecte activée après l'ATT, pas
  // d'interrupteur) et `firebase_crashlytics`. AdMob : bannière, interstitiel,
  // vidéo récompensée (rallumer la flamme d'un duel, `rewarded_ad_service.dart`),
  // médiation Unity Ads et Liftoff (`gma_mediation_*`), UMP par
  // `loadAndShowConsentFormIfRequired` seulement — aucun appel à
  // `showPrivacyOptionsForm`, d'où `umpReopen: false`. Achats via RevenueCat
  // (`purchases_flutter`).
  randompix: {
    platforms: ['iOS', 'Android'],
    localData: ['pseudonyme choisi pour la partie', 'réglages'],
    ads: {
      network: 'Google AdMob',
      formats: ['banner', 'interstitial', 'rewarded'],
      ump: true,
      att: true,
      umpReopen: false,
      removedBy: 'Sans publicité',
      mediation: [
        { name: 'Unity Ads', privacyUrl: 'https://unity.com/legal/game-player-and-app-user-privacy-policy' },
        { name: 'Liftoff Monetize (VungleAdsSDK)', privacyUrl: 'https://liftoff.io/privacy-policy/' },
      ],
    },
    purchases: [
      { kind: 'non-consumable', what: 'le retrait de la publicité', productId: 'com.appcraft31.randompix.noads' },
      { kind: 'non-consumable', what: 'des packs d’emojis', productId: 'com.appcraft31.randompix.emojis.fete' },
    ],
    analytics: {
      vendors: ['Firebase Analytics', 'Firebase Crashlytics'],
      optOut: false,
      purpose: {
        fr: "comprendre l'usage de l'application (écrans visités, événements de jeu, achats) et recevoir les rapports de plantage pour corriger les erreurs. Sur iPhone, la mesure ne démarre qu'après votre réponse à la demande de suivi. Ces statistiques sont rattachées à un identifiant d'installation, jamais à votre identité",
        en: 'understand how the app is used (screens viewed, game events, purchases) and receive crash reports to fix errors. On iPhone, analytics only start after you answer the tracking request. These statistics are tied to an installation identifier, never to your identity',
        es: 'entender el uso de la aplicación (pantallas vistas, eventos de juego, compras) y recibir los informes de errores para corregirlos. En el iPhone, la medición solo empieza después de que respondas a la solicitud de seguimiento. Estas estadísticas se vinculan a un identificador de instalación, nunca a tu identidad',
        de: 'die Nutzung der App zu verstehen (aufgerufene Bildschirme, Spielereignisse, Käufe) und Absturzberichte zu erhalten, um Fehler zu beheben. Auf dem iPhone beginnt die Messung erst nach deiner Antwort auf die Tracking-Anfrage. Diese Statistiken sind an eine Installations-ID gebunden, nie an deine Identität',
      },
    },
    network: {
      purpose: {
        fr: "les parties en réseau (code de salon, votes et photos de la manche en cours), le profil de jeu anonyme, les amis, le défi quotidien des groupes et le duel du jour (Supabase), les notifications (Firebase Cloud Messaging), le chargement des publicités et de leur écran de consentement, et l'envoi des statistiques d'usage et des rapports de plantage à Firebase",
        en: 'online games (room code, votes and the photos of the current round), the anonymous game profile, friends, the groups’ daily challenge and the daily duel (Supabase), notifications (Firebase Cloud Messaging), loading ads and their consent form, and sending usage statistics and crash reports to Firebase',
        es: 'las partidas en red (código de sala, votos y fotos de la ronda en curso), el perfil de juego anónimo, los amigos, el reto diario de los grupos y el duelo del día (Supabase), las notificaciones (Firebase Cloud Messaging), la carga de los anuncios y de su pantalla de consentimiento, y el envío de estadísticas de uso e informes de errores a Firebase',
        de: 'Online-Partien (Raumcode, Stimmen und Fotos der laufenden Runde), das anonyme Spielprofil, Freunde, die tägliche Herausforderung der Gruppen und das Duell des Tages (Supabase), Benachrichtigungen (Firebase Cloud Messaging), das Laden der Werbung und ihres Einwilligungsformulars sowie das Senden von Nutzungsstatistiken und Absturzberichten an Firebase',
      },
    },
    accounts: null,
    forChildren: false,
    updated: '2026-11-09',
    notes: [
      {
        fr: "Aucun compte, aucun e-mail : au premier lancement, l'application crée un identifiant anonyme (Supabase) qui porte votre profil de jeu — pseudo, avatar emoji, code ami, amis, statistiques de parties. Le bouton « Supprimer mon profil » de l'écran Amis efface immédiatement de nos serveurs ce profil, vos amis, vos groupes, vos duels, vos jetons de notification et l'identifiant lui-même.",
        en: 'No account, no email: at first launch the app creates an anonymous identifier (Supabase) that holds your game profile — nickname, emoji avatar, friend code, friends, game statistics. The “Delete my profile” button on the Friends screen immediately erases from our servers this profile, your friends, your groups, your duels, your notification tokens and the identifier itself.',
        es: 'Sin cuenta ni correo: en el primer inicio, la aplicación crea un identificador anónimo (Supabase) que guarda tu perfil de juego — apodo, avatar emoji, código de amigo, amigos, estadísticas de partidas. El botón «Eliminar mi perfil» de la pantalla Amigos borra al instante de nuestros servidores ese perfil, tus amigos, tus grupos, tus duelos, tus tokens de notificación y el propio identificador.',
        de: 'Kein Konto, keine E-Mail: Beim ersten Start erstellt die App eine anonyme Kennung (Supabase), an der dein Spielprofil hängt — Spitzname, Emoji-Avatar, Freundescode, Freunde, Spielstatistiken. Die Schaltfläche „Mein Profil löschen“ auf dem Freunde-Bildschirm löscht sofort dieses Profil, deine Freunde, Gruppen, Duelle, Benachrichtigungs-Tokens und die Kennung selbst von unseren Servern.',
      },
      {
        fr: "Partie entre amis : les photos que vous validez sont recompressées, débarrassées de leurs métadonnées (dont la géolocalisation) et chiffrées le temps de la partie, puis supprimées automatiquement à sa fin, au plus tard 2 heures après la création du salon. En mode « Chronologie », seuls le mois et l'année de prise de vue sont partagés avec les joueurs du salon.",
        en: 'Games with friends: the photos you approve are recompressed, stripped of their metadata (including location) and encrypted for the duration of the game, then deleted automatically when it ends, at the latest 2 hours after the room was created. In “Timeline” mode, only the month and year the photo was taken are shared with the players in the room.',
        es: 'Partidas entre amigos: las fotos que validas se recomprimen, se les quitan los metadatos (incluida la ubicación) y se cifran mientras dura la partida; después se eliminan automáticamente al terminar, como muy tarde 2 horas después de crear la sala. En el modo «Cronología», solo se comparten el mes y el año en que se tomó la foto con los jugadores de la sala.',
        de: 'Spiele mit Freunden: Die Fotos, die du bestätigst, werden neu komprimiert, von ihren Metadaten (auch dem Standort) befreit und für die Dauer der Partie verschlüsselt, dann an ihrem Ende automatisch gelöscht, spätestens 2 Stunden nach dem Erstellen des Raums. Im Modus „Chronologie“ werden nur Monat und Jahr der Aufnahme mit den Spielern im Raum geteilt.',
      },
      {
        fr: "Duel du jour : la photo que vous choisissez dans votre galerie pour un ami est recompressée et débarrassée de ses métadonnées (elle n'est pas envoyée si ce retrait échoue), stockée dans un espace privé visible uniquement par cet ami, puis supprimée automatiquement au plus tard 48 heures après l'envoi. Seuls le mois et l'année de prise de vue sont transmis, puisque c'est la réponse à deviner. Nous gardons ensuite les réponses (mois proposé, points, réaction) et la série de jours joués ensemble.",
        en: 'Daily duel: the photo you pick from your gallery for a friend is recompressed and stripped of its metadata (it is not sent if this fails), stored in a private space visible only to that friend, then deleted automatically at the latest 48 hours after it was sent. Only the month and year it was taken are transmitted, since that is the answer to guess. We then keep the answers (month guessed, points, reaction) and the streak of days played together.',
        es: 'Duelo del día: la foto que eliges de tu galería para un amigo se recomprime y se le quitan los metadatos (no se envía si esto falla), se guarda en un espacio privado visible solo para ese amigo y se elimina automáticamente como muy tarde 48 horas después del envío. Solo se transmiten el mes y el año en que se tomó, porque es la respuesta que hay que adivinar. Después conservamos las respuestas (mes propuesto, puntos, reacción) y la racha de días jugados juntos.',
        de: 'Duell des Tages: Das Foto, das du für einen Freund aus deiner Galerie wählst, wird neu komprimiert und von seinen Metadaten befreit (schlägt das fehl, wird es nicht gesendet), in einem privaten Bereich gespeichert, den nur dieser Freund sieht, und spätestens 48 Stunden nach dem Senden automatisch gelöscht. Übertragen werden nur Monat und Jahr der Aufnahme, denn das ist die Antwort, die erraten werden soll. Danach behalten wir die Antworten (geratener Monat, Punkte, Reaktion) und die Serie gemeinsam gespielter Tage.',
      },
      {
        fr: "Défi quotidien des groupes : la photo du jour (appareil photo ou galerie) n'est visible que des membres du groupe et supprimée au plus tard 24 heures après l'ouverture du défi. Les notifications, si vous les acceptez, s'appuient sur un jeton Firebase Cloud Messaging et la langue de l'appareil. La vidéo récompensée, qui rallume la flamme d'un duel, ne se lance que si vous appuyez vous-même sur son bouton.",
        en: 'Groups’ daily challenge: the photo of the day (camera or gallery) is visible only to group members and deleted at the latest 24 hours after the challenge opens. Notifications, if you accept them, rely on a Firebase Cloud Messaging token and the device language. The rewarded video, which relights a duel’s streak, only starts if you tap its button yourself.',
        es: 'Reto diario de los grupos: la foto del día (cámara o galería) solo la ven los miembros del grupo y se elimina como muy tarde 24 horas después de abrirse el reto. Las notificaciones, si las aceptas, usan un token de Firebase Cloud Messaging y el idioma del dispositivo. El vídeo con recompensa, que reaviva la racha de un duelo, solo se inicia si tú mismo pulsas su botón.',
        de: 'Tägliche Herausforderung der Gruppen: Das Foto des Tages (Kamera oder Galerie) sehen nur die Gruppenmitglieder, und es wird spätestens 24 Stunden nach Öffnen der Herausforderung gelöscht. Benachrichtigungen nutzen, wenn du sie erlaubst, ein Firebase-Cloud-Messaging-Token und die Gerätesprache. Das Video mit Belohnung, das die Serie eines Duells wieder entfacht, startet nur, wenn du selbst auf seine Schaltfläche tippst.',
      },
    ],
  },

  // Relu le 30 décembre 2026 sur la 2.2.0 (~/StudioProjects/Multistore/Talon,
  // branche `feat/paquets-de-cartes`, ab92b70, build 2026123003).
  // `AdMobAds.cs` : ATT, puis UMP seulement si le suivi est autorisé (sur iOS),
  // interstitiel et vidéo récompensée, aucune bannière, aucune restriction de
  // contenu dans le code (`familyContent: false`). « Confidentialité des
  // publicités » rouvre le formulaire là où UMP l'exige (`SettingsPage.cs`).
  // Vidéo récompensée = indice (`GamePage.ShowHint`) ou jetons
  // (`CollectionPage.Bonus`), après un écran d'accord.
  // Unity Ads et Liftoff Monetize (médiation AdMob) sont décrits dans `ads.notes`,
  // comme pour Binero ou Zellige, et non dans `mediation` : le relais du
  // consentement n'a pas été vérifié.
  // `UnityIapStore.cs`, `Collection.Packs` : `noads` et trois lots de jetons.
  // `FirebaseAnalyticsService.cs` : interrupteur des réglages, collecte en build
  // de production seulement ; pas de Crashlytics. Pas « anonyme » : permission
  // AD_ID dans le manifeste, GoogleAppMeasurementIdentitySupport lié sur iOS.
  // `submitAnalytics: 1` : informations techniques du moteur Unity.
  // `CloudSave.Export` : champs de la sauvegarde en ligne ; `TalonNative.mm`
  // (iCloud clé-valeur), `TalonCloud.java` (Block Store, copie en ligne).
  // `allowBackup` absent du manifeste fusionné, donc sauvegarde Android active.
  talon: {
    platforms: ['iOS', 'Android'],
    cloudSync: true,
    localData: [
      {
        fr: 'partie en cours, statistiques et donne du jour',
        en: 'game in progress, statistics and daily deal',
        ja: '進行中のゲーム、統計、デイリーの配り',
        ko: '진행 중인 게임, 통계, 오늘의 딜',
        es: 'partida en curso, estadísticas y reparto del día',
        de: 'laufende Partie, Statistik und tägliches Spiel',
      },
      {
        fr: 'jetons, paquets de cartes débloqués et identifiants des derniers achats de jetons',
        en: 'tokens, unlocked card decks and identifiers of the latest token purchases',
        ja: 'コイン、解放したデッキ、直近のコイン購入の取引 ID',
        ko: '코인, 잠금 해제한 덱, 최근 코인 구매의 거래 ID',
        es: 'fichas, barajas desbloqueadas e identificadores de las últimas compras de fichas',
        de: 'Chips, freigeschaltete Decks und Kennungen der letzten Chip-Käufe',
      },
      {
        fr: 'réglages (dont les rappels) et retrait de la publicité',
        en: 'settings (including reminders) and ad removal',
        ja: '設定（リマインダーを含む）と広告非表示の状態',
        ko: '설정(알림 포함)과 광고 제거 여부',
        es: 'ajustes (incluidos los recordatorios) y retirada de la publicidad',
        de: 'Einstellungen (einschließlich Erinnerungen) und Werbefreiheit',
      },
      {
        fr: "un identifiant d'installation tiré au sort et une empreinte de l'identifiant de l'appareil, qui sert à reconnaître un changement d'appareil",
        en: 'a random installation identifier and a hash of the device identifier, used to detect a change of device',
        ja: 'ランダムに生成されたインストール ID と、端末の変更を検出するための端末識別子のハッシュ値',
        ko: '무작위로 만든 설치 ID와 기기 변경을 알아내기 위한 기기 식별자의 해시값',
        es: 'un identificador de instalación aleatorio y una huella (hash) del identificador del dispositivo, que sirve para detectar un cambio de dispositivo',
        de: 'eine zufällige Installationskennung und ein Hashwert der Gerätekennung, um einen Gerätewechsel zu erkennen',
      },
    ],
    ads: {
      network: 'Google AdMob',
      formats: ['interstitial', 'rewarded'],
      ump: true,
      att: true,
      attDetail: {
        fr: "Sur iOS, le système vous demande au premier lancement si vous autorisez le suivi de votre activité. Si vous refusez, aucun identifiant publicitaire (IDFA) n'est partagé, les annonces ne sont pas personnalisées et l'écran de consentement décrit ci-dessous ne s'affiche pas.",
        en: 'On iOS, the system asks at first launch whether you allow tracking of your activity. If you decline, no advertising identifier (IDFA) is shared, ads are not personalised and the consent screen described below is not shown.',
        ja: 'iOS では、初回起動時にアクティビティのトラッキングを許可するかどうかをシステムが確認します。許可しない場合、広告識別子（IDFA）は共有されず、広告はパーソナライズされず、以下の同意画面も表示されません。',
        ko: 'iOS에서는 첫 실행 때 활동 추적을 허용할지 시스템이 묻습니다. 거부하시면 광고 식별자(IDFA)는 공유되지 않고 광고도 맞춤 설정되지 않으며, 아래에 설명한 동의 화면도 표시되지 않습니다.',
        es: 'En iOS, el sistema te pregunta en el primer arranque si autorizas el seguimiento de tu actividad. Si lo rechazas, no se comparte ningún identificador publicitario (IDFA), los anuncios no se personalizan y no se muestra la pantalla de consentimiento descrita a continuación.',
        de: 'Unter iOS fragt das System beim ersten Start, ob Sie die Verfolgung Ihrer Aktivität erlauben. Lehnen Sie ab, wird keine Werbekennung (IDFA) weitergegeben, die Anzeigen werden nicht personalisiert und der unten beschriebene Einwilligungsdialog erscheint nicht.',
      },
      umpReopen: true,
      familyContent: false,
      removedBy: {
        fr: 'Sans publicité',
        en: 'Ad-free',
        ja: '広告非表示',
        ko: '광고 제거',
        es: 'Sin anuncios',
        de: 'Werbefrei',
      },
      notes: [
        {
          fr: "L'entrée « Confidentialité des publicités » des réglages rouvre l'écran de consentement. Elle apparaît là où Google exige qu'un tel accès soit proposé.",
          en: 'The “Ad privacy” entry in the settings reopens the consent screen. It appears where Google requires that such access be offered.',
          ja: '設定の「広告のプライバシー設定」から同意画面を開き直せます。この項目は、Google がその提供を義務づけている場合に表示されます。',
          ko: '설정의 ‘광고 개인정보 설정’에서 동의 화면을 다시 열 수 있습니다. 이 항목은 Google이 제공을 요구하는 경우에 표시됩니다.',
          es: 'La entrada «Privacidad de los anuncios» de los ajustes vuelve a abrir la pantalla de consentimiento. Aparece allí donde Google exige que se ofrezca ese acceso.',
          de: 'Der Eintrag „Datenschutz bei Werbung“ in den Einstellungen öffnet den Einwilligungsdialog erneut. Er erscheint dort, wo Google einen solchen Zugang verlangt.',
        },
        {
          fr: "Le jeu intègre aussi, par la médiation AdMob, les SDK Unity Ads (Unity Technologies) et Liftoff Monetize (Vungle). Pour les enchères et les annonces qu'ils diffusent, ils peuvent traiter l'adresse IP, des informations sur l'appareil, des identifiants publicitaires ou liés à l'application et les interactions avec les annonces. Leurs politiques, où vous pouvez aussi exercer vos droits : https://unity.com/legal/game-player-and-app-user-privacy-policy et https://liftoff.ai/privacy-policy/",
          en: 'Through AdMob mediation, the game also includes the Unity Ads (Unity Technologies) and Liftoff Monetize (Vungle) SDKs. For auctions and the ads they serve, they may process IP address, device information, advertising or app-related identifiers and interactions with ads. Their policies, under which you can also exercise your rights: https://unity.com/legal/game-player-and-app-user-privacy-policy and https://liftoff.ai/privacy-policy/',
          ja: 'AdMob メディエーションを通じて、Unity Ads（Unity Technologies）と Liftoff Monetize（Vungle）の SDK も組み込まれています。これらはオークションと配信する広告のために、IP アドレス、端末に関する情報、広告識別子やアプリに関連する識別子、広告とのやり取りを処理することがあります。各社のポリシー（権利の行使もこちらから可能です）：https://unity.com/legal/game-player-and-app-user-privacy-policy および https://liftoff.ai/privacy-policy/',
          ko: 'AdMob 미디에이션을 통해 Unity Ads(Unity Technologies)와 Liftoff Monetize(Vungle) SDK도 포함되어 있습니다. 이들은 입찰과 게재하는 광고를 위해 IP 주소, 기기 정보, 광고 식별자나 앱 관련 식별자, 광고와의 상호작용을 처리할 수 있습니다. 각 사의 정책(권리 행사도 가능): https://unity.com/legal/game-player-and-app-user-privacy-policy 및 https://liftoff.ai/privacy-policy/',
          es: 'El juego también integra, mediante la mediación de AdMob, los SDK de Unity Ads (Unity Technologies) y Liftoff Monetize (Vungle). Para las subastas y los anuncios que muestran, pueden tratar la dirección IP, información sobre el dispositivo, identificadores publicitarios o vinculados a la aplicación y las interacciones con los anuncios. Sus políticas, donde también puedes ejercer tus derechos: https://unity.com/legal/game-player-and-app-user-privacy-policy y https://liftoff.ai/privacy-policy/',
          de: 'Das Spiel enthält über die AdMob-Vermittlung außerdem die SDKs von Unity Ads (Unity Technologies) und Liftoff Monetize (Vungle). Für die Auktionen und die von ihnen ausgelieferten Anzeigen können sie die IP-Adresse, Informationen über das Gerät, Werbe- oder App-bezogene Kennungen und Interaktionen mit Anzeigen verarbeiten. Ihre Richtlinien, bei denen Sie auch Ihre Rechte ausüben können: https://unity.com/legal/game-player-and-app-user-privacy-policy und https://liftoff.ai/privacy-policy/',
        },
      ],
    },
    purchases: [
      {
        kind: 'non-consumable',
        what: {
          fr: 'le retrait de la publicité',
          en: 'ad removal',
          ja: '広告の非表示',
          ko: '광고 제거',
          es: 'la retirada de la publicidad',
          de: 'das Entfernen der Werbung',
        },
        productId: 'com.appcraft31.talon.noads',
      },
      {
        // Et `.tokens1500`, `.tokens5000`.
        kind: 'consumable',
        what: {
          fr: 'des lots de 500, 1 500 ou 5 000 jetons, qui débloquent des paquets de cartes illustrés',
          en: 'packs of 500, 1,500 or 5,000 tokens, which unlock illustrated card decks',
          ja: 'イラスト入りデッキを解放できるコインのセット（500・1,500・5,000 枚）',
          ko: '일러스트 덱을 잠금 해제하는 코인 묶음(500개, 1,500개, 5,000개)',
          es: 'lotes de 500, 1500 o 5000 fichas, que desbloquean barajas ilustradas',
          de: 'Pakete mit 500, 1.500 oder 5.000 Chips, mit denen sich illustrierte Decks freischalten lassen',
        },
        productId: 'com.appcraft31.talon.tokens500',
      },
    ],
    analytics: {
      vendors: ['Firebase Analytics'],
      optOut: true,
      anonymous: false,
      purpose: {
        fr: "comprendre comment le jeu est utilisé et l'améliorer : écrans vus, parties commencées, gagnées ou abandonnées (jeu, difficulté, coups, durée, écart au par), réglages modifiés, paquets débloqués, résultats partagés et autres jeux du studio ouverts, avec des informations techniques sur l'appareil. Ces statistiques sont liées à un identifiant propre à l'installation et, si votre appareil l'autorise, à son identifiant publicitaire ; elles ne contiennent ni votre nom ni votre adresse e-mail",
        en: 'understand how the game is used and improve it: screens viewed, games started, won or abandoned (game, difficulty, moves, duration, distance to par), settings changed, decks unlocked, results shared and other studio games opened, along with technical information about the device. These statistics are linked to an installation identifier and, if your device allows it, to its advertising identifier; they contain neither your name nor your email address',
        ja: 'ゲームの使われ方を把握して改善する（送信内容：表示した画面、開始・勝利・中断したゲームとその種類・難易度・手数・時間・パーとの差、変更した設定、解放したデッキ、結果の共有、開いた当スタジオの他のゲーム、端末の技術情報。これらはインストールごとの識別子と、端末が許可している場合は広告識別子に紐づきますが、氏名やメールアドレスは含みません）',
        ko: '게임이 어떻게 쓰이는지 파악하고 개선하기(전송 항목: 본 화면, 시작·승리·중단한 게임과 그 종류·난이도·이동 수·시간·파와의 차이, 변경한 설정, 잠금 해제한 덱, 결과 공유, 실행한 스튜디오의 다른 게임, 기기의 기술 정보. 이 통계는 설치별 식별자와, 기기가 허용하는 경우 광고 식별자에 연결되지만 이름이나 이메일 주소는 포함하지 않습니다)',
        es: 'entender cómo se usa el juego y mejorarlo: pantallas vistas, partidas empezadas, ganadas o abandonadas (juego, dificultad, movimientos, duración, diferencia con el par), ajustes modificados, barajas desbloqueadas, resultados compartidos y otros juegos del estudio abiertos, junto con información técnica del dispositivo. Estas estadísticas están vinculadas a un identificador de instalación y, si tu dispositivo lo permite, a su identificador publicitario; no contienen ni tu nombre ni tu correo electrónico',
        de: 'zu verstehen, wie das Spiel genutzt wird, und es zu verbessern: angesehene Bildschirme, begonnene, gewonnene oder abgebrochene Partien (Spiel, Schwierigkeit, Züge, Dauer, Abstand zum Par), geänderte Einstellungen, freigeschaltete Decks, geteilte Ergebnisse und geöffnete andere Spiele des Studios, dazu technische Informationen über das Gerät. Diese Statistiken sind mit einer Installationskennung und, sofern Ihr Gerät es erlaubt, mit dessen Werbekennung verknüpft; sie enthalten weder Ihren Namen noch Ihre E-Mail-Adresse',
      },
    },
    network: {
      purpose: {
        fr: "afficher les annonces et l'écran de consentement, envoyer les statistiques d'usage, traiter les achats, sauvegarder votre progression en ligne (iCloud ou Google) et transmettre les éventuelles informations techniques du moteur Unity",
        en: 'showing ads and the consent screen, sending usage statistics, processing purchases, saving your progress online (iCloud or Google) and sending any technical information from the Unity engine',
        ja: '広告と同意画面の表示、利用統計の送信、購入の処理、進行状況のオンライン保存（iCloud または Google）、Unity エンジンによる技術情報の送信の',
        ko: '광고와 동의 화면 표시, 이용 통계 전송, 구매 처리, 진행 상황의 온라인 저장(iCloud 또는 Google), Unity 엔진의 기술 정보 전송을',
        es: 'mostrar los anuncios y la pantalla de consentimiento, enviar las estadísticas de uso, tramitar las compras, guardar tu progreso en línea (iCloud o Google) y transmitir la posible información técnica del motor Unity',
        de: 'Anzeigen und den Einwilligungsdialog zu laden, Nutzungsstatistiken zu senden, Käufe abzuwickeln, Ihren Fortschritt online zu sichern (iCloud oder Google) und gegebenenfalls technische Informationen der Unity-Engine zu übermitteln',
      },
    },
    accounts: null,
    extraSections: [
      {
        id: 'sauvegarde',
        title: {
          fr: 'Sauvegarde en ligne',
          en: 'Online backup',
          ja: 'オンラインバックアップ',
          ko: '온라인 백업',
          es: 'Copia de seguridad en línea',
          de: 'Online-Sicherung',
        },
        body: [
          {
            fr: "À partir de la version 2.2, Talon garde en ligne une copie de votre progression, pour vous la rendre après une réinstallation ou sur un nouvel appareil. Elle est rattachée au compte iCloud ou Google de votre appareil, sans compte Talon ni écran de connexion, et conservée par Apple ou Google. AppCraft31 ne la reçoit pas et n'y a pas accès.",
            en: 'From version 2.2, Talon keeps a copy of your progress online, to give it back to you after a reinstall or on a new device. It is attached to your device’s iCloud or Google account, with no Talon account or sign-in screen, and is held by Apple or Google. AppCraft31 does not receive it and has no access to it.',
            ja: 'バージョン 2.2 以降、Talon は進行状況のコピーをオンラインに保存し、再インストール後や新しい端末で復元できるようにします。コピーは端末の iCloud または Google アカウントに紐づき、Talon 独自のアカウントやログイン画面はありません。保管するのは Apple または Google であり、AppCraft31 がコピーを受け取ることも、閲覧することもできません。',
            ko: '버전 2.2부터 Talon은 진행 상황의 사본을 온라인에 저장해, 다시 설치하거나 새 기기로 바꿨을 때 되돌려 드립니다. 사본은 기기의 iCloud 또는 Google 계정에 연결되며, 별도의 Talon 계정이나 로그인 화면은 없습니다. 보관은 Apple 또는 Google이 하며, AppCraft31은 사본을 받지 않고 접근할 수도 없습니다.',
            es: 'A partir de la versión 2.2, Talon guarda en línea una copia de tu progreso para devolvértelo tras una reinstalación o en un dispositivo nuevo. Está vinculada a la cuenta de iCloud o de Google de tu dispositivo, sin cuenta de Talon ni pantalla de inicio de sesión, y la conservan Apple o Google. AppCraft31 no la recibe ni tiene acceso a ella.',
            de: 'Ab Version 2.2 bewahrt Talon eine Kopie Ihres Fortschritts online auf, um ihn nach einer Neuinstallation oder auf einem neuen Gerät wiederherzustellen. Sie ist mit dem iCloud- oder Google-Konto Ihres Geräts verknüpft, ohne Talon-Konto und ohne Anmeldebildschirm, und liegt bei Apple oder Google. AppCraft31 erhält sie nicht und hat keinen Zugriff darauf.',
          },
          {
            fr: "Sur iPhone et iPad, elle passe par iCloud et se partage entre vos appareils reliés au même compte. Sur Android, elle passe par Google Block Store et suit la sauvegarde Google de l'appareil. Si la sauvegarde générale de l'appareil (iCloud ou Google) est activée, elle peut aussi copier l'ensemble des données locales du jeu.",
            en: 'On iPhone and iPad, it goes through iCloud and is shared between your devices on the same account. On Android, it goes through Google Block Store and follows the device’s Google backup. If the device’s general backup (iCloud or Google) is on, it may also copy all of the game’s local data.',
            ja: 'iPhone と iPad では iCloud を使用し、同じアカウントの端末間で共有されます。Android では Google Block Store を使用し、端末の Google バックアップの設定に従います。端末全体のバックアップ（iCloud または Google）が有効な場合、ゲームの端末内データ全体もコピーされることがあります。',
            ko: 'iPhone과 iPad에서는 iCloud를 사용하며 같은 계정의 기기끼리 공유됩니다. Android에서는 Google Block Store를 사용하며 기기의 Google 백업 설정을 따릅니다. 기기 전체 백업(iCloud 또는 Google)이 켜져 있으면 게임의 기기 내 데이터 전체도 복사될 수 있습니다.',
            es: 'En iPhone y iPad pasa por iCloud y se comparte entre tus dispositivos con la misma cuenta. En Android pasa por Google Block Store y sigue la copia de seguridad de Google del dispositivo. Si la copia de seguridad general del dispositivo (iCloud o Google) está activada, también puede copiar todos los datos locales del juego.',
            de: 'Auf iPhone und iPad läuft sie über iCloud und wird zwischen Ihren Geräten mit demselben Konto geteilt. Unter Android läuft sie über Google Block Store und richtet sich nach der Google-Sicherung des Geräts. Ist die allgemeine Gerätesicherung (iCloud oder Google) aktiviert, kann sie auch alle lokalen Daten des Spiels kopieren.',
          },
          {
            fr: "L'achat « Sans publicité » n'y figure pas : l'App Store ou Google Play le restaure. La copie contient :",
            en: 'The “Ad-free” purchase is not part of it: the App Store or Google Play restores it. The copy contains:',
            ja: '「広告非表示」の購入は含まれません（App Store または Google Play が復元します）。コピーの内容は次のとおりです。',
            ko: '‘광고 제거’ 구매는 포함되지 않으며, App Store 또는 Google Play가 복원합니다. 사본에 담기는 내용은 다음과 같습니다.',
            es: 'La compra «Sin anuncios» no forma parte de ella: la restaura la App Store o Google Play. La copia contiene:',
            de: 'Der Kauf „Werbefrei“ ist nicht enthalten: Ihn stellt der App Store oder Google Play wieder her. Die Kopie enthält:',
          },
        ],
        items: [
          {
            fr: 'les jetons gagnés et dépensés, les paquets débloqués et le paquet ou thème utilisé',
            en: 'tokens earned and spent, unlocked decks and the deck or theme in use',
            ja: '獲得・使用したコイン、解放したデッキ、使用中のデッキまたはテーマ',
            ko: '얻고 쓴 코인, 잠금 해제한 덱, 사용 중인 덱 또는 테마',
            es: 'las fichas ganadas y gastadas, las barajas desbloqueadas y la baraja o el tema en uso',
            de: 'verdiente und ausgegebene Chips, freigeschaltete Decks und das verwendete Deck oder Design',
          },
          {
            fr: 'les identifiants des derniers achats de jetons déjà crédités (50 au plus), pour ne pas les créditer deux fois',
            en: 'the identifiers of the latest token purchases already credited (50 at most), so they are not credited twice',
            ja: '反映済みの直近のコイン購入の取引 ID（最大 50 件、二重に反映しないため）',
            ko: '이미 지급된 최근 코인 구매의 거래 ID(최대 50개, 중복 지급을 막기 위함)',
            es: 'los identificadores de las últimas compras de fichas ya abonadas (50 como máximo), para no abonarlas dos veces',
            de: 'die Kennungen der letzten bereits gutgeschriebenen Chip-Käufe (höchstens 50), damit sie nicht doppelt gutgeschrieben werden',
          },
          {
            fr: 'les statistiques : parties, victoires, séries, records et résultats récents',
            en: 'statistics: games, wins, streaks, records and recent results',
            ja: '統計：プレイ数、勝利数、連勝、記録、最近の結果',
            ko: '통계: 게임 수, 승리, 연승, 기록, 최근 결과',
            es: 'las estadísticas: partidas, victorias, rachas, récords y resultados recientes',
            de: 'die Statistik: Partien, Siege, Serien, Rekorde und letzte Ergebnisse',
          },
          {
            fr: 'la donne du jour : dernier résultat, jours gagnés, récompenses et bonus déjà reçus',
            en: 'the daily deal: latest result, days won, rewards and bonuses already received',
            ja: 'デイリーの配り：直近の結果、勝利した日、受け取り済みの報酬とボーナス',
            ko: '오늘의 딜: 최근 결과, 승리한 날짜, 이미 받은 보상과 보너스',
            es: 'el reparto del día: último resultado, días ganados, recompensas y bonos ya recibidos',
            de: 'das tägliche Spiel: letztes Ergebnis, gewonnene Tage, bereits erhaltene Belohnungen und Boni',
          },
          {
            fr: "un identifiant tiré au sort pour chaque installation, la date de la sauvegarde, les guides terminés et le nombre de remises à zéro des statistiques",
            en: 'a random identifier for each installation, the date of the backup, completed guides and the number of statistics resets',
            ja: 'インストールごとのランダムな識別子、バックアップの日時、完了したガイド、統計をリセットした回数',
            ko: '설치마다 무작위로 만든 식별자, 백업 날짜, 완료한 가이드, 통계 초기화 횟수',
            es: 'un identificador aleatorio para cada instalación, la fecha de la copia, las guías terminadas y el número de veces que se han restablecido las estadísticas',
            de: 'eine zufällige Kennung je Installation, das Datum der Sicherung, abgeschlossene Anleitungen und die Anzahl der Statistik-Zurücksetzungen',
          },
        ],
      },
    ],
    rightsUninstallDetail: {
      fr: "Désinstaller l'application efface les données enregistrées sur l'appareil, mais pas leur sauvegarde en ligne, faite pour vous les rendre. Le jeu n'a pas d'interrupteur pour cette sauvegarde : elle se gère dans les réglages de l'appareil. Sur iPhone et iPad, les réglages iCloud (votre nom, puis iCloud) permettent de choisir les apps qui utilisent iCloud et de gérer les données qui y sont stockées. Sur Android, elle dépend de la sauvegarde Google (Paramètres, Google, Sauvegarde) : Google indique que la désactiver efface les données déjà sauvegardées, pour toutes vos applications.",
      en: 'Uninstalling the app erases the data stored on the device, but not its online backup, which exists to give it back to you. The game has no switch for this backup: it is managed in the device settings. On iPhone and iPad, the iCloud settings (your name, then iCloud) let you choose which apps use iCloud and manage the data stored there. On Android, it depends on Google backup (Settings, Google, Backup): Google states that turning it off erases the data already backed up, for all your apps.',
      ja: 'アプリを削除すると端末に保存されたデータは消えますが、復元のためのオンラインバックアップは消えません。ゲーム内にこのバックアップを切り替える項目はなく、端末の設定で管理します。iPhone と iPad では、iCloud の設定（自分の名前 →「iCloud」）で、iCloud を使用するアプリの選択と保存データの管理ができます。Android では Google のバックアップ（設定 →「Google」→「バックアップ」）に従います。Google の説明によると、これをオフにすると、すべてのアプリのバックアップ済みデータが消去されます。',
      ko: '앱을 삭제하면 기기에 저장된 데이터는 지워지지만, 복원을 위한 온라인 백업은 지워지지 않습니다. 게임 안에는 이 백업을 끄는 스위치가 없으며 기기 설정에서 관리합니다. iPhone과 iPad에서는 iCloud 설정(사용자 이름 > iCloud)에서 iCloud를 사용할 앱을 고르고 저장된 데이터를 관리할 수 있습니다. Android에서는 Google 백업(설정 > Google > 백업)을 따르며, Google의 안내에 따르면 백업을 끄면 모든 앱의 백업된 데이터가 지워집니다.',
      es: 'Desinstalar la aplicación borra los datos guardados en el dispositivo, pero no su copia en línea, pensada para devolvértelos. El juego no tiene un interruptor para esta copia: se gestiona en los ajustes del dispositivo. En iPhone y iPad, los ajustes de iCloud (tu nombre y luego iCloud) permiten elegir qué apps usan iCloud y gestionar los datos almacenados. En Android depende de la copia de seguridad de Google (Ajustes, Google, Copia de seguridad): Google indica que desactivarla borra los datos ya guardados, los de todas tus aplicaciones.',
      de: 'Wenn Sie die App deinstallieren, werden die auf dem Gerät gespeicherten Daten gelöscht, nicht aber ihre Online-Sicherung, die der Wiederherstellung dient. Das Spiel hat keinen Schalter für diese Sicherung: Sie wird in den Geräteeinstellungen verwaltet. Auf iPhone und iPad können Sie in den iCloud-Einstellungen (Ihr Name, dann iCloud) festlegen, welche Apps iCloud verwenden, und die dort gespeicherten Daten verwalten. Unter Android hängt sie von der Google-Sicherung ab (Einstellungen, Google, Sicherung): Laut Google löscht das Deaktivieren die bereits gesicherten Daten, und zwar für alle Ihre Apps.',
    },
    forChildren: false,
    updated: '2026-12-30',
    notes: [
      {
        fr: "Une partie de ces données est aussi sauvegardée en ligne, dans votre espace iCloud ou Google : voir la rubrique « Sauvegarde en ligne ».",
        en: 'Some of this data is also backed up online, in your own iCloud or Google space: see the “Online backup” section.',
        ja: 'これらのデータの一部は、ご自身の iCloud または Google の領域にもオンラインで保存されます（「オンラインバックアップ」の項目を参照）。',
        ko: '이 데이터의 일부는 이용자 본인의 iCloud 또는 Google 공간에도 온라인으로 백업됩니다(‘온라인 백업’ 항목 참조).',
        es: 'Una parte de estos datos se guarda también en línea, en tu propio espacio de iCloud o de Google: consulta el apartado «Copia de seguridad en línea».',
        de: 'Ein Teil dieser Daten wird auch online gesichert, in Ihrem eigenen iCloud- oder Google-Bereich: siehe Abschnitt „Online-Sicherung“.',
      },
      {
        fr: "Le jeu se joue hors ligne : les donnes, la donne du jour et les codes de défi sont calculés sur l'appareil. Une annonce peut s'afficher entre deux parties, jamais pendant, jamais sur la donne du jour, et il n'y a aucune bannière. La vidéo récompensée, qui donne un indice ou des jetons, ne se lance que si vous la demandez et l'acceptez.",
        en: 'The game plays offline: deals, the daily deal and challenge codes are computed on the device. An ad may appear between two games, never during play, never on the daily deal, and there are no banners. The rewarded video, which gives a hint or tokens, only starts if you ask for it and accept it.',
        ja: 'ゲームはオフラインで遊べます。配り、デイリーの配り、チャレンジコードは端末上で計算されます。広告はゲームとゲームの間に表示されることがありますが、プレイ中やデイリーの配りでは表示されず、バナーもありません。ヒントやコインがもらえるリワード動画は、ご自身で選んで同意した場合にのみ再生されます。',
        ko: '게임은 오프라인으로 즐길 수 있습니다. 딜, 오늘의 딜, 도전 코드는 기기에서 계산됩니다. 광고는 게임과 게임 사이에 나올 수 있지만 플레이 중이나 오늘의 딜에서는 나오지 않으며, 배너도 없습니다. 힌트나 코인을 주는 보상형 동영상은 직접 요청하고 동의한 경우에만 재생됩니다.',
        es: 'El juego funciona sin conexión: los repartos, el reparto del día y los códigos de desafío se calculan en el dispositivo. Puede aparecer un anuncio entre dos partidas, nunca durante una partida ni en el reparto del día, y no hay banners. El vídeo con recompensa, que da una pista o fichas, solo se inicia si lo pides y lo aceptas.',
        de: 'Das Spiel läuft offline: Die Kartenverteilungen, das tägliche Spiel und die Herausforderungscodes werden auf dem Gerät berechnet. Zwischen zwei Partien kann eine Anzeige erscheinen, nie während einer Partie und nie beim täglichen Spiel; Banner gibt es nicht. Das Video mit Belohnung, das einen Tipp oder Chips gibt, startet nur, wenn Sie es anfordern und zustimmen.',
      },
      {
        fr: "Les rappels (après quelques jours sans jouer) sont des notifications locales : programmées par l'appareil, sans serveur. Ils ne sont proposés qu'avec votre accord, et l'autorisation se retire à tout moment dans les réglages de l'appareil.",
        en: 'Reminders (after a few days without playing) are local notifications: scheduled by the device, with no server involved. They are only offered with your consent, and permission can be withdrawn at any time in the device settings.',
        ja: 'リマインダー（数日間プレイしなかったとき）は、サーバーを介さず端末が予約するローカル通知です。同意した場合にのみ届き、許可は端末の設定からいつでも取り消せます。',
        ko: '알림(며칠 동안 플레이하지 않았을 때)은 서버 없이 기기가 예약하는 로컬 알림입니다. 동의한 경우에만 표시되며, 권한은 기기 설정에서 언제든지 철회할 수 있습니다.',
        es: 'Los recordatorios (tras unos días sin jugar) son notificaciones locales: las programa el dispositivo, sin servidor. Solo se envían si los aceptas, y el permiso se puede retirar en cualquier momento en los ajustes del dispositivo.',
        de: 'Erinnerungen (nach einigen Tagen ohne Spiel) sind lokale Benachrichtigungen, die das Gerät ohne Server plant. Sie erscheinen nur mit Ihrer Zustimmung, und die Berechtigung lässt sich jederzeit in den Geräteeinstellungen widerrufen.',
      },
      {
        fr: "Le jeu est construit avec le moteur Unity, qui peut transmettre à Unity Technologies des informations techniques sur l'appareil et l'application (modèle, système, identifiant d'installation, adresse IP). Leur traitement est décrit dans la politique d'Unity : https://unity.com/legal/game-player-and-app-user-privacy-policy",
        en: 'The game is built with the Unity engine, which may send Unity Technologies technical information about the device and the app (model, operating system, installation identifier, IP address). Its processing is described in Unity’s policy: https://unity.com/legal/game-player-and-app-user-privacy-policy',
        ja: 'ゲームは Unity エンジンで作られており、端末とアプリに関する技術情報（機種、OS、インストール識別子、IP アドレス）が Unity Technologies に送信されることがあります。その取り扱いは Unity のポリシーに記載されています：https://unity.com/legal/game-player-and-app-user-privacy-policy',
        ko: '이 게임은 Unity 엔진으로 만들어졌으며, 기기와 앱에 관한 기술 정보(모델, 운영체제, 설치 식별자, IP 주소)가 Unity Technologies로 전송될 수 있습니다. 처리 방식은 Unity의 정책에 설명되어 있습니다: https://unity.com/legal/game-player-and-app-user-privacy-policy',
        es: 'El juego está creado con el motor Unity, que puede transmitir a Unity Technologies información técnica sobre el dispositivo y la aplicación (modelo, sistema, identificador de instalación, dirección IP). Su tratamiento se describe en la política de Unity: https://unity.com/legal/game-player-and-app-user-privacy-policy',
        de: 'Das Spiel ist mit der Unity-Engine erstellt, die technische Informationen über das Gerät und die App (Modell, System, Installationskennung, IP-Adresse) an Unity Technologies übermitteln kann. Die Verarbeitung ist in der Datenschutzerklärung von Unity beschrieben: https://unity.com/legal/game-player-and-app-user-privacy-policy',
      },
    ],
  },

  // Keeply 4.1 (build 13) — relu le 29 novembre 2026 dans
  // ~/StudioProjects/AppStore/Keeply/ios (commit 4e5ca42 ; 9ef05c1 et e5987e3
  // ne touchent pas au code). `project.yml` : ZIPFoundation et FirebaseAnalytics
  // seulement (ni publicité, ni Crashlytics), `FirebaseAnalyticsCollectionEnabled:
  // false` dans l'Info.plist, app iPhone (`TARGETED_DEVICE_FAMILY: "1"`).
  // `Core/Analytics/TrackingConsentService.swift` : la collecte Firebase n'est
  // activée que si l'ATT est accepté (`collectionAllowed`), et réalignée à
  // chaque lancement et retour au premier plan (`KeeplyApp.swift`).
  // `Core/Analytics/AnalyticsService.swift` : écrans, décisions de tri,
  // annulations, transferts, quota atteint, offre affichée, essai, achat.
  // `Core/Store/StoreService.swift` : « Keeply Premium » est un achat unique à
  // vie (`premium.lifetime`) depuis la 4.0 ; les abonnements mensuel et annuel
  // ne sont plus vendus mais restent honorés. `TransferQuotaService.swift` et
  // `TrialService.swift` : quota de 30 photos et date d'essai dans le trousseau
  // (survivent à la désinstallation). `Core/WiFi/*` : serveur HTTP sur le
  // réseau local, adresse à jeton de 128 bits ou code à 6 chiffres (5 essais).
  // `DetectionStore.swift` (Application Support) : tailles, empreintes SHA-256,
  // groupes de similaires ; `ZipExporter.swift` : archives dans Documents.
  // `ReminderService.swift` : rappel local hebdomadaire (samedi).
  keeply: {
    platforms: ['iOS'],
    localData: [
      { fr: 'décisions de tri (photos gardées ou mises à la corbeille), dossiers et corbeille de sécurité', en: 'sorting decisions (photos kept or sent to the trash), folders and the safety trash' },
      { fr: 'résultats de l’analyse de la photothèque (tailles des fichiers, empreintes des doublons, groupes de photos similaires), pour ne pas tout recalculer', en: 'results of the library analysis (file sizes, duplicate fingerprints, groups of similar photos), so that nothing has to be recomputed' },
      { fr: 'archives ZIP que vous créez, jusqu’à ce que vous les supprimiez', en: 'ZIP archives you create, until you delete them' },
      { fr: 'réglages et rappel hebdomadaire', en: 'settings and the weekly reminder' },
      { fr: 'dans le trousseau de l’appareil : le nombre de photos déjà transférées gratuitement et, le cas échéant, la date de début de l’essai', en: 'in the device keychain: the number of photos already transferred for free and, if applicable, the trial start date' },
    ],
    ads: null,
    purchases: [
      { kind: 'non-consumable', what: { fr: 'Keeply Premium, à vie : transferts illimités et suggestions Doublons, Photos similaires et Vidéos lourdes', en: 'Keeply Premium, for life: unlimited transfers and the Duplicates, Similar photos and Heavy videos suggestions' }, productId: 'com.appcraft31.keeply.premium.lifetime' },
    ],
    analytics: {
      vendors: ['Firebase Analytics'],
      optOut: false,
      anonymous: false,
      purpose: {
        fr: "mesurer l'audience et l'usage de l'application pour l'améliorer : écrans consultés, décisions de tri (garder ou supprimer, en flux libre ou dans une suggestion), annulations, transferts terminés (méthode et nombre d'éléments), limite gratuite atteinte, affichages de l'offre Premium, état de l'essai et achats, avec les mesures automatiques de Firebase (sessions, modèle et système de l'appareil, pays, version de l'app, identifiant propre à l'installation). Cette collecte n'est activée que si vous acceptez la demande de suivi d'Apple ; l'identifiant publicitaire de l'appareil peut alors y être associé. Si vous refusez, rien n'est collecté, et retirer l'autorisation dans Réglages → Confidentialité → Suivi l'arrête au prochain retour dans l'app. Aucune photo, aucun nom de fichier ni aucun contenu de votre photothèque n'en fait partie",
        en: 'measure the app’s audience and usage in order to improve it: screens viewed, sorting decisions (keep or delete, in free flow or in a suggestion), undos, completed transfers (method and number of items), free limit reached, views of the Premium offer, trial status and purchases, along with Firebase’s automatic measurements (sessions, device model and operating system, country, app version, an installation identifier). This collection is only turned on if you accept Apple’s tracking request; the device’s advertising identifier may then be linked to it. If you decline, nothing is collected, and withdrawing permission in Settings → Privacy → Tracking stops it the next time you return to the app. No photo, file name or content from your library is ever part of it',
      },
    },
    network: {
      purpose: {
        fr: "le transfert WiFi, les achats (App Store) et, si vous l'avez autorisé, l'envoi des statistiques (Firebase Analytics). Le tri et l'analyse de la photothèque se font sans connexion",
        en: 'the WiFi transfer, purchases (App Store) and, if you have allowed it, sending statistics (Firebase Analytics). Sorting and analysing the library work without a connection',
      },
    },
    accounts: null,
    forChildren: false,
    updated: '2026-11-29',
    notes: [
      {
        fr: 'L’analyse de votre photothèque est faite entièrement sur l’appareil. Aucune photo, aucune vignette et aucune empreinte d’image n’est envoyée sur un serveur.',
        en: 'Your photo library is analysed entirely on the device. No photo, no thumbnail and no image fingerprint is ever sent to a server.',
      },
      {
        fr: "Le transfert WiFi ne passe par aucun serveur : pendant la séance, l'iPhone sert lui-même les photos de vos dossiers au navigateur d'un ordinateur connecté au même réseau. L'accès exige l'adresse secrète affichée par l'app (ou un code à 6 chiffres, à usage unique, verrouillé après 5 erreurs) et change à chaque séance. La connexion se fait en HTTP sur votre réseau local, sans chiffrement : utilisez-la sur un réseau de confiance.",
        en: 'The WiFi transfer goes through no server: during the session, the iPhone itself serves the photos in your folders to the browser of a computer on the same network. Access requires the secret address shown by the app (or a single-use 6-digit code, locked after 5 failed attempts) and changes with every session. The connection uses plain HTTP on your local network, without encryption: use it on a network you trust.',
      },
      {
        fr: "Le compteur de photos transférées gratuitement et la date d'essai sont gardés dans le trousseau de l'appareil : contrairement au reste, ils ne disparaissent pas si vous désinstallez l'application.",
        en: 'The count of photos transferred for free and the trial date are kept in the device keychain: unlike everything else, they are not erased if you uninstall the app.',
      },
      {
        fr: "Les anciens abonnements Keeply Premium (mensuel et annuel), qui ne sont plus proposés, restent valables jusqu'à leur terme ; ils se gèrent et se résilient dans les réglages de votre compte Apple.",
        en: 'Former Keeply Premium subscriptions (monthly and yearly), which are no longer offered, remain valid until they end; they are managed and cancelled in your Apple account settings.',
      },
    ],
  },

  // Remindo 2.3.0 (14) — relu dans ~/StudioProjects/Multistore/Remindo (tag
  // `v2.3.0`, en ligne sur iOS depuis le 13 novembre 2026) le 29 novembre 2026.
  // Firebase Analytics et Crashlytics retirés (b3606f4) ; le seul marqueur
  // « analytics » de l'audit est `android/app/build.gradle.kts`, qui désactive
  // les tâches GoogleServices et Crashlytics. RevenueCat retiré à son tour
  // (PR #9, 3c11e76) : l'achat Remindo Plus (`remindo_plus_lifetime`) passe
  // directement par `in_app_purchase` (`lib/services/purchases_service.dart`).
  // Seule connexion restante : `google_fonts` (`lib/theme.dart`, polices
  // téléchargées chez Google, aucune police embarquée dans `pubspec.yaml`),
  // comme le dit `docs/privacy.md`. Montres : `lib/services/watch_sync.dart`
  // (Apple Watch par WatchConnectivity, cible `RemindoWatch` embarquée ; Wear OS
  // par le Data Layer de `play-services-wearable`, module `:wear`). Sauvegarde
  // Android : `rappel.sqlite` inclus dans la sauvegarde cloud et le transfert
  // d'appareil (`res/xml/data_extraction_rules.xml`).
  remindo: {
    platforms: ['iOS', 'watchOS', 'Android', 'Wear OS'],
    localData: [
      { fr: 'notes', en: 'notes' },
      { fr: 'rappels', en: 'reminders' },
      { fr: 'routines', en: 'routines' },
      { fr: 'objectifs', en: 'goals' },
      { fr: 'photos du journal', en: 'journal photos' },
      { fr: 'réglages', en: 'settings' },
    ],
    ads: null,
    purchases: [
      {
        kind: 'non-consumable',
        what: {
          fr: 'Remindo Plus (rappels illimités et davantage de photos dans le journal)',
          en: 'Remindo Plus (unlimited reminders and more photos in the journal)',
        },
        productId: 'remindo_plus_lifetime',
      },
    ],
    analytics: null,
    network: {
      purpose: {
        fr: 'télécharger les polices de caractères de l’interface depuis Google Fonts (Google), qui reçoit à cette occasion l’adresse IP de l’appareil, et rien d’autre. Aucune donnée saisie dans Remindo ne fait partie de cet échange. L’achat de Remindo Plus est traité entièrement par l’App Store ou Google Play : l’application demande seulement à la boutique si l’achat a été fait, sans aucun service tiers entre les deux',
        en: 'downloading the interface fonts from Google Fonts (Google), which receives the device’s IP address on that occasion, and nothing else. None of the data you enter in Remindo is part of this exchange. The Remindo Plus purchase is handled entirely by the App Store or Google Play: the app only asks the store whether the purchase was made, with no third-party service in between',
      },
    },
    accounts: null,
    forChildren: false,
    updated: '2026-11-29',
    notes: [
      {
        fr: 'Vos notes vivent dans une base de données locale et ne sont envoyées à aucun serveur, ni d’AppCraft31 ni d’un tiers. L’application n’intègre aucun outil de mesure d’audience ni de rapport de plantage.',
        en: 'Your notes live in a local database and are sent to no server, neither AppCraft31’s nor anyone else’s. The app includes no analytics and no crash reporting tool.',
      },
      {
        fr: 'Si vous utilisez Remindo sur une Apple Watch ou une montre Wear OS, le téléphone envoie à votre montre jumelée un résumé de la journée (rappels, routines, objectifs), et la montre lui renvoie les actions que vous y faites. Cet échange passe par les services de jumelage d’Apple ou de Google, entre vos propres appareils.',
        en: 'If you use Remindo on an Apple Watch or a Wear OS watch, the phone sends your paired watch a summary of the day (reminders, routines, goals), and the watch sends back the actions you take on it. This exchange goes through Apple’s or Google’s pairing services, between your own devices.',
      },
      {
        fr: 'Sur Android, la base de données de Remindo est incluse dans la sauvegarde de votre appareil et dans le transfert vers un nouveau téléphone, pour que vos pense-bêtes ne soient pas perdus. Cette sauvegarde est faite par Android dans votre compte Google, selon vos réglages système ; nous n’y avons pas accès.',
        en: 'On Android, Remindo’s database is included in your device backup and in the transfer to a new phone, so your notes are not lost. This backup is made by Android in your Google account, according to your system settings; we have no access to it.',
      },
    ],
  },

  // Shizuku 1.6 — relu dans ~/StudioProjects/AppStore/timer_café le 29 décembre
  // 2026. Depuis la 1.5, `Bloom/Engine/Telemetry.swift` : Firebase Analytics
  // (projet `mesappsios`), collecte active dès le lancement, aucun interrupteur
  // dans l'app ; demande ATT au premier passage au premier plan, et IDFA associé
  // seulement si elle est acceptée (`setConsent`, sinon stockage et usages
  // publicitaires refusés). Aucun texte saisi (café, recette, note) n'est envoyé.
  // 1.6 : `Bloom/Models/Bean.swift` (cafés, photo du paquet, cran de mouture),
  // stocké dans SwiftData ; appareil photo et photothèque à la demande.
  // `Bloom/Engine/StoreManager.swift` : achat
  // unique « Shizuku Pro » (StoreKit 2, `com.appcraft31.bloom.pro`) et essai
  // gratuit mémorisé localement. Aucun `URLSession` propre à l'app. Données : SwiftData (`Recipe`, `BrewSession`
  // avec note et commentaire de dégustation, `BloomApp.swift`), UserDefaults
  // (réglages, thème Zen, compteurs de la demande de note `ReviewPrompter`).
  // `VoiceController.swift` : `SFSpeechRecognizer` sans
  // `requiresOnDeviceRecognition`, d'où la note sur Apple. Montre :
  // `ConnectivityManager.swift` (WatchConnectivity). Live Activity locale
  // (`LiveActivityController.swift`). iPhone seul (`TARGETED_DEVICE_FAMILY` 1).
  shizuku: {
    platforms: ['iOS', 'watchOS'],
    localData: [
      { fr: 'recettes, dont celles que vous créez', en: 'recipes, including the ones you create' },
      {
        fr: 'journal de brassage (recette, dose, ratio, température, mouture, durée, note et commentaire de dégustation)',
        en: 'brew journal (recipe, dose, ratio, temperature, grind, duration, tasting rating and comment)',
      },
      {
        fr: 'carnet de grains : cafés que vous ajoutez (nom, torréfacteur, origine, torréfaction, date, photo du paquet) et cran de mouture de vos tasses',
        en: 'bean notebook: coffees you add (name, roaster, origin, roast, date, photo of the bag) and the grinder setting of your cups',
      },
      { fr: 'réglages (son, vibrations, écran allumé, thème)', en: 'settings (sound, haptics, screen awake, theme)' },
      {
        fr: 'nombre de brassages terminés et date de la dernière demande de note',
        en: 'number of brews completed and date of the last rating request',
      },
    ],
    ads: null,
    adsNoneDetail: {
      fr: "Shizuku n'affiche aucune publicité et n'intègre aucune régie publicitaire. L'identifiant publicitaire de l'iPhone (IDFA) n'est lu, pour la mesure d'audience décrite plus bas, que si vous acceptez la demande de suivi affichée par iOS.",
      en: 'Shizuku shows no advertising and includes no ad network. The iPhone’s advertising identifier (IDFA) is read, for the analytics described below, only if you accept the tracking request shown by iOS.',
      ja: 'Shizukuは広告を表示せず、広告ネットワークも組み込んでいません。iPhoneの広告識別子（IDFA）は、iOSが表示するトラッキングの許可に同意した場合に限り、後述の利用状況の測定のために読み取られます。',
      ko: 'Shizuku는 광고를 표시하지 않으며 광고 네트워크도 포함하지 않습니다. iPhone의 광고 식별자(IDFA)는 iOS가 표시하는 추적 요청에 동의한 경우에만, 아래에 설명된 사용 통계를 위해 읽힙니다.',
      es: 'Shizuku no muestra publicidad ni integra ninguna red publicitaria. El identificador publicitario del iPhone (IDFA) solo se lee, para la medición descrita más abajo, si aceptas la solicitud de seguimiento que muestra iOS.',
      de: 'Shizuku zeigt keine Werbung und bindet kein Werbenetzwerk ein. Die Werbe-ID des iPhones (IDFA) wird für die unten beschriebene Nutzungsmessung nur gelesen, wenn du der von iOS angezeigten Tracking-Anfrage zustimmst.',
    },
    rightsUninstallDetail: {
      fr: "Désinstaller l'application efface vos recettes, votre journal et votre carnet de grains de l'appareil. Les statistiques d'usage déjà envoyées à Firebase Analytics ne sont pas effacées par la désinstallation : écrivez-nous pour demander leur suppression.",
      en: 'Uninstalling the app erases your recipes, journal and bean notebook from the device. Usage statistics already sent to Firebase Analytics are not erased by uninstalling: write to us to request their deletion.',
      ja: 'アプリを削除すると、レシピ、記録、豆の手帳は端末から消去されます。すでにFirebase Analyticsに送信された利用統計はアプリの削除では消去されません。削除をご希望の場合はご連絡ください。',
      ko: '앱을 삭제하면 레시피, 기록, 원두 노트가 기기에서 지워집니다. 이미 Firebase Analytics로 전송된 사용 통계는 앱을 삭제해도 지워지지 않으므로, 삭제를 원하시면 저희에게 연락해 주세요.',
      es: 'Al desinstalar la aplicación se borran del dispositivo tus recetas, tu diario y tu cuaderno de granos. Las estadísticas de uso ya enviadas a Firebase Analytics no se borran al desinstalar: escríbenos para solicitar su eliminación.',
      de: 'Beim Deinstallieren werden deine Rezepte, dein Journal und dein Bohnen-Notizbuch vom Gerät gelöscht. Bereits an Firebase Analytics gesendete Nutzungsstatistiken werden dadurch nicht gelöscht: Schreib uns, um ihre Löschung zu beantragen.',
    },
    purchases: [
      {
        kind: 'non-consumable',
        what: 'Shizuku Pro (bibliothèque complète, recettes personnalisées, carnet de grains, pilotage vocal et Apple Watch)',
        productId: 'com.appcraft31.bloom.pro',
      },
    ],
    analytics: {
      vendors: ['Firebase Analytics'],
      optOut: false,
      // Identifiant d'installation Firebase, et IDFA si le suivi est autorisé.
      anonymous: false,
      purpose: {
        fr: "comprendre quelles fonctions servent et améliorer l'application : extractions lancées, terminées ou interrompues (type de matériel, étape atteinte), choix du matériel, ouverture du journal et du carnet de grains, tasses et cafés enregistrés (note donnée, présence ou non d'un commentaire ou d'une photo), création de recettes, usage de la voix et de l'Apple Watch, écran d'achat, essai et achat, avec les mesures automatiques de Firebase (sessions, modèle et système de l'appareil, pays, version de l'application, identifiant propre à l'installation). Le nom de vos recettes et de vos cafés, vos commentaires et vos photos ne sont jamais envoyés. Cette mesure démarre au lancement et l'application ne propose pas de réglage pour la couper. L'identifiant publicitaire de l'iPhone n'y est associé que si vous acceptez la demande de suivi affichée par iOS ; vous pouvez changer d'avis dans Réglages → Confidentialité et sécurité → Suivi",
        en: 'understand which features are used and improve the app: brews started, completed or stopped (type of equipment, step reached), equipment choice, opening the journal and the bean notebook, cups and coffees saved (rating given, whether there is a comment or a photo), recipe creation, use of voice control and Apple Watch, purchase screen, trial and purchase, along with Firebase’s automatic measurements (sessions, device model and operating system, country, app version, an installation identifier). The names of your recipes and coffees, your comments and your photos are never sent. This measurement starts at launch and the app offers no setting to turn it off. The iPhone’s advertising identifier is linked to it only if you accept the tracking request shown by iOS; you can change your mind in Settings → Privacy & Security → Tracking',
      },
    },
    network: {
      purpose: {
        fr: "envoyer les statistiques d'usage (Firebase Analytics) et, par Apple, traiter l'achat. Le minuteur, les recettes et le journal fonctionnent hors ligne",
        en: 'send usage statistics (Firebase Analytics) and, through Apple, process the purchase. The timer, recipes and journal work offline',
      },
    },
    accounts: null,
    forChildren: false,
    updated: '2026-12-29',
    notes: [
      {
        fr: 'L’appareil photo et la photothèque ne servent qu’à ajouter, si vous le souhaitez, la photo d’un paquet de café. Cette photo reste sur votre iPhone, dans les données de l’application.',
        en: 'The camera and photo library are only used to add a photo of a coffee bag, if you wish. That photo stays on your iPhone, in the app’s data.',
      },
      {
        fr: 'La commande vocale utilise la reconnaissance vocale d’Apple (Speech), active uniquement pendant que le micro est allumé depuis l’écran de brassage. Selon l’appareil et la langue, Apple peut traiter l’audio sur ses serveurs pour le transcrire, selon sa propre politique de confidentialité ; l’application n’en garde rien et ne cherche dans le texte que « suivant », « pause » ou « reprendre ».',
        en: 'Voice control uses Apple’s speech recognition (Speech), active only while the microphone is on from the brew screen. Depending on the device and language, Apple may process the audio on its servers to transcribe it, under its own privacy policy; the app keeps none of it and only looks for “next”, “pause” or “resume” in the text.',
      },
      {
        fr: 'Avec l’Apple Watch, l’iPhone et la montre échangent les recettes et l’état du brassage en cours par la liaison de jumelage d’Apple (WatchConnectivity), entre vos propres appareils. La Live Activity de l’écran verrouillé est calculée sur l’iPhone.',
        en: 'With the Apple Watch, the iPhone and the watch exchange recipes and the current brew’s state over Apple’s pairing link (WatchConnectivity), between your own devices. The Lock Screen Live Activity is computed on the iPhone.',
      },
    ],
  },

  // Poddroid — relu dans ~/StudioProjects/poddroid le 22 septembre 2026 :
  // `ui/components/BannerAd.kt` affiche une bannière AdMob (unité de
  // production) sur la liste des podcasts et sur le lecteur ; l'ID
  // d'application est déclaré dans `AndroidManifest.xml`. Aucun formulaire
  // UMP n'est implémenté : la politique ne promet donc aucun écran de choix.
  // Relu le 29 novembre 2026 sur la 1.8.0 (versionCode 12, tag `v1.8.0` de
  // ~/StudioProjects/PlayStore/poddroid), en production sur Google Play
  // (`play-upload --check`). Ce qui a changé depuis septembre :
  // `ads/AdsConsentManager.kt` (77743a3) — formulaire UMP au lancement, SDK et
  // bannière seulement si `canRequestAds()`, entrée « Confidentialité des
  // annonces » des Réglages qui appelle `showPrivacyOptionsForm` (3aaa18f,
  // `ui/settings/SettingsScreen.kt`) ; sauvegarde Android de la base Room et des
  // préférences, épisodes exclus (`res/xml/data_extraction_rules.xml`,
  // `backup_rules.xml`) ; Chromecast (`playback/CastSupport.kt`, récepteur
  // multimédia par défaut de Google) et widget « Ma journée » (Glance, local).
  // Recherche : `data/network/ItunesApi.kt` (itunes.apple.com). Toujours aucun
  // achat, aucune mesure d'audience, aucun compte (`app/build.gradle.kts`).
  poddroid: {
    platforms: ['Android'],
    localData: ['abonnements', 'progression d’écoute', 'épisodes téléchargés', 'réglages'],
    ads: {
      network: 'Google AdMob',
      formats: ['banner'],
      ump: true,
      att: false,
      umpReopen: true,
      familyContent: false,
    },
    purchases: [],
    analytics: null,
    network: {
      purpose: {
        fr: "la recherche de podcasts et les classements « Populaires » (annuaire d'Apple, qui reçoit vos termes de recherche), le téléchargement des flux RSS, des pochettes et des épisodes directement chez leurs hébergeurs, et l'affichage de la bannière publicitaire et de son écran de consentement. Si vous diffusez un épisode sur un appareil Chromecast, c'est cet appareil qui le lit, via le service Google Cast",
        en: "podcast search and the “Popular” charts (Apple’s directory, which receives your search terms), downloading RSS feeds, artwork and episodes directly from their hosts, and showing the advertising banner and its consent form. If you cast an episode to a Chromecast device, that device plays it, through the Google Cast service",
      },
    },
    accounts: null,
    forChildren: false,
    updated: '2026-11-29',
    notes: [
      {
        fr: 'En dehors de la publicité, l’application ne contacte que les serveurs des podcasts que vous écoutez et l’annuaire de recherche. Aucun compte, aucune mesure d’audience.',
        en: 'Apart from advertising, the app only contacts the servers of the podcasts you listen to and the search directory. No account, no analytics.',
      },
      {
        fr: "Si la sauvegarde Google est activée sur votre téléphone, Android peut y inclure vos abonnements, votre progression d'écoute et vos préférences (chiffrés et rattachés à votre compte Google), et les copier lors d'un transfert vers un nouvel appareil. Les épisodes téléchargés en sont exclus, et nous n'avons aucun accès à cette sauvegarde, que vous gérez dans les paramètres d'Android.",
        en: 'If Google backup is turned on for your phone, Android may include your subscriptions, listening progress and preferences in it (encrypted and tied to your Google account), and copy them during a transfer to a new device. Downloaded episodes are excluded, and we have no access to this backup, which you manage in Android settings.',
      },
    ],
  },

  // EcoPompe — relu le 29 novembre 2026 : iOS 2.4.0 (build 12, tag `v2.4.0`
  // de ~/StudioProjects/Multistore/Ecopompe/EcoPompe_iOS) et Android 2.4.0
  // (versionCode 30, `main` d'EcoPompe_Android). Aucun SDK de mesure ni de
  // régie : le seul « analytics » de l'audit est `vendor/bundle/…/Fastlane.swift`
  // (outillage fastlane, pas l'app). Réseau : `NetworkService.swift` /
  // `FuelRepository.kt` (roulez-eco.fr, data.gouv.fr), `RoutePlanner.swift` /
  // `RoutePlanner.kt` (Mapbox : texte saisi, position en `proximity`, points de
  // l'itinéraire), et sur Android seulement le fond de carte Google Maps
  // (`play-services-maps`, `StationMapView.kt`, depuis 1872e4b) ; iOS affiche
  // Plans d'Apple (`StationsMapView.swift`, MapKit). Position : dernier relevé
  // en avant-plan gardé sur l'appareil pour la veille de fond et le widget
  // (`StoredLocation.swift`/`.kt`, ignoré au-delà de 3 jours). iPhone et iPad
  // (`TARGETED_DEVICE_FAMILY` 1,2), Android Auto (`EcoPompeCarAppService`) ;
  // CarPlay codé mais désactivé (entitlement non accordé, `project.yml`).
  ecopompe: {
    platforms: ['iOS', 'iPadOS', 'Android', 'Android Auto'],
    localData: [
      'stations favorites',
      'carburant préféré',
      'capacité du réservoir et consommation du véhicule',
      'alertes de prix',
      { fr: 'règles d’alerte de prix cible', en: 'target price alert rules' },
      'historique des prix des favoris',
      { fr: 'pleins saisis dans le suivi de budget', en: 'fill-ups entered in the budget tracker' },
      {
        fr: 'votre dernière position relevée pendant que l’app est ouverte, pour l’alerte « moins cher autour de vous » et le widget (ignorée au-delà de 3 jours)',
        en: 'your last location recorded while the app is open, for the “cheaper around you” alert and the widget (ignored after 3 days)',
      },
      'réglages',
    ],
    ads: null,
    // EcoPompe Pro : achat unique via StoreKit 2 (`Pro/PurchaseService.swift`)
    // et Google Play Billing (`data/pro/PurchaseService.kt`). La fiche disait
    // `purchases: []` — corrigé le 21 septembre 2026.
    purchases: [
      {
        kind: 'non-consumable',
        what: 'EcoPompe Pro (itinéraire, alertes illimitées, historique de 90 jours, budget illimité et export, widget « autour de moi »)',
        productId: 'com.appcraft31.ecopompe.pro.lifetime',
      },
    ],
    analytics: null,
    // Le mode « Sur mon trajet » appelle Mapbox (`RoutePlanner.swift` /
    // `RoutePlanner.kt`) : géocodage de la destination saisie, puis calcul de
    // l'itinéraire depuis la position de départ.
    network: {
      purpose: {
        fr: 'télécharger les prix publiés en données ouvertes par les stations-service françaises (donnees.roulez-eco.fr, data.gouv.fr), afficher le fond de la carte des stations (Plans d’Apple sur iPhone et iPad, Google Maps sur Android) et, uniquement en mode « Sur mon trajet », calculer votre itinéraire avec Mapbox',
        en: 'downloading the prices published as open data by French fuel stations (donnees.roulez-eco.fr, data.gouv.fr), displaying the background of the stations map (Apple Maps on iPhone and iPad, Google Maps on Android) and, only in the “On my route” mode, calculating your route with Mapbox',
      },
    },
    accounts: null,
    forChildren: false,
    updated: '2026-11-29',
    notes: [
      {
        fr: 'Votre position sert, sur votre appareil, à trier les stations par distance. L’application ne la demande jamais en arrière-plan : elle garde seulement le dernier relevé fait pendant que vous l’utilisez, pour la vérification quotidienne des prix et le widget. Elle n’est envoyée à aucun serveur d’AppCraft31, ni à aucun service, sauf lorsque vous utilisez le mode « Sur mon trajet » : le texte de la destination saisie, votre position (pour proposer des adresses proches), votre point de départ et les coordonnées de la destination sont alors envoyés à Mapbox, Inc. (États-Unis) pour proposer des adresses et calculer l’itinéraire, sans aucun identifiant vous concernant. Mapbox les traite selon sa propre politique de confidentialité : https://www.mapbox.com/legal/privacy',
        en: 'Your location is used on your device to sort stations by distance. The app never requests it in the background: it only keeps the last reading taken while you use it, for the daily price check and the widget. It is not sent to any AppCraft31 server or to any service, except when you use the “On my route” mode: the destination text you type, your location (to suggest nearby addresses), your starting point and the destination coordinates are then sent to Mapbox, Inc. (United States) to suggest addresses and calculate the route, without any identifier about you. Mapbox processes them under its own privacy policy: https://www.mapbox.com/legal/privacy',
      },
      {
        fr: 'Sur Android, la carte des stations est affichée par le SDK Google Maps : pour charger le fond de carte, Google reçoit la zone affichée et les informations techniques habituelles de l’appareil, selon sa propre politique (https://policies.google.com/privacy). Sur iPhone et iPad, la carte est celle de Plans d’Apple. L’application n’intègre aucun outil de mesure d’audience, aucun rapport de plantage et aucune régie publicitaire.',
        en: 'On Android, the stations map is displayed by the Google Maps SDK: to load the map background, Google receives the area shown and the device’s usual technical information, under its own policy (https://policies.google.com/privacy). On iPhone and iPad, the map is Apple Maps. The app includes no analytics, no crash reporting and no ad network.',
      },
    ],
  },

  /*
   * AdMob Companion (projet `~/essaies_dev/Admob`, hors du périmètre de
   * `audit-sdk.mjs`, qui ne parcourt que `~/StudioProjects`). Faits relevés
   * dans le code :
   *
   * - `app/build.gradle.kts` ne déclare aucun SDK de régie, aucun moteur
   *   d'achat intégré, aucun outil de mesure : OkHttp, Room, DataStore,
   *   WorkManager, Compose et Glance, rien d'autre. D'où `ads: null`,
   *   `purchases: []` et `analytics: null` — malgré le nom de l'app, qui
   *   *lit* les revenus AdMob d'un compte sans jamais afficher d'annonce.
   * - `auth/OAuthManager.kt` : OAuth 2.0 PKCE dans un Custom Tab, périmètre
   *   `admob.readonly` et `email`.
   * - `auth/TokenStore.kt` : jeton de rafraîchissement chiffré en AES/GCM par
   *   une clé du Keystore Android.
   * - `AndroidManifest.xml` : INTERNET, ACCESS_NETWORK_STATE, POST_NOTIFICATIONS.
   *   Aucune permission de localisation, de contacts, de stockage ou de caméra.
   */
  'admob-companion': {
    platforms: ['Android'],
    localData: [
      {
        fr: 'les métriques AdMob synchronisées (revenus, impressions, clics, eCPM, taux de correspondance), par jour et par dimension',
        en: 'the synced AdMob metrics (earnings, impressions, clicks, eCPM, match rate), by day and by dimension',
      },
      {
        fr: 'la liste des applications et des blocs d’annonces du compte',
        en: 'the list of the account’s apps and ad units',
      },
      {
        fr: 'vos règles d’alerte et l’historique des alertes déclenchées',
        en: 'your alert rules and the history of triggered alerts',
      },
      {
        fr: 'vos réglages : devise d’affichage, fréquence de synchronisation, profondeur d’historique, notifications',
        en: 'your settings: display currency, sync frequency, history depth, notifications',
      },
    ],
    ads: null,
    purchases: [],
    analytics: null,
    network: {
      purpose: {
        fr: 'vous connecter à votre compte Google (accounts.google.com, oauth2.googleapis.com) puis lire les rapports de votre compte AdMob (admob.googleapis.com). L’application ne contacte aucun autre serveur, et notamment aucun serveur d’AppCraft31 : les chiffres vont de Google à votre appareil, sans intermédiaire',
        en: 'signing you in to your Google account (accounts.google.com, oauth2.googleapis.com) and then reading your AdMob account’s reports (admob.googleapis.com). The app contacts no other server, and in particular no AppCraft31 server: the figures go from Google to your device, with nothing in between',
      },
    },
    accounts: {
      service: 'compte Google',
      what: 'lire les rapports de votre propre compte AdMob',
      body: [
        {
          fr: 'AdMob Companion ne crée aucun compte et n’a pas de serveur. Pour lire vos rapports, vous vous connectez à votre compte Google selon le protocole OAuth 2.0 avec PKCE, dans un onglet du navigateur du système : l’application ne voit jamais votre mot de passe, et ne reçoit qu’un jeton d’accès.',
          en: 'AdMob Companion creates no account and has no server. To read your reports, you sign in to your Google account using OAuth 2.0 with PKCE, in a system browser tab: the app never sees your password, and only ever receives a token.',
        },
        {
          fr: 'L’autorisation demandée est « https://www.googleapis.com/auth/admob.readonly », en lecture seule : l’application peut consulter les rapports et l’inventaire de votre compte AdMob, jamais les modifier. S’y ajoute « email », qui sert uniquement à afficher l’adresse du compte connecté dans les réglages.',
          en: 'The scope requested is “https://www.googleapis.com/auth/admob.readonly”, read-only: the app can view your AdMob account’s reports and inventory, never change them. Alongside it, “email” is used solely to show the signed-in account’s address in the settings.',
        },
        {
          fr: 'Les jetons délivrés par Google sont conservés sur l’appareil, chiffrés en AES/GCM par une clé qui ne quitte jamais le Keystore Android. Ils ne sont transmis qu’à Google, pour renouveler l’accès. Se déconnecter depuis les réglages les efface ; vous pouvez également retirer l’accès à tout moment depuis la page « Applications tierces » de votre compte Google.',
          en: 'The tokens issued by Google are kept on the device, encrypted with AES/GCM by a key that never leaves the Android Keystore. They are sent to Google only, to renew access. Signing out from the settings erases them; you can also revoke access at any time from the “Third-party apps” page of your Google account.',
        },
      ],
    },
    forChildren: false,
    updated: '2026-09-06',
    notes: [
      {
        fr: 'Ces éléments sont écrits dans une base de données locale, sur votre appareil, pour que l’application reste consultable hors ligne. Ils y restent jusqu’à la désinstallation.',
        en: 'These are written to a local database on your device, so the app stays readable offline. They remain there until you uninstall it.',
      },
      {
        fr: 'Les notifications d’alerte sont calculées sur l’appareil, à partir de cette base : aucun service de notification distant n’est utilisé, et rien n’est envoyé pour les produire.',
        en: 'Alert notifications are computed on the device from that database: no remote notification service is involved, and nothing is sent out to produce them.',
      },
    ],
  },

  // Tréfonds — lu le 31 décembre 2026 dans ~/StudioProjects/En_developpement/Trefonds
  // (branche `feat/pub`, Unity 6, Google Mobile Ads 11.6.0, UMP 4.0.0), avant la
  // sortie. `App/Ads.cs` : ATT puis UMP, pas d'UMP après un refus du suivi ;
  // lien « Choix des annonces » dans les réglages (`Ads.Choose`) ;
  // `MaxAdContentRating.PG` ; aucune médiation. `Core/AdPolicy.cs` : 2 descentes
  // sans annonce, 300 s entre deux. `Game.cs` : `trefonds.json` et
  // `trefonds_attente.json` dans persistentDataPath ; PlayerPrefs pour les
  // réglages et l'espacement des annonces. Ni achat, ni mesure d'audience, ni
  // compte. `submitAnalytics: 1` : d'où la note sur le moteur Unity.
  trefonds: {
    platforms: ['iOS', 'Android'],
    cloudSync: true,
    localData: [
      {
        fr: 'descente en cours : grille, profondeur, état de la pioche et contenu du sac',
        en: 'the current descent: grid, depth, pickaxe condition and contents of the bag',
        ja: '進行中の探掘：盤面、深さ、つるはしの状態、袋の中身',
        ko: '진행 중인 하강: 퍼즐판, 깊이, 곡괭이 상태, 가방 내용물',
        es: 'el descenso en curso: cuadrícula, profundidad, estado del pico y contenido de la bolsa',
        de: 'der laufende Abstieg: Rätsel, Tiefe, Zustand der Spitzhacke und Inhalt des Beutels',
      },
      {
        fr: 'collection, pioches forgées, objectifs, décors du camp et record de profondeur',
        en: 'collection, forged pickaxes, goals, camp decorations and depth record',
        ja: 'コレクション、作ったつるはし、目標、キャンプの飾り、最深記録',
        ko: '수집품, 제작한 곡괭이, 목표, 캠프 장식, 최고 깊이 기록',
        es: 'colección, picos forjados, objetivos, decoración del campamento y récord de profundidad',
        de: 'Sammlung, geschmiedete Spitzhacken, Ziele, Lagerdekoration und Tiefenrekord',
      },
      {
        fr: 'descente du jour : dernier essai, défis réussis et record',
        en: 'daily descent: last attempt, challenges completed and record',
        ja: '今日の探掘：最後の挑戦、達成した回数、記録',
        ko: '오늘의 하강: 마지막 도전, 성공한 도전 수, 기록',
        es: 'descenso del día: último intento, retos superados y récord',
        de: 'Abstieg des Tages: letzter Versuch, geschaffte Herausforderungen und Rekord',
      },
      {
        fr: 'réglages : musique, sons et vibrations',
        en: 'settings: music, sounds and vibrations',
        ja: '設定：音楽、効果音、振動',
        ko: '설정: 음악, 효과음, 진동',
        es: 'ajustes: música, sonidos y vibraciones',
        de: 'Einstellungen: Musik, Töne und Vibrationen',
      },
      {
        fr: 'nombre de descentes terminées et date de la dernière annonce, pour espacer les publicités',
        en: 'number of descents finished and date of the last ad, used to space ads out',
        ja: '終えた探掘の回数と最後に広告を表示した日時（広告の間隔を空けるため）',
        ko: '완료한 하강 횟수와 마지막 광고 시각(광고 간격을 두기 위함)',
        es: 'número de descensos terminados y fecha del último anuncio, para espaciar la publicidad',
        de: 'Anzahl beendeter Abstiege und Zeitpunkt der letzten Werbung, um Anzeigen zeitlich zu verteilen',
      },
    ],
    notes: [
      {
        fr: 'Ces fichiers peuvent être copiés par la sauvegarde de votre appareil (iCloud ou compte Google), si elle est activée. Cette copie se gère dans les réglages de sauvegarde de l\'appareil.',
        en: 'These files may be copied by your device’s backup (iCloud or Google account), if enabled. That copy is managed in the device’s backup settings.',
        ja: 'これらのファイルは、端末のバックアップ（iCloudまたはGoogleアカウント）が有効な場合、そこにコピーされることがあります。コピーは端末のバックアップ設定で管理できます。',
        ko: '기기 백업(iCloud 또는 Google 계정)이 켜져 있으면 이 파일들이 백업에 복사될 수 있습니다. 복사본은 기기의 백업 설정에서 관리할 수 있습니다.',
        es: 'Estos archivos pueden copiarse en la copia de seguridad de tu dispositivo (iCloud o cuenta de Google), si está activada. Esa copia se gestiona en los ajustes de copia de seguridad del dispositivo.',
        de: 'Diese Dateien können von der Sicherung deines Geräts (iCloud oder Google-Konto) kopiert werden, sofern sie aktiviert ist. Diese Kopie verwaltest du in den Sicherungseinstellungen des Geräts.',
      },
      {
        fr: 'Le jeu est construit avec le moteur Unity, qui peut transmettre à Unity Technologies des informations techniques sur l\'appareil et l\'application (modèle, système, identifiant d\'installation, adresse IP). Leur traitement est décrit dans la politique d\'Unity : https://unity.com/legal/game-player-and-app-user-privacy-policy',
        en: 'The game is built with the Unity engine, which may send Unity Technologies technical information about the device and the app (model, system, installation identifier, IP address). Its processing is described in Unity’s policy: https://unity.com/legal/game-player-and-app-user-privacy-policy',
        ja: '本ゲームはUnityエンジンで作られており、端末とアプリの技術情報（機種、OS、インストール識別子、IPアドレス）がUnity Technologiesに送信されることがあります。その取り扱いはUnityのポリシーをご覧ください：https://unity.com/legal/game-player-and-app-user-privacy-policy',
        ko: '이 게임은 Unity 엔진으로 제작되었으며, 기기와 앱의 기술 정보(모델, 운영체제, 설치 식별자, IP 주소)가 Unity Technologies로 전송될 수 있습니다. 처리 방식은 Unity 정책에 설명되어 있습니다: https://unity.com/legal/game-player-and-app-user-privacy-policy',
        es: 'El juego está hecho con el motor Unity, que puede transmitir a Unity Technologies información técnica sobre el dispositivo y la aplicación (modelo, sistema, identificador de instalación, dirección IP). Su tratamiento se describe en la política de Unity: https://unity.com/legal/game-player-and-app-user-privacy-policy',
        de: 'Das Spiel basiert auf der Unity-Engine, die technische Informationen über Gerät und App (Modell, System, Installationskennung, IP-Adresse) an Unity Technologies übermitteln kann. Die Verarbeitung ist in der Datenschutzerklärung von Unity beschrieben: https://unity.com/legal/game-player-and-app-user-privacy-policy',
      },
    ],
    ads: {
      network: 'Google AdMob',
      formats: ['interstitial', 'rewarded'],
      ump: true,
      att: true,
      umpReopen: true,
      familyContent: false,
      notes: [
        {
          fr: 'La vidéo récompensée répare la pioche cassée et ne se lance que si vous touchez son bouton. L\'interstitiel ne s\'affiche qu\'entre deux descentes : jamais avant la troisième descente terminée, ni moins de cinq minutes après une autre annonce.',
          en: 'The rewarded video repairs a broken pickaxe and only starts if you tap its button. The interstitial only appears between two descents: never before the third finished descent, nor less than five minutes after another ad.',
          ja: '動画リワード広告は壊れたつるはしを直すもので、ボタンを押したときだけ再生されます。インタースティシャル広告は探掘と探掘の間にのみ表示され、3回目の探掘が終わるまでは表示されず、前の広告から5分以内にも表示されません。',
          ko: '보상형 동영상은 부러진 곡괭이를 수리해 주며, 버튼을 눌렀을 때만 재생됩니다. 전면 광고는 하강과 하강 사이에만 표시되며, 세 번째 하강을 마치기 전이나 다른 광고 후 5분 이내에는 표시되지 않습니다.',
          es: 'El vídeo recompensado repara el pico roto y solo empieza si tocas su botón. El intersticial solo aparece entre dos descensos: nunca antes de terminar el tercero, ni a menos de cinco minutos de otro anuncio.',
          de: 'Das Belohnungsvideo repariert die zerbrochene Spitzhacke und startet nur, wenn du seine Schaltfläche antippst. Die Interstitial-Anzeige erscheint nur zwischen zwei Abstiegen: nie vor dem dritten beendeten Abstieg und frühestens fünf Minuten nach einer anderen Anzeige.',
        },
        {
          fr: 'Sur iPhone, la demande de suivi (ATT) vient en premier. Si vous la refusez, l\'écran de consentement de Google n\'est pas affiché et les annonces restent non personnalisées.',
          en: 'On iPhone, the tracking request (ATT) comes first. If you decline it, Google’s consent form is not shown and ads stay non-personalised.',
          ja: 'iPhoneでは、トラッキングの許可（ATT）が先に表示されます。許可しない場合、Googleの同意画面は表示されず、広告はパーソナライズされません。',
          ko: 'iPhone에서는 추적 허용 요청(ATT)이 먼저 표시됩니다. 거부하면 Google 동의 화면이 표시되지 않으며 광고는 맞춤 설정되지 않습니다.',
          es: 'En iPhone, la solicitud de seguimiento (ATT) aparece primero. Si la rechazas, no se muestra el formulario de consentimiento de Google y los anuncios siguen sin personalizar.',
          de: 'Auf dem iPhone kommt zuerst die Tracking-Anfrage (ATT). Lehnst du sie ab, wird das Einwilligungsformular von Google nicht angezeigt und die Werbung bleibt nicht personalisiert.',
        },
        {
          fr: 'Les annonces demandées sont limitées aux contenus classés PG au plus (accord parental conseillé).',
          en: 'Ads are limited to content rated PG at most (parental guidance).',
          ja: '表示を求める広告は、最高でもPG（保護者の助言が必要）区分までの内容に制限しています。',
          ko: '요청하는 광고는 최대 PG(보호자 지도 권장) 등급 콘텐츠로 제한됩니다.',
          es: 'Los anuncios solicitados se limitan a contenidos clasificados como máximo PG (se recomienda supervisión parental).',
          de: 'Angeforderte Anzeigen sind auf Inhalte bis höchstens PG (elterliche Begleitung empfohlen) beschränkt.',
        },
      ],
    },
    purchases: [],
    analytics: null,
    network: {
      purpose: {
        fr: 'charger les annonces de Google et leur écran de consentement. Aucun serveur du studio n\'est contacté, et le jeu se joue entièrement hors ligne',
        en: 'loading Google ads and their consent form. No studio server is contacted, and the game can be played entirely offline',
        ja: 'Googleの広告とその同意画面の読み込み。当スタジオのサーバーには接続せず、ゲームは完全にオフラインで遊べます',
        ko: 'Google 광고와 동의 화면 불러오기. 스튜디오 서버에는 접속하지 않으며, 게임은 완전히 오프라인으로 즐길 수 있습니다',
        es: 'cargar los anuncios de Google y su formulario de consentimiento. No se contacta con ningún servidor del estudio y el juego funciona totalmente sin conexión',
        de: 'das Laden der Google-Anzeigen und ihres Einwilligungsformulars. Kein Server des Studios wird kontaktiert, und das Spiel ist vollständig offline spielbar',
      },
    },
    accounts: null,
    rightsUninstallDetail: {
      fr: 'Désinstaller l\'application efface les données enregistrées sur l\'appareil. Leur éventuelle copie de sauvegarde se supprime depuis les réglages iCloud ou Google de votre appareil.',
      en: 'Uninstalling the app erases the data stored on the device. Any backup copy can be deleted from your device’s iCloud or Google settings.',
      ja: 'アプリをアンインストールすると、端末に保存されたデータは消去されます。バックアップのコピーがある場合は、端末のiCloudまたはGoogleの設定から削除できます。',
      ko: '앱을 삭제하면 기기에 저장된 데이터가 지워집니다. 백업 복사본이 있다면 기기의 iCloud 또는 Google 설정에서 삭제할 수 있습니다.',
      es: 'Al desinstalar la aplicación se borran los datos guardados en el dispositivo. Si existe una copia de seguridad, se elimina desde los ajustes de iCloud o Google del dispositivo.',
      de: 'Beim Deinstallieren der App werden die auf dem Gerät gespeicherten Daten gelöscht. Eine mögliche Sicherungskopie entfernst du in den iCloud- oder Google-Einstellungen deines Geräts.',
    },
    forChildren: false,
    updated: '2026-12-31',
  },
};

export function getPrivacyFacts(slug: string): PrivacyFacts {
  const facts = PRIVACY_FACTS[slug];
  if (!facts) {
    throw new Error(`Aucun fait de confidentialité pour « ${slug} » dans privacy-facts.ts`);
  }
  return facts;
}
