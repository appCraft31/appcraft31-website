import type { AppCopy, Lang } from '@/lib/types';

/**
 * Textes de la page `apps/glowmi.html`.
 *
 * Écrits le 22 septembre 2026 d'après la version SwiftUI 2.1, relus le
 * 29 novembre 2026 pour la 3.1.0 (iOS et Android), qui est le projet Unity de
 * `~/StudioProjects/Multistore/Glowmi/unity` : 24 espèces
 * (`Core/Models/Species.cs`), 6 âges, 5 personnalités, 7 événements
 * saisonniers (`Core/Models/Basics.cs`), 8 mini-jeux toute l'année plus
 * « Cadeaux express » à Noël (`App/Screens/ActivitiesScreen.cs`), 3 thèmes
 * (`Core/Models/Wardrobe.cs`). Publicité : vidéos récompensées lancées par le
 * joueur et un interstitiel encadré à la sortie d'un mini-jeu, que le pack
 * Premium supprime (`App/Platform/Ads.cs`) — la page ne dit donc plus « pas de
 * publicité imposée ». Le compagnon n'est plus synchronisé dans iCloud (seuls
 * pièces, possessions et série le sont, sur iOS). Widget : iOS seulement.
 * Langues de l'app : fr, en, ja, ko, zh ; les pages ja et ko retombent sur
 * l'anglais.
 */
