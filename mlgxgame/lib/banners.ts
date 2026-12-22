// Les panneaux qui défilent en haut des pages (en français et en anglais).
// Pour changer un texte : modifie-le ici, rien d'autre à toucher.
// Chaque texte a deux versions : { fr: "...", en: "..." }.
// "highlight" = le mot du titre qui sera en violet : il doit apparaître UNE fois dans le titre.

export type L = { fr: string; en: string };

export type Slide = {
  title: L;
  highlight?: L;
  text: L;
  cta: L; // le texte du petit lien en bas
  href: string; // où mène un clic sur le panneau (sans la langue)
  icon?: string; // un grand symbole à droite
  logo?: boolean; // true = affiche le logo MLGxGame à droite
  art?: "manette" | "pc" | "telephone" | "navigateur" | "pc-telephone" | "nav"; // dessin discret en arrière-plan
};

// ---- Les panneaux réutilisables ----

const welcome: Slide = {
  title: { fr: "Bienvenue sur MLGxGame", en: "Welcome to MLGxGame" },
  highlight: { fr: "MLGxGame", en: "MLGxGame" },
  text: { fr: "Ton univers entièrement personnalisable", en: "Your fully customizable universe" },
  cta: { fr: "En savoir plus", en: "Learn more" },
  href: "/a-propos",
  art: "manette",
  logo: true,
};

const playNow: Slide = {
  title: { fr: "Joue directement", en: "Play instantly" },
  highlight: { fr: "directement", en: "instantly" },
  text: {
    fr: "Zéro téléchargement : un clic et tu joues dans ton navigateur.",
    en: "Zero downloads: one click and you're playing in your browser.",
  },
  cta: { fr: "Voir les jeux en ligne", en: "See browser games" },
  href: "/online",
  art: "nav",
  icon: "▶",
};

const downloadNext: Slide = {
  title: { fr: "Télécharge ton prochain jeu", en: "Download your next game" },
  highlight: { fr: "prochain jeu", en: "next game" },
  text: {
    fr: "Sur PC et mobile, gratuit ou payant : on t'envoie vers la boutique officielle.",
    en: "On PC and mobile, free or paid: we send you to the official store.",
  },
  cta: { fr: "Voir les jeux à télécharger", en: "See games to download" },
  href: "/downloads",
  art: "pc-telephone",
  icon: "↓",
};

const buildSite: Slide = {
  title: { fr: "Crée ton propre site", en: "Build your own website" },
  highlight: { fr: "ton propre site", en: "your own website" },
  text: {
    fr: "Des templates prêts à l'emploi pour lancer ton projet.",
    en: "Ready-to-use templates to launch your project.",
  },
  cta: { fr: "Voir les templates", en: "See templates" },
  href: "/templates",
  art: "pc",
  icon: "✦",
};

const gamerComfort: Slide = {
  title: { fr: "Le confort du gamer", en: "Gamer comfort" },
  highlight: { fr: "confort", en: "comfort" },
  text: {
    fr: "Une sélection de matériel pour mieux jouer.",
    en: "A selection of gear to play better.",
  },
  cta: { fr: "Voir la boutique", en: "See the shop" },
  href: "/boutique",
  art: "manette",
  icon: "★",
};

const pcGames: Slide = {
  title: { fr: "Envie d'un vrai jeu PC ?", en: "Want a real PC game?" },
  highlight: { fr: "PC", en: "PC" },
  text: {
    fr: "Découvre notre sélection à télécharger sur ordinateur.",
    en: "Discover our selection to download on computer.",
  },
  cta: { fr: "Voir les jeux PC", en: "See PC games" },
  href: "/pc",
  art: "pc",
  icon: "↓",
};

const bigScreen: Slide = {
  title: { fr: "Joue sur grand écran", en: "Play on a big screen" },
  highlight: { fr: "grand écran", en: "big screen" },
  text: {
    fr: "Découvre nos jeux à télécharger sur PC.",
    en: "Discover our games to download on PC.",
  },
  cta: { fr: "Voir les jeux PC", en: "See PC games" },
  href: "/pc",
  art: "pc",
  icon: "↓",
};

const mobileGames: Slide = {
  title: { fr: "Joue aussi sur téléphone", en: "Play on your phone too" },
  highlight: { fr: "téléphone", en: "phone" },
  text: {
    fr: "Des jeux pour Android et iPhone, gratuits ou payants.",
    en: "Games for Android and iPhone, free or paid.",
  },
  cta: { fr: "Voir les jeux mobile", en: "See mobile games" },
  href: "/mobile",
  art: "telephone",
  icon: "↓",
};

const noInstall: Slide = {
  title: { fr: "Pas envie d'installer ?", en: "Don't feel like installing?" },
  highlight: { fr: "installer", en: "installing" },
  text: {
    fr: "Joue directement dans ton navigateur, en un clic.",
    en: "Play right in your browser, in one click.",
  },
  cta: { fr: "Voir les jeux en ligne", en: "See browser games" },
  href: "/online",
  art: "nav",
  icon: "▶",
};

const oneClick: Slide = {
  title: { fr: "Joue directement", en: "Play instantly" },
  highlight: { fr: "directement", en: "instantly" },
  text: {
    fr: "Zéro téléchargement : un clic et tu joues.",
    en: "Zero downloads: one click and you play.",
  },
  cta: { fr: "Voir les jeux en ligne", en: "See browser games" },
  href: "/online",
  art: "nav",
  icon: "▶",
};

const breakTime: Slide = {
  title: { fr: "Une pause jeu ?", en: "Taking a break?" },
  highlight: { fr: "pause", en: "break" },
  text: {
    fr: "Zéro téléchargement : un clic et tu joues.",
    en: "Zero downloads: one click and you play.",
  },
  cta: { fr: "Voir les jeux en ligne", en: "See browser games" },
  href: "/online",
  art: "nav",
  icon: "▶",
};

const downloadShort: Slide = {
  title: { fr: "Télécharge ton prochain jeu", en: "Download your next game" },
  highlight: { fr: "prochain jeu", en: "next game" },
  text: {
    fr: "Sur PC et mobile, gratuit ou payant.",
    en: "On PC and mobile, free or paid.",
  },
  cta: { fr: "Voir les jeux à télécharger", en: "See games to download" },
  href: "/downloads",
  art: "pc-telephone",
  icon: "↓",
};

// ---- Les panneaux de chaque page ----

// Accueil : tout le site en 5 panneaux
export const homeSlides: Slide[] = [
  welcome,
  playNow,
  downloadNext,
  buildSite,
  {
    ...gamerComfort,
    title: { fr: "Le confort du gamer", en: "Gamer comfort" },
    text: {
      fr: "Une sélection d'outils et de matériel pour mieux jouer.",
      en: "A selection of tools and gear to play better.",
    },
  },
];

// Autres pages : on propose les AUTRES pages du site
export const banners = {
  online: [pcGames, mobileGames, buildSite],
  pc: [noInstall, mobileGames, gamerComfort],
  mobile: [bigScreen, noInstall, gamerComfort],
  downloads: [oneClick, gamerComfort, buildSite],
  templates: [gamerComfort, breakTime, downloadShort],
  boutique: [oneClick, downloadShort, buildSite],
} satisfies Record<string, Slide[]>;

export type BannerKey = keyof typeof banners;
