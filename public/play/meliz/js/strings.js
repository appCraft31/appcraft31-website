/**
 * Libellés du jeu, en français et anglais uniquement — les banques de mots
 * n'existent que dans ces deux langues (le js/i18n.js du site en gère six,
 * mais les brancher ici afficherait une interface traduite sur des grilles
 * anglaises).
 */

export const STRINGS = {
  fr: {
    'menu.daily': 'Grille du jour',
    'menu.daily_sub': 'Une grille par jour, la même pour tout le monde.',
    'menu.daily_done': 'Grille du jour terminée — nouvelle grille demain.',
    'menu.streak': 'Série : {n} jour(s)',
    'menu.play': 'Jouer',
    'game.words': 'Mots à trouver',
    'game.hint': 'Indice',
    'game.hints_left': '{n} restant(s)',
    'game.pause': 'Pause',
    'game.resume': 'Reprendre',
    'game.paused': 'Partie en pause',
    'game.quit': 'Menu',
    'game.loading': 'Génération de la grille…',
    'victory.title': 'Bravo !',
    'victory.time': 'Temps',
    'victory.score': 'Score',
    'victory.streak': 'Série',
    'victory.share': 'Partager',
    'victory.copied': 'Résultat copié !',
    'victory.menu': 'Menu',
    'cta.title': 'Mêliz est disponible sur mobile',
    'cta.sub': 'Des grilles à volonté, au thème et à la difficulté de votre choix, le mode histoire et ses 270 niveaux, et le jeu hors ligne.',
    'cta.appstore_alt': 'Télécharger Mêliz dans l’App Store',
    'cta.play_alt': 'Disponible sur Google Play',
    'theme.animals': 'Animaux',
    'theme.fruits': 'Fruits',
    'theme.countries': 'Pays',
    'theme.sports': 'Sports',
    'theme.colors': 'Couleurs',
    'theme.jobs': 'Métiers',
    'theme.space': 'Espace',
    'theme.music': 'Musique',
    'theme.transport': 'Transport',
    'share.text': 'Mêliz — {date} · ⏱ {time} · {words} mots · {points} pts',
    'back.site': 'Retour au site',
    'seo.h1': 'Mots mêlés en ligne',
    'seo.intro': 'Mêliz est un jeu de mots mêlés gratuit — aussi appelé mots cachés — qui se joue en ligne, directement dans votre navigateur : pas de téléchargement, pas d’inscription. Chaque jour, une nouvelle grille vous attend, la même pour tous les joueurs. Pour jouer davantage, l’application iOS et Android propose des grilles à volonté.',
    'seo.how_title': 'Comment jouer aux mots mêlés',
    'seo.how_body': 'Chaque grille cache une liste de mots à retrouver. Faites glisser le doigt ou la souris de la première à la dernière lettre pour valider un mot. Les mots se lisent horizontalement, verticalement et en diagonale, parfois à l’envers. Le chronomètre tourne : plus vous êtes rapide, plus le score est élevé.',
    'seo.themes_title': 'Une grille par jour',
    'seo.themes_body': 'Chaque jour à minuit, une nouvelle grille de 12 × 12 cache dix mots, sur un thème qui change d’un jour à l’autre : animaux, fruits, pays, sports, couleurs ou métiers. Elle est la même pour tous les joueurs et se joue une fois par jour. Une fois terminée, rendez-vous le lendemain, ou continuez sur l’application Mêliz.',
    'seo.faq_title': 'Questions fréquentes',
    'seo.q1': 'Le jeu est-il gratuit ?',
    'seo.a1': 'Oui, entièrement gratuit et sans inscription. Aucune donnée n’est envoyée à un serveur : votre série reste dans votre navigateur.',
    'seo.q2': 'Faut-il télécharger quelque chose ?',
    'seo.a2': 'Non. La partie se lance directement dans le navigateur, sur ordinateur, tablette ou téléphone.',
    'seo.q3': 'Qu’est-ce que la grille du jour ?',
    'seo.a3': 'Une grille unique, identique pour tous les joueurs, renouvelée chaque jour. Terminez-la plusieurs jours d’affilée pour faire grimper votre série.',
    'seo.q4': 'Puis-je jouer hors connexion ?',
    'seo.a4': 'La version web nécessite une connexion pour charger la page. Les applications iOS et Android fonctionnent hors ligne et ajoutent des grilles à volonté, le mode histoire, les statistiques et les succès.',
    'seo.q5': 'Puis-je jouer plusieurs grilles par jour ?',
    'seo.a5': 'La version web propose une seule grille par jour. Pour enchaîner les parties, les applications iOS et Android offrent des grilles à volonté, au thème et à la difficulté de votre choix.',
    'seo.more': 'En savoir plus sur l’application Mêliz',
  },
  en: {
    'menu.daily': 'Daily grid',
    'menu.daily_sub': 'One grid a day, the same for everyone.',
    'menu.daily_done': 'Today’s grid is done — a new one tomorrow.',
    'menu.streak': 'Streak: {n} day(s)',
    'menu.play': 'Play',
    'game.words': 'Words to find',
    'game.hint': 'Hint',
    'game.hints_left': '{n} left',
    'game.pause': 'Pause',
    'game.resume': 'Resume',
    'game.paused': 'Game paused',
    'game.quit': 'Menu',
    'game.loading': 'Building the grid…',
    'victory.title': 'Well done!',
    'victory.time': 'Time',
    'victory.score': 'Score',
    'victory.streak': 'Streak',
    'victory.share': 'Share',
    'victory.copied': 'Result copied!',
    'victory.menu': 'Menu',
    'cta.title': 'Mêliz is available on mobile',
    'cta.sub': 'Unlimited grids with the theme and difficulty of your choice, story mode with its 270 levels, and offline play.',
    'cta.appstore_alt': 'Download Mêliz on the App Store',
    'cta.play_alt': 'Get it on Google Play',
    'theme.animals': 'Animals',
    'theme.fruits': 'Fruits',
    'theme.countries': 'Countries',
    'theme.sports': 'Sports',
    'theme.colors': 'Colors',
    'theme.jobs': 'Jobs',
    'theme.space': 'Space',
    'theme.music': 'Music',
    'theme.transport': 'Transport',
    'share.text': 'Mêliz — {date} · ⏱ {time} · {words} words · {points} pts',
    'back.site': 'Back to the site',
    'seo.h1': 'Online word search',
    'seo.intro': 'Mêliz is a free word search game — also known as hidden words — played online, right in your browser: no download, no sign-up. Every day, a new grid awaits, the same for every player. To play more, the iOS and Android app offers unlimited grids.',
    'seo.how_title': 'How to play word search',
    'seo.how_body': 'Every grid hides a list of words. Drag your finger or mouse from the first to the last letter to confirm a word. Words read horizontally, vertically and diagonally, sometimes backwards. The clock is running: the faster you are, the higher your score.',
    'seo.themes_title': 'One grid a day',
    'seo.themes_body': 'Every day at midnight, a new 12 × 12 grid hides ten words, on a theme that changes from one day to the next: animals, fruits, countries, sports, colors or jobs. It is the same for every player and can be played once a day. Once it is done, come back tomorrow, or keep going in the Mêliz app.',
    'seo.faq_title': 'Frequently asked questions',
    'seo.q1': 'Is the game free?',
    'seo.a1': 'Yes, completely free and sign-up free. Nothing is sent to a server: your streak stays in your browser.',
    'seo.q2': 'Do I need to download anything?',
    'seo.a2': 'No. The game starts straight in your browser, on desktop, tablet or phone.',
    'seo.q3': 'What is the daily grid?',
    'seo.a3': 'A single grid, the same for every player, renewed each day. Finish it several days in a row to build your streak.',
    'seo.q4': 'Can I play offline?',
    'seo.a4': 'The web version needs a connection to load the page. The iOS and Android apps work offline and add unlimited grids, story mode, statistics and achievements.',
    'seo.q5': 'Can I play more than one grid a day?',
    'seo.a5': 'The web version offers a single grid a day. To play game after game, the iOS and Android apps offer unlimited grids, with the theme and difficulty of your choice.',
    'seo.more': 'Learn more about the Mêliz app',
  },
};

/** `?lang=` sinon la langue du navigateur, avec repli sur l'anglais. */
export function detectLanguage() {
  const param = new URLSearchParams(location.search).get('lang');
  if (param && STRINGS[param]) return param;
  // Version statique d'une langue (`en.html`, écrite par scripts/build-play-locales.mjs).
  const forced = document.documentElement.dataset.lang;
  if (forced && STRINGS[forced]) return forced;
  const nav = (navigator.language || 'en').slice(0, 2).toLowerCase();
  return STRINGS[nav] ? nav : 'en';
}

export function createTranslator(lang) {
  const table = STRINGS[lang] || STRINGS.en;
  return function t(key, params) {
    let value = table[key] || STRINGS.en[key] || key;
    if (params) {
      for (const [k, v] of Object.entries(params)) {
        value = value.replace(`{${k}}`, v);
      }
    }
    return value;
  };
}
