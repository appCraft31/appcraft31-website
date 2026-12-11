import type { AboutLang } from '@/lib/about';

/**
 * Textes de la page « À propos ».
 *
 * Écrits à partir des seuls faits fournis par le studio (décembre 2026) :
 * démarré en 2026 à Toulouse ; une seule personne, passionnée de jeux vidéo
 * depuis toujours, qui a toujours voulu en créer ; dans l'informatique depuis
 * une dizaine d'années, comme ingénieur DevOps.
 *
 * Anonymat voulu : ni nom, ni prénom, ni photo, ni aucun autre détail
 * personnel — ici comme dans le JSON-LD (pas de `Person`). Ne rien ajouter
 * qui ne soit pas l'un de ces faits ou une donnée du registre.
 */
export interface AboutCopy {
  metaTitle: string;
  metaDescription: string;
  kicker: string;
  h1: string;
  intro: string;
  sections: { title: string; paragraphs: string[] }[];
  catalogTitle: string;
  /** `{games}` et `{apps}` : comptés dans le registre. */
  catalogIntro: string;
  gamesTitle: string;
  appsTitle: string;
  findTitle: string;
  links: {
    appStore: string;
    googlePlay: string;
    wikidata: string;
    email: string;
  };
}

export const ABOUT_COPY: Record<AboutLang, AboutCopy> = {
  fr: {
    metaTitle: 'À propos d’AppCraft31, studio indépendant à Toulouse',
    metaDescription:
      'AppCraft31 est un studio indépendant de jeux et d’applications mobiles, lancé en 2026 à Toulouse et porté par une seule personne. Ses jeux, ses apps, et où le trouver.',
    kicker: 'Le studio',
    h1: 'À propos d’AppCraft31',
    intro:
      'AppCraft31 est un studio indépendant de jeux et d’applications mobiles. Il a démarré en 2026, à Toulouse.',
    sections: [
      {
        title: 'Une seule personne',
        paragraphs: [
          'Derrière le studio, il n’y a qu’une personne. Elle joue aux jeux vidéo depuis toujours, et a toujours eu envie d’en créer. AppCraft31 est né de cette envie.',
        ],
      },
      {
        title: 'Un métier dans l’informatique',
        paragraphs: [
          'Cette personne travaille dans l’informatique depuis une dizaine d’années, comme ingénieur DevOps.',
        ],
      },
    ],
    catalogTitle: 'Le catalogue',
    catalogIntro: 'Le studio publie aujourd’hui {games} jeux et {apps} applications pour iPhone et Android.',
    gamesTitle: 'Jeux',
    appsTitle: 'Applications',
    findTitle: 'Où trouver AppCraft31',
    links: {
      appStore: 'Page développeur sur l’App Store',
      googlePlay: 'Page développeur sur Google Play',
      wikidata: 'Fiche Wikidata',
      email: 'Courriel :',
    },
  },
  en: {
    metaTitle: 'About AppCraft31, an independent studio in Toulouse',
    metaDescription:
      'AppCraft31 is an independent mobile games and apps studio, started in 2026 in Toulouse, France, and run by one person. Its games, its apps, and where to find it.',
    kicker: 'The studio',
    h1: 'About AppCraft31',
    intro: 'AppCraft31 is an independent studio making mobile games and apps. It started in 2026, in Toulouse, France.',
    sections: [
      {
        title: 'One person',
        paragraphs: [
          'There is one person behind the studio. They have played video games for as long as they can remember, and have always wanted to make their own. AppCraft31 grew out of that wish.',
        ],
      },
      {
        title: 'A background in IT',
        paragraphs: ['That person has worked in IT for about ten years, as a DevOps engineer.'],
      },
    ],
    catalogTitle: 'The catalogue',
    catalogIntro: 'The studio currently publishes {games} games and {apps} apps for iPhone and Android.',
    gamesTitle: 'Games',
    appsTitle: 'Apps',
    findTitle: 'Where to find AppCraft31',
    links: {
      appStore: 'Developer page on the App Store',
      googlePlay: 'Developer page on Google Play',
      wikidata: 'Wikidata entry',
      email: 'Email:',
    },
  },
};
