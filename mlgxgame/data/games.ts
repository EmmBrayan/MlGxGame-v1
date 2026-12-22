export type Game = {
    slug: string;
    name: string;
    genre: string;
    type: "navigateur" | "telechargement";
    description: string;
    platforms?: ("pc" | "android" | "ios")[]; // seulement pour les jeux à télécharger
    price?: "gratuit" | "payant"; // seulement pour les games à télécharger
    featured?: boolean; // "true" = jeu à la une de sa plateforme
    url?: string; // lien officiel du jeu
    description_en?: string; // description courte en anglais
    long_description_en?: string; // description longue en anglais
    image_url?: string; // image du jeu (facultatif : sans image, on affiche la lettre)
    affiliate_url?: string; // lien d'affiliation (prioritaire s'il existe)
      long_description?: string; // texte long pour la page du jeu (utile pour Google)
};