const fr: AppCopy = {
  tagline: 'Animal virtuel kawaii · gratuit sur iPhone, iPad et Android',

  headline: {
    lead: 'Un œuf mystère,',
    highlight: 'un compagnon pour de vrai.',
  },

  intro:
    'Faites éclore votre œuf, donnez un nom au petit être qui en sort et prenez soin de lui jour après jour. Glowmi vit à son rythme, même application fermée : il a faim, sommeil, envie de jouer — et il grandit selon l’attention que vous lui portez.',

  stats: [
    { value: '24', label: 'espèces à faire éclore' },
    { value: '6', label: 'âges, de l’œuf à l’ancien' },
    { value: '8', label: 'mini-jeux' },
    { value: '7', label: 'événements saisonniers' },
  ],

  sections: [
    {
      id: 'how-it-plays',
      kicker: 'Au quotidien',
      title: 'Il compte sur vous',
      items: [
        { title: 'Une espèce surprise', body: 'L’œuf ne dit rien de ce qu’il contient : l’espèce se révèle à l’éclosion, parmi vingt-quatre.' },
        { title: 'Cinq besoins à suivre', body: 'Faim, joie, énergie, propreté et santé baissent avec le temps. Nourrissez-le, lavez-le, couchez-le, soignez-le s’il tombe malade.' },
        { title: 'Il grandit vraiment', body: 'Bébé, enfant, ado, adulte, ancien : chaque âge change son apparence. À l’âge adulte, la qualité de vos soins fixe sa forme — brillante, équilibrée ou grincheuse.' },
        { title: 'Un caractère à lui', body: 'Gourmand, joueur, dormeur, difficile ou équilibré : sa personnalité est tirée à la naissance et change ses besoins.' },
        { title: 'Le jour et la nuit', body: 'Le ciel de la maison suit l’heure qu’il est, de l’aube à la nuit, et votre compagnon a besoin de dormir.' },
        { title: 'Il réagit au toucher', body: 'Caressez-le, taquinez-le : il répond, et votre lien se renforce, de « Curieux » jusqu’à « Âmes sœurs ».' },
      ],
    },
    {
      id: 'gallery-stack',
      title: 'Dans la maison de Glowmi',
    },
    {
      id: 'features',
      kicker: 'Ce qui vous attend',
      title: 'Des jeux, une garde-robe, un album',
      items: [
        {
          title: 'Huit mini-jeux',
          body: 'Séquence, Mémo des paires, Attrape-gourmandises, Tempo, Grimaces, 1, 2, 3… Glowmi !, Pêche aux poissons et Tour de dango — plus Cadeaux express à Noël : de quoi le rendre heureux et gagner des pièces, avec un classement Game Center ou Google Play Jeux pour chacun.',
        },
        {
          title: 'La garde-robe',
          body: 'Tenues, objets tenus, décors et auras se combinent, et s’essaient sur votre compagnon avant l’achat.',
        },
        {
          title: 'Quêtes et fidélité',
          body: 'Des quêtes chaque jour, et une récompense qui grandit sur sept jours, jusqu’à la boîte mystère.',
        },
        {
          title: 'Les saisons',
          body: 'Hanami, été, Halloween, Noël, Saint-Valentin, White Day et Tsukimi passent dans la maison au fil de l’année.',
        },
        {
          title: 'L’album et la collection',
          body: 'Chaque espèce découverte rejoint la collection, et chaque compagnon laisse un souvenir dans l’album.',
        },
        {
          title: 'Widget et Studio photo',
          body: 'Sur iPhone, nourrissez-le ou caressez-le depuis l’écran d’accueil ; partout, composez des cartes à partager avec vos proches.',
        },
      ],
    },
    {
      id: 'privacy',
      kicker: 'Vie privée',
      title: 'Pas de compte, pas de bannière',
      body: 'Glowmi se joue sans compte et hors ligne. Votre compagnon est enregistré sur votre appareil ; sur iPhone et iPad, vos pièces et vos possessions peuvent suivre dans votre espace iCloud privé. Les vidéos bonus ne se lancent que si vous le choisissez ; une publicité peut passer à la sortie d’un mini-jeu, jamais dans les trente minutes qui suivent le premier lancement, et le pack Premium la supprime. L’application mesure son audience avec Firebase Analytics et reçoit ses rapports de plantage par Crashlytics ; le détail figure dans la politique de confidentialité.',
    },
    {
      id: 'faq',
      kicker: 'Questions fréquentes',
      title: 'Glowmi, en pratique',
    },
  ],

  faq: [
    {
      question: 'Qu’est-ce que Glowmi ?',
      answer:
        'Glowmi est un jeu d’animal virtuel au style kawaii, gratuit sur iPhone, iPad et Android. Tout commence par un œuf mystère : l’espèce qui en sort, parmi vingt-quatre, ne se révèle qu’à l’éclosion. Il faut ensuite nourrir son compagnon, le laver, le coucher et le soigner, car ses besoins baissent avec le temps, même application fermée. Il traverse six âges, de l’œuf à l’ancien, et sa forme adulte dépend de la qualité des soins reçus ; sa personnalité, tirée à la naissance, change ce dont il a besoin. Huit mini-jeux rapportent des pièces pour la garde-robe, et sept événements saisonniers, de Hanami à Tsukimi, rythment l’année. Glowmi se joue sans compte et hors ligne, et s’adresse à qui aime retrouver chaque jour un petit compagnon à choyer. Le jeu est financé par des vidéos bonus facultatives et une publicité à la sortie d’un mini-jeu ; des achats intégrés facultatifs (pack Premium, thème Kira Kira, pièces) sont proposés. Glowmi est édité par AppCraft31, studio indépendant de Toulouse.',
    },
    {
      question: 'Glowmi est-il gratuit ?',
      answer:
        'Oui, Glowmi se télécharge gratuitement sur l’App Store, pour iPhone et iPad, et sur Google Play. Les achats intégrés sont facultatifs : le pack Premium (plus de publicité imposée, pièces des mini-jeux doublées), une offre de bienvenue (thème Kira Kira et 400 pièces), le thème Kira Kira seul et trois lots de pièces. Les pièces se gagnent aussi en jouant aux mini-jeux.',
    },
    {
      question: 'Y a-t-il des publicités dans Glowmi ?',
      answer:
        'Glowmi n’affiche aucune bannière, et ses vidéos bonus ne se lancent que si vous appuyez sur leur bouton. Seule exception : une publicité plein écran peut passer à la sortie d’un mini-jeu, jamais dans les trente minutes qui suivent le premier lancement et au plus dix fois par jour. Le pack Premium la supprime.',
    },
    {
      question: 'Mon Glowmi peut-il mourir si je ne m’en occupe pas ?',
      answer:
        'Oui, un compagnon Glowmi peut mourir si sa santé tombe à zéro faute de soins ; il est protégé pendant ses 48 premières heures, et une vidéo facultative peut le remettre sur pied quand il va mal. S’il meurt, vous pouvez le rappeler à la vie une seule fois, ou faire éclore un nouvel œuf ; son souvenir reste dans l’album.',
    },
    {
      question: 'Combien d’espèces peut-on faire éclore dans Glowmi ?',
      answer:
        'Glowmi compte vingt-quatre espèces, et l’œuf ne dit pas laquelle il contient : elle se révèle à l’éclosion. Chaque espèce découverte rejoint la collection, et à l’âge adulte, la qualité de vos soins fixe sa forme — brillante, équilibrée ou grincheuse.',
    },
    {
      question: 'Faut-il un compte ou une connexion Internet ?',
      answer:
        'Non, Glowmi se joue sans compte et hors ligne : votre compagnon est enregistré sur votre appareil. Les classements des mini-jeux passent par Game Center ou Google Play Jeux, et sur iPhone et iPad, vos pièces et vos possessions peuvent suivre dans votre espace iCloud privé.',
    },
    {
      question: 'Glowmi a-t-il un widget ?',
      answer:
        'Oui, sur iPhone : le widget Glowmi, pour l’écran d’accueil et l’écran verrouillé, permet de nourrir ou de caresser votre compagnon sans ouvrir l’app. Il n’existe pas de widget sur Android.',
    },
  ],

  cta: {
    title: 'Votre œuf attend',
    body: 'Glowmi se télécharge gratuitement sur l’App Store, pour iPhone et iPad, et sur Google Play.',
  },

  meta: {
    title: 'Glowmi — l’animal virtuel kawaii',
    description:
      'Un animal virtuel gratuit sur iPhone, iPad et Android : faites éclore l’une des 24 espèces, prenez soin d’elle jour après jour, jouez à 8 mini-jeux et habillez votre compagnon.',
  },

  chips: [],
};

