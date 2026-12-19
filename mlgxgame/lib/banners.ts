// Les panneaux qui défilent en haut des pages.
// Pour changer un texte : modifie-le ici, rien d'autre à toucher.

export type Slide = {
  title: string;
  highlight?: string; // le mot du titre qui sera en violet
  text: string;
  cta: string; // le texte du petit lien en bas
  href: string; // où mène un clic sur le panneau
  icon?: string; // un grand symbole à droite
  logo?: boolean; // true = affiche le logo MLGxGame à droite
};

export const homeSlides: Slide[] = [
  {
    title: "Bienvenue sur MLGxGame",
    highlight: "MLGxGame",
    text: "Ton univers entièrement personnalisable",
    cta: "En savoir plus",
    href: "/a-propos",
    logo: true,
  },
  {
    title: "Joue directement",
    highlight: "directement",
    text: "Zéro téléchargement : un clic et tu joues dans ton navigateur.",
    cta: "Voir les jeux en ligne",
    href: "/online",
    icon: "▶",
  },
  {
    title: "Télécharge ton prochain jeu",
    highlight: "prochain jeu",
    text: "Sur PC et mobile, gratuit ou payant : on t'envoie vers la boutique officielle.",
    cta: "Voir les jeux à télécharger",
    href: "/downloads",
    icon: "↓",
  },
];

export const banners = {
  online: [
    {
      title: "Des jeux choisis à la main",
      highlight: "à la main",
      text: "Pour s'amuser sainement, sans rien installer.",
      cta: "Qui sommes-nous ?",
      href: "/a-propos",
      logo: true,
    },
    {
      title: "Envie d'un vrai jeu PC ?",
      highlight: "PC",
      text: "Découvre notre sélection à télécharger sur ordinateur.",
      cta: "Voir les jeux PC",
      href: "/pc",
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
      logo: true,
    },
    {
      title: "Pas envie d'installer ?",
      highlight: "installer",
      text: "Joue directement dans ton navigateur, en un clic.",
      cta: "Voir les jeux en ligne",
      href: "/online",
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
      logo: true,
    },
    {
      title: "Joue sur grand écran",
      highlight: "grand écran",
      text: "Découvre nos jeux à télécharger sur PC.",
      cta: "Voir les jeux PC",
      href: "/pc",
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
      logo: true,
    },
    {
      title: "Joue directement",
      highlight: "directement",
      text: "Zéro téléchargement : un clic et tu joues.",
      cta: "Voir les jeux en ligne",
      href: "/online",
      icon: "▶",
    },
  ],
} satisfies Record<string, Slide[]>;

export type BannerKey = keyof typeof banners;