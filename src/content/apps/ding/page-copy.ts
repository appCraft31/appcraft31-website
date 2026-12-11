import type { AppCopy, Lang } from '@/lib/types';

/**
 * Textes de la page `apps/ding.html`.
 *
 * Écrits le 11 septembre 2026 d'après le code de `~/StudioProjects/ascenceur` :
 * les règles viennent mot pour mot des pages « Comment jouer » du jeu
 * (`lib/l10n/app_*.arb`, clés `howTo*`), les chiffres du catalogue (30 missions
 * dans `lib/missions/catalog.dart` et `hotel_catalog.dart`, 5 équipements à
 * 3 niveaux dans `lib/progress/modules.dart`, 3 prototypes). Le jeu est financé
 * par AdMob, sans achat qui retire la publicité : aucune phrase ne dit le
 * contraire. Langues : celles du jeu (fr, en, es, de) ; ja et ko retombent sur
 * l'anglais.
 *
 * Revus le 29 novembre 2026 : le jeu est aussi sur Google Play (sous le nom
 * « Elevator Boss », `ding_Unity/CLAUDE.md`), en 2.0.0 Unity ; l'App Store
 * sert encore la 1.0.0. Catalogue inchangé en 2.0 (30 missions, 3 immeubles,
 * `Resources/missions.json`), 5 langues (`strings.json`, `locales`).
 *
 * FAQ ajoutée le 3 décembre 2026 : la 2.0.0 est désormais aussi sur l'App Store
 * (2 décembre 2026, iPhone seul, `targetDevice: 0`). Étoiles par mission
 * (`Core/Progress/PlayerProgress.V2.cs`), vidéos récompensées pour des crédits
 * et la seconde chance (`Core/Ads/AdPolicy.cs`, `App/Screens/RewardedAdIntro.cs`),
 * défi du jour calculé sur l'appareil (`Core/Missions/DailyService.cs`).
 */
