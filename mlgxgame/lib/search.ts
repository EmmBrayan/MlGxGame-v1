import type { Game } from "@/data/games";

// Minuscules + sans accents, puis découpé en mots : "Télécharger PC" donne ["telecharger", "pc"]
const words = (s: string) =>
  s
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter(Boolean);

// Mots trop généraux : on les ignore ("jeux pc" cherche seulement "pc")
const IGNORED = new Set([
  "jeu", "jeux", "game", "games", "de", "du", "des", "les", "le", "la",
  "l", "un", "une", "en", "a", "pour", "sur", "et",
]);

// Les mots qui décrivent un jeu, en plus de son nom, son genre et sa description
function keywords(g: Game): string[] {
  const k = [
    ...words(g.name),
    ...words(g.genre),
    ...words(g.description),
    ...words(g.description_en ?? ""), // les mots anglais aussi
  ];

  if (g.type === "navigateur") {
    k.push("en", "ligne", "online", "navigateur", "gratuit", "free");
  } else {
    k.push("telecharger", "telechargement", "telechargeable", "download", "installer");
  }

  for (const p of g.platforms ?? []) {
    if (p === "pc") k.push("pc", "windows", "ordinateur");
    if (p === "android") k.push("android", "mobile", "telephone");
    if (p === "ios") k.push("ios", "iphone", "apple", "mobile");
  }

  if (g.price === "gratuit") k.push("gratuit", "free");
  if (g.price === "payant") k.push("payant");

  return k;
}

// Retourne les jeux qui correspondent à TOUS les mots tapés
export function searchGames(query: string, games: Game[]): Game[] {
  const wanted = words(query)
    .map((w) => (w.length > 3 && w.endsWith("s") ? w.slice(0, -1) : w)) // "jeux" / "downloads" : pluriel enlevé
    .filter((w) => !IGNORED.has(w));

  // Rien de précis (ex : juste "jeux") : on montre tous les jeux
  if (wanted.length === 0) return games;

  return games.filter((g) => {
    const k = keywords(g);
    return wanted.every((w) =>
      k.some((token) => token.startsWith(w) || (w.length >= 3 && token.includes(w))),
    );
  });
}