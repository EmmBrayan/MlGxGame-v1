export type Game = {
    slug: string;
    name: string;
    genre: string;
    type: "navigateur" | "telechargement";
    description: string;
    platforms?: ("pc" | "android" | "ios")[]; // seulement pour les jeux à télécharger
    price?: "gratuit" | "payant"; // seulement pour les games à télécharger
    featured?: boolean; // "true" = jeu à la une de sa plateforme
};