const fr: AppCopy = {
  tagline: 'Jeu de gestion d’ascenseur · gratuit sur iPhone et Android',

  headline: {
    lead: 'Tout le monde veut monter.',
    highlight: 'Personne ne veut attendre.',
  },

  intro:
    'Dans Ding!, vous prenez les commandes d’un ascenseur. Touchez un étage pour y envoyer la cabine : des passagers descendent, d’autres montent, et chaque arrêt compte. Regroupez les destinations, surveillez la patience de chacun et gardez de la place pour les valises et les cartons.',

  stats: [
    { value: '30', label: 'missions' },
    { value: '3', label: 'immeubles' },
    { value: '5', label: 'équipements, 3 niveaux chacun' },
    { value: '1', label: 'défi par jour' },
  ],

  sections: [
    {
      id: 'how-it-plays',
      kicker: 'Le principe',
      title: 'Un arrêt. Dix décisions.',
      items: [
        { title: 'Un étage, un arrêt', body: 'Touchez la ligne d’un niveau pour y envoyer la cabine. Elle traverse les autres sans s’arrêter.' },
        { title: 'Un seul arrêt suivant', body: 'Pendant un trajet, touchez un autre niveau : il s’affiche en pointillés. Le retoucher annule.' },
        { title: 'Sorties puis montées', body: 'Aux portes, on descend d’abord, puis les plus anciens montent tant qu’il reste de la place.' },
        { title: 'La patience se lit', body: 'L’arc autour d’une pastille est sa patience. Elle ne baisse qu’en attente. À zéro, la personne prend l’escalier.' },
        { title: 'Les arrêts coûtent cher', body: 'Chaque personne perd 5 points par seconde à bord, avec un minimum de 25 points à la dépose. Regroupez les destinations en évitant les détours !' },
        { title: 'Les chargements prennent la place', body: 'Une caisse et son propriétaire occupent trois places. S’ils ne rentrent pas, ils laissent passer les suivants.' },
      ],
    },
    {
      id: 'gallery-device',
      title: 'Dans la cabine',
    },
    {
      id: 'features',
      kicker: 'Ce qui vous attend',
      title: 'Une carrière, un défi par jour, un atelier',
      items: [
        {
          title: 'Trente missions, trois immeubles',
          body: 'De la Résidence des Tilleuls au Grand Hôtel, en passant par les Bureaux Horizon : groupes à transporter, cartons encombrants, vagues annoncées et demandes facultatives avec prime. Chaque mission a son objectif et sa distinction.',
        },
        {
          title: 'Le défi du jour',
          body: 'Un nouveau défi court chaque jour. Bronze, argent ou or : jusqu’à trois tampons pour fabriquer trois prototypes — Porte-bagages, Volant à inertie et Sélecteur de destination.',
        },
        {
          title: 'L’Atelier',
          body: 'Cinq équipements à améliorer sur trois niveaux : Portes rapides, Cabine extensible, Tableau prévisionnel, Mode express et Interphone. Emportez-en deux par mission et choisissez la finition de votre cabine.',
        },
        {
          title: 'L’entraînement libre',
          body: 'Trois minutes, un score, aucune conséquence : de quoi battre votre record entre deux missions.',
        },
        {
          title: 'Le son des vrais ascenseurs',
          body: 'Le « ding » à chaque ouverture de porte, le moteur pendant les trajets, et une musique d’ascenseur différente pour chaque immeuble.',
        },
        {
          title: 'En cinq langues',
          body: 'Français, anglais, espagnol, allemand et italien, selon la langue de votre téléphone.',
        },
      ],
    },
    {
      id: 'privacy',
      kicker: 'Vie privée',
      title: 'Votre progression reste sur votre téléphone',
      body: 'Pas de compte, pas de serveur de jeu : la carrière, l’Atelier et les défis sont enregistrés sur l’appareil. Seules la publicité, la mesure d’audience et les rapports de plantage communiquent. En Europe, l’écran de consentement vous laisse le choix dès le premier lancement, et les Réglages le rouvrent à tout moment.',
    },
    {
      id: 'faq',
      kicker: 'Questions fréquentes',
      title: 'Ding!, en pratique',
    },
  ],

  faq: [
    {
      question: 'Qu’est-ce que Ding! ?',
      answer:
        'Ding! est un jeu de gestion d’ascenseur pour iPhone et Android, où il s’appelle « Elevator Boss », édité par AppCraft31, studio indépendant de Toulouse. On y pilote la cabine d’un immeuble : on touche un étage pour l’y envoyer, les passagers descendent puis montent, et il faut regrouper les destinations, surveiller la patience de chacun et garder de la place pour les valises et les cartons. Chaque seconde passée à bord coûte des points, si bien que chaque arrêt est une décision. La carrière compte 30 missions réparties dans trois immeubles, de la Résidence des Tilleuls au Grand Hôtel, notées jusqu’à trois étoiles ; s’y ajoutent un défi du jour, un entraînement libre de trois minutes et un Atelier pour équiper la cabine. Il s’adresse aux amateurs de casse-tête et de gestion qui aiment les parties courtes. Il est gratuit, financé par la publicité, sans achat intégré ni compte, en français, anglais, espagnol, allemand et italien.',
    },
    {
      question: 'Ding! est-il gratuit ?',
      answer:
        'Oui. Ding! est gratuit sur iPhone et sur Android, financé par la publicité, sans aucun achat intégré. Des vidéos facultatives rapportent des crédits pour l’Atelier ou offrent une seconde chance après un échec.',
    },
    {
      question: 'Pourquoi Ding! s’appelle-t-il Elevator Boss sur Android ?',
      answer:
        'Ding! et Elevator Boss sont le même jeu : il s’appelle « Ding! » sur l’App Store et « Elevator Boss » sur Google Play. Les missions et les règles sont identiques.',
    },
    {
      question: 'Comment marque-t-on des points dans Ding! ?',
      answer:
        'Dans Ding!, chaque passager perd 5 points par seconde à bord, avec un minimum de 25 points à la dépose. Il faut donc regrouper les destinations et éviter les détours ; à patience nulle, la personne prend l’escalier.',
    },
    {
      question: 'Peut-on jouer à Ding! hors ligne ?',
      answer:
        'Oui. Ding! n’a ni compte ni serveur de jeu : la carrière, l’Atelier et les défis sont enregistrés sur l’appareil. La connexion sert seulement à la publicité, à la mesure d’audience et aux rapports de plantage.',
    },
  ],

  cta: {
    title: 'Sur l’App Store et Google Play',
    body: 'Ding! se télécharge gratuitement sur iPhone, et sur Android sous le nom « Elevator Boss ». Découvrez aussi nos autres jeux de logique.',
  },

  meta: {
    title: 'Ding! — le jeu de gestion d’ascenseur',
    description:
      'Un jeu de gestion d’ascenseur gratuit sur iPhone et Android : 30 missions dans trois immeubles, un défi chaque jour et un atelier pour améliorer votre cabine. Regroupez les destinations, surveillez la patience, évitez les détours.',
  },

  chips: [],
};

