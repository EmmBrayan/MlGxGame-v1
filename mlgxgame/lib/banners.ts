// Les panneaux qui défilent en haut des pages.
// Pour changer un texte : modifie-le ici, rien d'autre à toucher.

export type Slide = {
  title: string;
  highlight?: string; // le mot du titre qui sera en violet (il ne doit apparaître qu'une fois)
  text: string;
  cta: string; // le texte du petit lien en bas
  href: string; // où mène un clic sur le panneau
  icon?: string; // un grand symbole à droite
  logo?: boolean; // true = affiche le logo MLGxGame à droite
  art?: "manette" | "pc" | "telephone" | "navigateur" | "pc-telephone" | "nav"; // dessin discret en arrière-plan
};

export const homeSlides: Slide[] = [
  {
    title: "Bienvenue sur MLGxGame",
    highlight: "MLGxGame",
    text: "Ton univers entièrement personnalisable",
    cta: "En savoir plus",
    href: "/a-propos",
    art: "manette",
    logo: true,
  },
  {
    title: "Joue directement",
    highlight: "directement",
    text: "Zéro téléchargement : un clic et tu joues dans ton navigateur.",
    cta: "Voir les jeux en ligne",
    href: "/online",
    art: "nav",
    icon: "▶",
  },
  {
    title: "Télécharge ton prochain jeu",
    highlight: "prochain jeu",
    text: "Sur PC et mobile, gratuit ou payant : on t'envoie vers la boutique officielle.",
    cta: "Voir les jeux à télécharger",
    href: "/downloads",
        art: "pc-telephone",
    icon: "↓",
  },
  {
    title: "Crée ton propre site",
    highlight: "ton propre site",
    text: "Des templates prêts à l'emploi pour lancer ton projet.",
    cta: "Voir les templates",
    href: "/templates",
    art: "pc",
    icon: "✦",
  },
  {
    title: "Le confort du gamer",
    highlight: "confort",
    text: "Une sélection d'outils et de matériel pour mieux jouer.",
    cta: "Voir la boutique",
    href: "/boutique",
    art: "manette",
    icon: "★",
  },
];
];

export const banners = {
  online: [
    {
      title: "Des jeux choisis à la main",
      highlight: "à la main",
      text: "Pour s'amuser sainement, sans rien installer.",
      cta: "Qui sommes-nous ?",
      href: "/a-propos",
      art: "manette",
      logo: true,
    },
    {
      title: "Envie d'un vrai jeu PC ?",
      highlight: "PC",
      text: "Découvre notre sélection à télécharger sur ordinateur.",
      cta: "Voir les jeux PC",
      href: "/pc",
      art: "pc",
      icon: "↓",
    },
  ],
  pc: [
    {
      title: "Des jeux pour ton PC",
      highlight: "PC",
      text: "Gratuits ou payants, on t'envoie vers la boutique officielle.",
      cta: "Qui sommes-nous ?",
      href: "/a-propos",
      art: "pc",
      logo: true,
    },
    {
      title: "Pas envie d'installer ?",
      highlight: "installer",
      text: "Joue directement dans ton navigateur, en un clic.",
      cta: "Voir les jeux en ligne",
      href: "/online",
      art: "nav",
      icon: "▶",
    },
  ],
  mobile: [
    {
      title: "Des jeux pour ton téléphone",
      highlight: "téléphone",
      text: "Sur Android et iPhone, gratuits ou payants.",
      cta: "Qui sommes-nous ?",
      href: "/a-propos",
      art: "telephone",
      logo: true,
    },
    {
      title: "Joue sur grand écran",
      highlight: "grand écran",
      text: "Découvre nos jeux à télécharger sur PC.",
      cta: "Voir les jeux PC",
      href: "/pc",
      art: "pc",
      icon: "↓",
    },
  ],
  downloads: [
    {
      title: "Tous nos jeux à télécharger",
      highlight: "télécharger",
      text: "PC, Android et iPhone : choisis ta plateforme.",
      cta: "Qui sommes-nous ?",
      href: "/a-propos",
      art: "navigateur",
      logo: true,
    },
    {
      title: "Joue directement",
      highlight: "directement",
      text: "Zéro téléchargement : un clic et tu joues.",
      cta: "Voir les jeux en ligne",
      href: "/online",
      icon: "▶",
      art: "nav",
    },
  ],
  templates: [
    {
      title: "Des templates pour ton site",
      highlight: "ton site",
      text: "Bientôt : des modèles prêts à l'emploi pour lancer ton projet.",
      cta: "Qui sommes-nous ?",
      href: "/a-propos",
      logo: true,
      art: "navigateur",
    },
    {
      title: "En attendant, joue !",
      highlight: "joue",
      text: "Zéro téléchargement : un clic et tu joues.",
      cta: "Voir les jeux en ligne",
      href: "/online",
      icon: "▶",
      art: "nav",
    },
  ],
  boutique: [
    {
      title: "Le matériel des gamers",
      highlight: "gamers",
      text: "Bientôt : une sélection de matériel gaming facile à trouver.",
      cta: "Qui sommes-nous ?",
      href: "/a-propos",
      logo: true,
      art: "navigateur",
    },
    {
      title: "Un nouveau jeu à essayer ?",
      highlight: "jeu",
      text: "Découvre nos jeux à télécharger sur PC et mobile.",
      cta: "Voir les jeux à télécharger",
      href: "/downloads",
      icon: "↓",
      art: "telephone",
    },
  ],
} satisfies Record<string, Slide[]>;

export type BannerKey = keyof typeof banners;