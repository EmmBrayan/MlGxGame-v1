// Tous les textes du site en FRANÇAIS.
// Pour changer un texte : modifie-le ici ET dans en.ts (même nom de clé).
const fr = {
  nav: {
    home: "Accueil",
    games: "Jeux",
    online: "Jeux en ligne",
    pc: "Jeux PC",
    mobile: "Jeux mobile",
    downloads: "Jeux à télécharger",
    templates: "Templates",
    shop: "Boutique",
    login: "Connexion",
    signup: "Inscription",
    discussion: "Discussion",
    more: "Plus",
    assistant: "Assistant IA",
    openMenu: "Ouvrir le menu",
    closeMenu: "Fermer le menu",
    main: "Navigation principale",
    navigation: "Navigation",
    gamesMenu: "Games",
    onlineShort: "En ligne",
    pcShort: "PC",
    mobileShort: "Mobile",
    allDownloads: "Tous à télécharger",
    createAccount: "Créer un compte",
    language: "Langue",
  },
  footer: {
    tagline: "Des jeux choisis pour divertir sainement.",
    linksLabel: "Liens du site",
    about: "À propos",
    privacy: "Confidentialité",
    terms: "Conditions d'utilisation",
    contact: "Contact",
    legal:
      "MLGxGame. Non affilié aux éditeurs de jeux : les noms et marques cités appartiennent à leurs propriétaires. Certains liens pourront être des liens d'affiliation.",
  },
  cookies: {
    text: "On aimerait mesurer les visites (anonymement) avec Google Analytics pour améliorer le site. Tu peux refuser, le site marche pareil.",
    more: "En savoir plus",
    refuse: "Refuser",
    accept: "Accepter",
    reset: "Modifier mon choix sur les cookies",
  },
  assistant: {
    title: "Assistant IA",
    text: "Ton assistant MLGxGame t'aidera bientôt à trouver le jeu parfait, selon tes goûts. Il arrive dans une prochaine version.",
    close: "Fermer",
  },
  banner: {
    panel: "Panneau",
    prev: "Panneau précédent",
    next: "Panneau suivant",
  },
  common: {
    play: "Jouer",
    download: "Télécharger",
    viewPage: "Voir la page",
    soon: "Bientôt disponible",
    free: "Gratuit",
    paid: "Payant",
    inBrowser: "En ligne",
    toDownload: "À télécharger",
    tryIt: "À essayer",
    featured: "À la une",
    resume: "Reprendre",
    moreGames: "Plus de jeux",
    forYou: "Pour toi",
    topGames: "Top des jeux",
    allGenres: "Tous les genres",
    allPrices: "Tous les prix",
    noResult: "Aucun jeu ne correspond à ces filtres.",
    view: "Voir",
    backHome: "Retour à l'accueil",
    seeGames: "Voir les jeux",
    updated: "Dernière mise à jour :",
  },
  meta: {
    title: "MLGxGame - jeux, templates et équipement gaming",
    description:
      "Découvre des jeux en ligne, des templates web et une sélection d'équipement pour gamers.",
  },
  home: {
    explore: "Explorer",
    chipOnline: "games en ligne",
    chipPc: "games PC",
    chipMobile: "games mobile",
    chipTemplates: "Templates",
    chipShop: "Boutique",
    playNowTitle: "Joue maintenant",
    playNowText: "Zéro téléchargement : un clic et tu joues.",
    downloadTitle: "Télécharge et joue",
    downloadText:
      "Sur PC ou Android Ios , gratuit ou payant : on t'envoie vers la boutique officielle.",
    pcGames: "games PC",
    androidGames: "games Android",
  },
  soon: {
    templates: {
      title: "Templates web",
      metaTitle: "Templates - MLGxGame",
      text: "Des modèles de sites prêts à l'emploi, pour lancer ton projet sans coder. Cette page arrive bientôt.",
    },
    shop: {
      title: "Boutique",
      metaTitle: "Boutique - MLGxGame",
      text: "Du matériel gaming facile à trouver, tout ce dont tu as besoin. Cette page arrive bientôt.",
    },
    login: {
      title: "Connexion",
      metaTitle: "Connexion - MLGxGame",
      text: "Les comptes arrivent bientôt. Tu pourras retrouver tes jeux préférés partout.",
    },
    signup: {
      title: "Inscription",
      metaTitle: "Inscription - MLGxGame",
      text: "Les comptes arrivent bientôt. Reviens vite pour créer le tien.",
    },
    discussion: {
      title: "Discussion",
      metaTitle: "Discussion - MLGxGame",
      text: "Un espace pour discuter entre joueurs. Cette page arrive bientôt.",
    },
  },
  about: {
    metaTitle: "À propos - MLGxGame",
    metaDescription:
      "MLGxGame sélectionne des jeux pour se divertir sainement, des templates web et du matériel gaming.",
    title: "À propos de MLGxGame",
  },
  genres: {} as Record<string, string>, // le français est le texte d'origine
  pages: {
    online: {
      title: "Jeux en ligne",
      metaTitle: "Jeux en ligne gratuits - MLGxGame",
      metaDescription:
        "Tous les jeux jouables directement dans ton navigateur, sans téléchargement.",
      intro:
        "Zéro téléchargement : un clic et tu joues, directement dans ton navigateur. Des jeux simples et amusants, choisis pour se divertir sainement.",
    },
    pc: {
      title: "Jeux PC",
      metaTitle: "Jeux PC à télécharger - MLGxGame",
      metaDescription:
        "Une sélection de jeux à télécharger sur PC, gratuits ou payants, choisis pour s'amuser sainement.",
      intro:
        "Des jeux à télécharger sur ordinateur, gratuits ou payants. Chaque jeu est choisi pour le plaisir de jouer, et on t'envoie vers la boutique officielle pour l'installer.",
    },
    mobile: {
      title: "Jeux mobile",
      metaTitle: "Jeux mobile Android et iPhone - MLGxGame",
      metaDescription:
        "Une sélection de jeux pour téléphone, sur Android et iPhone, gratuits ou payants, choisis pour s'amuser sainement.",
      intro:
        "Des jeux à télécharger sur ton téléphone, sur Android et iPhone, gratuits ou payants. Chaque jeu est choisi pour le plaisir de jouer, et on t'envoie vers la boutique officielle pour l'installer.",
    },
    downloads: {
      title: "Jeux à télécharger",
      metaTitle: "Jeux à télécharger - PC, Android et iPhone - MLGxGame",
      metaDescription:
        "Tous les jeux à télécharger sur PC, Android et iPhone, gratuits ou payants, choisis pour s'amuser sainement.",
      intro:
        "Tous nos jeux à installer, sur ordinateur comme sur téléphone, gratuits ou payants. Choisis ta plateforme sur les pages Jeux PC et Jeux mobile, ou parcours tout ici : on t'envoie toujours vers la boutique officielle.",
    },
  },
  gamePage: {
    back: "← Retour",
    inBrowser: "Dans le navigateur",
    toDownload: "À télécharger",
    presentation: "Présentation",
    titlePlay: "jouer en ligne",
    titleDownload: "télécharger",
  },
  searchPage: {
    title: "Recherche",
    hint: "Tape le nom d'un jeu ou un genre dans la barre du haut.",
    resultsFor: "Résultats pour",
    qOpen: "« ",
    qClose: " »",
    foundOne: "jeu trouvé",
    foundMany: "jeux trouvés",
    none: "Aucun jeu trouvé. Essaie un autre mot, par exemple « puzzle » ou « fps ».",
    loading: "Recherche...",
  },
  search: {
    placeholder: "Rechercher un jeu...",
    none: "Aucun jeu trouvé",
    seeAll: "Voir tous les résultats",
  },
};

export default fr;
export type Messages = typeof fr;
