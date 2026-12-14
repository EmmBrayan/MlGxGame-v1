import type { MetadataRoute } from "next";
import { getGames } from "@/lib/games";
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

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const games = await getGames();

  return [
    ...pages.map((p) => ({ url: `${siteUrl}${p}` })),
    // Une page par jeu, lue depuis Supabase : un nouveau jeu est ajouté tout seul
    ...games.map((g) => ({ url: `${siteUrl}/games/${g.slug}` })),
  ];
}