const en: AppCopy = {
  tagline: 'Kawaii virtual pet · free on iPhone, iPad and Android',

  headline: {
    lead: 'A mystery egg,',
    highlight: 'a companion for real.',
  },

  intro:
    'Hatch your egg, name the little creature inside and look after it day after day. Glowmi lives at its own pace, even when the app is closed: it gets hungry, sleepy or restless, and how it grows depends on the care you give it.',

  stats: [
    { value: '24', label: 'species to hatch' },
    { value: '6', label: 'life stages, from egg to elder' },
    { value: '8', label: 'mini-games' },
    { value: '7', label: 'seasonal events' },
  ],

  sections: [
    {
      id: 'how-it-plays',
      kicker: 'Day to day',
      title: 'It counts on you',
      items: [
        { title: 'A surprise species', body: 'The egg gives nothing away: the species is revealed when it hatches, out of twenty-four.' },
        { title: 'Five needs to watch', body: 'Hunger, joy, energy, cleanliness and health drop over time. Feed it, wash it, put it to bed, and nurse it when it falls ill.' },
        { title: 'It really grows up', body: 'Baby, child, teen, adult, elder: every stage changes how it looks. When it reaches adulthood, the quality of your care decides its form: radiant, balanced or grumpy.' },
        { title: 'A character of its own', body: 'Greedy, playful, sleepy, fussy or balanced: its personality is drawn at birth and changes what it needs.' },
        { title: 'Day and night', body: 'The sky over its home follows the time of day, from dawn to night, and your companion needs its sleep.' },
        { title: 'It responds to touch', body: 'Pet it, tease it: it reacts, and your bond grows, from “Curious” all the way to “Soulmates”.' },
      ],
    },
    {
      id: 'gallery-stack',
      title: 'Inside Glowmi’s home',
    },
    {
      id: 'features',
      kicker: 'What’s inside',
      title: 'Games, a wardrobe, an album',
      items: [
        {
          title: 'Eight mini-games',
          body: 'Sequence, Pair Match, Treat Catch, Tempo, Funny Faces, Red Light, Glowmi!, Goldfish Scooping and Dango Tower, plus Gift Express at Christmas. They keep your companion happy and earn coins, and each one has a Game Center or Google Play Games leaderboard.',
        },
        {
          title: 'The wardrobe',
          body: 'Outfits, held items, backdrops and auras mix and match, and you can try them on your companion before buying.',
        },
        {
          title: 'Quests and loyalty',
          body: 'New quests every day, and a reward that grows over seven days, up to the mystery box.',
        },
        {
          title: 'The seasons',
          body: 'Hanami, summer, Halloween, Christmas, Valentine’s Day, White Day and Tsukimi each take over the house at their time of year.',
        },
        {
          title: 'Album and collection',
          body: 'Every species you discover joins the collection, and every companion leaves a memory in the album.',
        },
        {
          title: 'Widget and photo studio',
          body: 'On iPhone, feed or pet it from your Home Screen; everywhere, design cards to share with friends and family.',
        },
      ],
    },
    {
      id: 'privacy',
      kicker: 'Privacy',
      title: 'No account, no banners',
      body: 'Glowmi works without an account and offline. Your companion is saved on your device; on iPhone and iPad, your coins and belongings can follow you through your private iCloud storage. Bonus videos only play if you choose to watch them; an ad may appear when you leave a mini-game, never in the thirty minutes after the first launch, and the Premium pack removes it. The app measures its audience with Firebase Analytics and receives crash reports through Crashlytics; the details are in the privacy policy.',
    },
    {
      id: 'faq',
      kicker: 'FAQ',
      title: 'Glowmi, in practice',
    },
  ],

  faq: [
    {
      question: 'What is Glowmi?',
      answer:
        'Glowmi is a kawaii virtual pet game, free on iPhone, iPad and Android. It all starts with a mystery egg: the species inside, one of twenty-four, is only revealed when it hatches. You then feed your companion, wash it, put it to bed and nurse it, because its needs drop over time, even when the app is closed. It goes through six life stages, from egg to elder, and its adult form depends on the quality of the care it received; its personality, drawn at birth, changes what it needs. Eight mini-games earn coins for the wardrobe, and seven seasonal events, from Hanami to Tsukimi, mark the year. Glowmi plays without an account and offline, and suits anyone who enjoys caring for a little companion every day. The game is funded by optional bonus videos and an ad when leaving a mini-game; optional in-app purchases (Premium pack, Kira Kira theme, coins) are offered. Glowmi is published by AppCraft31, an independent studio based in Toulouse, France.',
    },
    {
      question: 'Is Glowmi free?',
      answer:
        'Yes, Glowmi is a free download on the App Store, for iPhone and iPad, and on Google Play. In-app purchases are optional: the Premium pack (no more forced ads, double coins from mini-games), a welcome offer (the Kira Kira theme and 400 coins), the Kira Kira theme on its own and three coin packs. Coins can also be earned by playing the mini-games.',
    },
    {
      question: 'Are there ads in Glowmi?',
      answer:
        'Glowmi shows no banner ads, and its bonus videos only play when you tap their button. The one exception: a full-screen ad may appear when you leave a mini-game, never in the thirty minutes after the first launch and at most ten times a day. The Premium pack removes it.',
    },
    {
      question: 'Can my Glowmi die if I don’t look after it?',
      answer:
        'Yes, a Glowmi companion can die if its health drops to zero from lack of care; it is protected for its first 48 hours, and an optional video can nurse it back when it is unwell. If it dies, you can bring it back to life once, or hatch a new egg; its memory stays in the album.',
    },
    {
      question: 'How many species can you hatch in Glowmi?',
      answer:
        'Glowmi has twenty-four species, and the egg gives nothing away: the species is revealed when it hatches. Every species you discover joins the collection, and when a Glowmi reaches adulthood, the quality of your care decides its form: radiant, balanced or grumpy.',
    },
    {
      question: 'Do I need an account or an internet connection to play Glowmi?',
      answer:
        'No, Glowmi works without an account and offline: your companion is saved on your device. Mini-game leaderboards go through Game Center or Google Play Games, and on iPhone and iPad, your coins and belongings can follow you through your private iCloud storage.',
    },
    {
      question: 'Does Glowmi have a widget?',
      answer:
        'Yes, on iPhone: the Glowmi widget, for the Home Screen and the Lock Screen, lets you feed or pet your companion without opening the app. There is no widget on Android.',
    },
  ],

  cta: {
    title: 'Your egg is waiting',
    body: 'Glowmi is a free download on the App Store, for iPhone and iPad, and on Google Play.',
  },

  meta: {
    title: 'Glowmi — the kawaii virtual pet',
    description:
      'A free virtual pet for iPhone, iPad and Android: hatch one of 24 species, look after it day after day, play 8 mini-games and dress up your companion.',
  },

  chips: [],
};

export const pageCopy: Partial<Record<Lang, AppCopy>> = { fr, en };