const en: AppCopy = {
  tagline: 'Elevator management game · free on iPhone and Android',

  headline: {
    lead: 'Everyone wants to go up.',
    highlight: 'Nobody wants to wait.',
  },

  intro:
    'In Ding!, you run the elevator. Tap a floor to send the car there: some passengers get off, others get on, and every stop counts. Group destinations, watch everyone’s patience and save room for suitcases and boxes.',

  stats: [
    { value: '30', label: 'missions' },
    { value: '3', label: 'buildings' },
    { value: '5', label: 'pieces of gear, 3 levels each' },
    { value: '1', label: 'challenge a day' },
  ],

  sections: [
    {
      id: 'how-it-plays',
      kicker: 'How it plays',
      title: 'One stop. Ten decisions.',
      items: [
        { title: 'One floor, one stop', body: 'Tap a level’s row to send the car there. It passes the others without stopping.' },
        { title: 'Just one next stop', body: 'During a ride, tap another level: it shows as a dotted outline. Tap it again to cancel.' },
        { title: 'Off first, then on', body: 'At the doors, riders get off first, then whoever has waited longest gets on while there’s room.' },
        { title: 'Read the patience', body: 'The arc around a dot is its patience. It only drops while waiting. At zero, the person takes the stairs.' },
        { title: 'Stops are costly', body: 'Each person loses 5 points per second aboard, with at least 25 points at drop-off. Group destinations and avoid detours!' },
        { title: 'Cargo takes up room', body: 'A crate and its owner take three spots. If they don’t fit, they let the next ones go ahead.' },
      ],
    },
    {
      id: 'gallery-device',
      title: 'Inside the car',
    },
    {
      id: 'features',
      kicker: 'In the game',
      title: 'A career, a daily challenge, a workshop',
      items: [
        {
          title: 'Thirty missions, three buildings',
          body: 'From Linden Court through Horizon Offices to the Grand Hotel: groups to move, bulky boxes, announced rushes and optional side jobs with a bonus. Every mission has its own goal and a badge to earn.',
        },
        {
          title: 'The Daily Challenge',
          body: 'A new challenge runs every day. A bronze, silver or gold result earns up to three stamps, which you spend on three prototypes: the Luggage Rack, the Flywheel and the Destination Selector.',
        },
        {
          title: 'The Workshop',
          body: 'Five pieces of gear to upgrade across three levels: Quick Doors, Expandable Car, Forecast Board, Express Mode and Intercom. Take two on each mission and pick your car’s finish.',
        },
        {
          title: 'Free Practice',
          body: 'A three-minute round with a score and no consequences, for chasing your best between missions.',
        },
        {
          title: 'The sound of real elevators',
          body: 'The “ding” every time the doors open, the motor during each ride, and a different elevator tune for every building.',
        },
        {
          title: 'In five languages',
          body: 'French, English, Spanish, German and Italian, following your phone’s language.',
        },
      ],
    },
    {
      id: 'privacy',
      kicker: 'Privacy',
      title: 'Your progress stays on your phone',
      body: 'No account, no game server: your career, Workshop and challenges are saved on the device. Only advertising, analytics and crash reporting go online. In Europe, a consent form asks for your choice on first launch, and you can reopen it from Settings at any time.',
    },
    {
      id: 'faq',
      kicker: 'FAQ',
      title: 'Ding!, in practice',
    },
  ],

  faq: [
    {
      question: 'What is Ding!?',
      answer:
        'Ding! is an elevator management game for iPhone and Android, where it is called “Elevator Boss”, published by AppCraft31, an independent studio based in Toulouse, France. You run a building’s elevator car: tap a floor to send it there, passengers get off and then on, and you have to group destinations, watch everyone’s patience and save room for suitcases and boxes. Every second spent aboard costs points, so every stop is a decision. The career has 30 missions across three buildings, from Linden Court to the Grand Hotel, each rated up to three stars; on top of that come a daily challenge, a three-minute free practice mode and a Workshop to equip your car. It is made for fans of puzzles and management games who like short sessions. It is free, funded by advertising, with no in-app purchases and no account, in English, French, Spanish, German and Italian.',
    },
    {
      question: 'Is Ding! free?',
      answer:
        'Yes. Ding! is free on iPhone and Android, funded by advertising, with no in-app purchases. Optional videos earn credits for the Workshop or give you a second chance after a failed mission.',
    },
    {
      question: 'Why is Ding! called Elevator Boss on Android?',
      answer:
        'Ding! and Elevator Boss are the same game: it is called “Ding!” on the App Store and “Elevator Boss” on Google Play. The missions and rules are identical.',
    },
    {
      question: 'How do you score points in Ding!?',
      answer:
        'In Ding!, each passenger loses 5 points per second aboard, with at least 25 points at drop-off. So group destinations and avoid detours; when someone’s patience runs out, they take the stairs.',
    },
    {
      question: 'Can you play Ding! offline?',
      answer:
        'Yes. Ding! has no account and no game server: your career, Workshop and challenges are saved on the device. The connection is only used for advertising, analytics and crash reports.',
    },
  ],

  cta: {
    title: 'On the App Store and Google Play',
    body: 'Ding! is a free download for iPhone, and for Android under the name “Elevator Boss”. Have a look at our other logic games too.',
  },

  meta: {
    title: 'Ding! — the elevator management game',
    description:
      'A free elevator management game for iPhone and Android: 30 missions across three buildings, a new challenge every day and a workshop to upgrade your car. Group destinations, keep an eye on patience and avoid detours.',
  },

  chips: [],
};

