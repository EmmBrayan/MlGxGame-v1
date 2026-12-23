import type { MetadataRoute } from "next";
import { getGames } from "@/lib/games";
import { locales } from "@/lib/i18n";
import { siteUrl } from "@/lib/site";

// Les pages "fixes" que Google doit connaître
const pages = [
  "",
  "/online",
  "/pc",
  "/mobile",
  "/downloads",
  "/a-propos",
  "/confidentialite",
  "/conditions",
];

// Pour une page, une entrée par langue, avec les liens vers les autres langues
function entries(path: string): MetadataRoute.Sitemap {
  const languages = Object.fromEntries(locales.map((l) => [l, `${siteUrl}/${l}${path}`]));
  return locales.map((l) => ({
    url: `${siteUrl}/${l}${path}`,
    alternates: { languages },
  }));
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const games = await getGames();

  return [
    ...pages.flatMap((p) => entries(p)),
    // Une page par jeu et par langue, lue depuis Supabase : un nouveau jeu est ajouté tout seul
    ...games.flatMap((g) => entries(`/games/${g.slug}`)),
  ];
}
