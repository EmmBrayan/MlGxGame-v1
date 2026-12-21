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

export const banners = {
  online: [
    {
      title: "Envie d'un vrai jeu PC ?",
      highlight: "PC",
      text: "Découvre notre sélection à télécharger sur ordinateur.",
      cta: "Voir les jeux PC",
      href: "/pc",
      art: "pc",
      icon: "↓",
    },
    {
      title: "Joue aussi sur téléphone",
      highlight: "téléphone",
      text: "Des jeux pour Android et iPhone, gratuits ou payants.",
      cta: "Voir les jeux mobile",
      href: "/mobile",
      art: "telephone",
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
  ],
  pc: [
    {
      title: "Pas envie d'installer ?",
      highlight: "installer",
      text: "Joue directement dans ton navigateur, en un clic.",
      cta: "Voir les jeux en ligne",
      href: "/online",
      art: "nav",
      icon: "▶",
    },
    {
      title: "Joue aussi sur téléphone",
      highlight: "téléphone",
      text: "Des jeux pour Android et iPhone, gratuits ou payants.",
      cta: "Voir les jeux mobile",
      href: "/mobile",
      art: "telephone",
      icon: "↓",
    },
    {
      title: "Le confort du gamer",
      highlight: "confort",
      text: "Une sélection de matériel pour mieux jouer.",
      cta: "Voir la boutique",
      href: "/boutique",
      art: "manette",
      icon: "★",
    },
  ],
  mobile: [
    {
      title: "Joue sur grand écran",
      highlight: "grand écran",
      text: "Découvre nos jeux à télécharger sur PC.",
      cta: "Voir les jeux PC",
      href: "/pc",
      art: "pc",
      icon: "↓",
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
    {
      title: "Le confort du gamer",
      highlight: "confort",
      text: "Une sélection de matériel pour mieux jouer.",
      cta: "Voir la boutique",
      href: "/boutique",
      art: "manette",
      icon: "★",
    },
  ],
  downloads: [
    {
      title: "Joue directement",
      highlight: "directement",
      text: "Zéro téléchargement : un clic et tu joues.",
      cta: "Voir les jeux en ligne",
      href: "/online",
      art: "nav",
      icon: "▶",
    },
    {
      title: "Le confort du gamer",
      highlight: "confort",
      text: "Une sélection de matériel pour mieux jouer.",
      cta: "Voir la boutique",
      href: "/boutique",
      art: "manette",
      icon: "★",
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
  ],
  templates: [
    {
      title: "Le confort du gamer",
      highlight: "confort",
      text: "Une sélection de matériel pour mieux jouer.",
      cta: "Voir la boutique",
      href: "/boutique",
      art: "manette",
      icon: "★",
    },
    {
      title: "Une pause jeu ?",
      highlight: "pause",
      text: "Zéro téléchargement : un clic et tu joues.",
      cta: "Voir les jeux en ligne",
      href: "/online",
      art: "nav",
      icon: "▶",
    },
    {
      title: "Télécharge ton prochain jeu",
      highlight: "prochain jeu",
      text: "Sur PC et mobile, gratuit ou payant.",
      cta: "Voir les jeux à télécharger",
      href: "/downloads",
      art: "pc-telephone",
      icon: "↓",
    },
  ],
  boutique: [
    {
      title: "Joue directement",
      highlight: "directement",
      text: "Zéro téléchargement : un clic et tu joues.",
      cta: "Voir les jeux en ligne",
      href: "/online",
      art: "nav",
      icon: "▶",
    },
    {
      title: "Télécharge ton prochain jeu",
      highlight: "prochain jeu",
      text: "Sur PC et mobile, gratuit ou payant.",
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
  ],
} satisfies Record<string, Slide[]>;

export type BannerKey = keyof typeof banners;