const es: AppCopy = {
  tagline: 'Juego de gestión de ascensor · gratis en iPhone y Android',

  headline: {
    lead: 'Todo el mundo quiere subir.',
    highlight: 'Nadie quiere esperar.',
  },

  intro:
    'En Ding!, tomas los mandos de un ascensor. Toca una planta para enviar la cabina: unos pasajeros bajan, otros suben y cada parada cuenta. Agrupa los destinos, vigila la paciencia de cada uno y deja sitio para maletas y cajas.',

  stats: [
    { value: '30', label: 'misiones' },
    { value: '3', label: 'edificios' },
    { value: '5', label: 'equipos, 3 niveles cada uno' },
    { value: '1', label: 'reto al día' },
  ],

  sections: [
    {
      id: 'how-it-plays',
      kicker: 'Cómo se juega',
      title: 'Una parada. Diez decisiones.',
      items: [
        { title: 'Una planta, una parada', body: 'Toca la fila de una planta para enviar allí la cabina. Pasa por las demás sin detenerse.' },
        { title: 'Una sola parada siguiente', body: 'Durante un trayecto, toca otra planta: aparece punteada. Tócala otra vez para anularla.' },
        { title: 'Primero salen, luego entran', body: 'En las puertas, primero se baja; luego suben los que más llevan esperando, mientras quede sitio.' },
        { title: 'La paciencia se ve', body: 'El arco que rodea cada círculo es su paciencia. Solo baja mientras espera. A cero, la persona se va por la escalera.' },
        { title: 'Las paradas salen caras', body: 'Cada persona pierde 5 puntos por segundo a bordo, con un mínimo de 25 puntos al bajar. ¡Agrupa los destinos y evita los rodeos!' },
        { title: 'Las cargas ocupan sitio', body: 'Un cajón y su dueño ocupan tres plazas. Si no caben, dejan pasar a los siguientes.' },
      ],
    },
    {
      id: 'gallery-device',
      title: 'Dentro de la cabina',
    },
    {
      id: 'features',
      kicker: 'Lo que te espera',
      title: 'Una carrera, un reto al día, un taller',
      items: [
        {
          title: 'Treinta misiones, tres edificios',
          body: 'El Residencial Los Tilos, las Oficinas Horizonte y el Gran Hotel: grupos que transportar, cajas voluminosas, oleadas anunciadas y servicios opcionales con prima. Cada misión tiene su objetivo y una insignia que conseguir.',
        },
        {
          title: 'El reto diario',
          body: 'Un nuevo reto corto cada día. Bronce, plata u oro: hasta tres sellos para fabricar tres prototipos — Portaequipajes, Volante de inercia y Selector de destino.',
        },
        {
          title: 'El taller',
          body: 'Cinco equipos que mejorar en tres niveles: Puertas rápidas, Cabina extensible, Panel de previsión, Modo exprés e Interfono. Llévate dos en cada misión y elige el acabado de tu cabina.',
        },
        {
          title: 'El entrenamiento libre',
          body: 'Tres minutos, una puntuación, sin consecuencias: lo justo para superar tu récord entre dos misiones.',
        },
        {
          title: 'El sonido de los ascensores de verdad',
          body: 'El «ding» cada vez que se abren las puertas, el motor durante los trayectos y una música de ascensor distinta para cada edificio.',
        },
        {
          title: 'En cinco idiomas',
          body: 'Francés, inglés, español, alemán e italiano, según el idioma de tu teléfono.',
        },
      ],
    },
    {
      id: 'privacy',
      kicker: 'Privacidad',
      title: 'Tu progreso se queda en tu teléfono',
      body: 'Sin cuenta ni servidor de juego: la carrera, el taller y los retos se guardan en el dispositivo. Solo la publicidad, la medición de uso y los informes de errores se comunican. En Europa, la pantalla de consentimiento te deja elegir desde el primer inicio, y los Ajustes la vuelven a abrir cuando quieras.',
    },
  ],

  cta: {
    title: 'En el App Store y Google Play',
    body: 'Ding! se descarga gratis en iPhone, y en Android con el nombre «Elevator Boss». Descubre también nuestros otros juegos de lógica.',
  },

  meta: {
    title: 'Ding! — el juego de gestión de ascensor',
    description:
      'Un juego de gestión de ascensor gratuito para iPhone y Android: 30 misiones en tres edificios, un reto cada día y un taller para mejorar tu cabina. Agrupa los destinos, vigila la paciencia y evita los rodeos.',
  },

  chips: [],
};

const de: AppCopy = {
  tagline: 'Aufzug-Managementspiel · kostenlos für iPhone und Android',

  headline: {
    lead: 'Alle wollen nach oben.',
    highlight: 'Keiner will warten.',
  },

  intro:
    'In Ding! steuerst du einen Aufzug. Tippe auf eine Etage, um die Kabine loszuschicken: Fahrgäste steigen aus, andere steigen ein, und jeder Halt zählt. Bündle die Ziele, behalte die Geduld aller im Blick und schaffe Platz für Koffer und Kartons.',

  stats: [
    { value: '30', label: 'Missionen' },
    { value: '3', label: 'Gebäude' },
    { value: '5', label: 'Ausrüstungsteile mit je 3 Stufen' },
    { value: '1', label: 'Herausforderung pro Tag' },
  ],

  sections: [
    {
      id: 'how-it-plays',
      kicker: 'So wird gespielt',
      title: 'Ein Halt. Zehn Entscheidungen.',
      items: [
        { title: 'Eine Etage, ein Halt', body: 'Tipp auf eine Etage, um die Kabine dorthin zu schicken. Sie fährt ohne Halt an den anderen vorbei.' },
        { title: 'Nur ein nächster Halt', body: 'Tipp während der Fahrt auf eine andere Etage: Sie erscheint gestrichelt. Nochmal tippen hebt sie auf.' },
        { title: 'Erst aus-, dann einsteigen', body: 'An der Tür steigen erst alle aus, dann die am längsten Wartenden ein, solange Platz ist.' },
        { title: 'Geduld im Blick', body: 'Der Bogen um einen Punkt zeigt seine Geduld. Sie sinkt nur beim Warten. Bei null nimmt die Person die Treppe.' },
        { title: 'Halte kosten viel', body: 'Jede Person verliert pro Sekunde an Bord 5 Punkte, bringt beim Aussteigen aber mindestens 25. Bündle die Ziele und vermeide Umwege!' },
        { title: 'Ladung braucht Platz', body: 'Eine Kiste und ihr Besitzer belegen drei Plätze. Passen sie nicht rein, lassen sie die Nächsten vor.' },
      ],
    },
    {
      id: 'gallery-device',
      title: 'In der Kabine',
    },
    {
      id: 'features',
      kicker: 'Was dich erwartet',
      title: 'Eine Karriere, eine tägliche Herausforderung, eine Werkstatt',
      items: [
        {
          title: 'Dreißig Missionen, drei Gebäude',
          body: 'Lindenhof, Bürohaus Horizont und Grand Hotel: Gruppen, sperrige Kartons, angekündigter Andrang und Sonderwünsche mit Prämie. Jede Mission hat ihr eigenes Ziel und eine Auszeichnung, die du dir holen kannst.',
        },
        {
          title: 'Die tägliche Herausforderung',
          body: 'Jeden Tag eine neue, kurze Herausforderung. Bronze, Silber oder Gold: bis zu drei Stempel, um drei Prototypen zu bauen — Gepäckablage, Schwungrad und Zielwähler.',
        },
        {
          title: 'Die Werkstatt',
          body: 'Fünf Ausrüstungsteile mit je drei Stufen: Schnelltüren, XL-Kabine, Vorschautafel, Expressmodus und Sprechanlage. Nimm zwei davon auf jede Mission mit und wähle die Lackierung deiner Kabine.',
        },
        {
          title: 'Freies Training',
          body: 'Drei Minuten, eine Punktzahl, keine Folgen: genug, um zwischen zwei Missionen deinen Rekord zu knacken.',
        },
        {
          title: 'Der Klang echter Aufzüge',
          body: 'Das „Ding“ bei jedem Türöffnen, der Motor während der Fahrt und für jedes Gebäude eine eigene Aufzugsmusik.',
        },
        {
          title: 'In fünf Sprachen',
          body: 'Französisch, Englisch, Spanisch, Deutsch und Italienisch, je nach Sprache deines Smartphones.',
        },
      ],
    },
    {
      id: 'privacy',
      kicker: 'Datenschutz',
      title: 'Dein Fortschritt bleibt auf deinem Smartphone',
      body: 'Kein Konto, kein Spielserver: Karriere, Werkstatt und Herausforderungen werden auf dem Gerät gespeichert. Nur die Werbung, die Nutzungsmessung und die Absturzberichte kommunizieren. In Europa lässt dir das Einwilligungsformular ab dem ersten Start die Wahl, und die Einstellungen öffnen es jederzeit wieder.',
    },
  ],

  cta: {
    title: 'Im App Store und bei Google Play',
    body: 'Ding! gibt es kostenlos fürs iPhone und, unter dem Namen „Elevator Boss“, für Android. Entdecke auch unsere anderen Logikspiele.',
  },

  meta: {
    title: 'Ding! — das Aufzug-Managementspiel',
    description:
      'Ein kostenloses Aufzug-Managementspiel für iPhone und Android: 30 Missionen in drei Gebäuden, jeden Tag eine neue Herausforderung und eine Werkstatt für deine Kabine. Bündle die Ziele, achte auf die Geduld, vermeide Umwege.',
  },

  chips: [],
};

export const pageCopy: Partial<Record<Lang, AppCopy>> = { fr, en, es, de };
