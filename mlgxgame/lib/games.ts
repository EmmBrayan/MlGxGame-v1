import { cacheLife } from "next/cache";
import { games as localGames, type Game } from "@/data/games";

// La forme d'une ligne dans Supabase
type Row = {
  slug: string;
  name: string;
  genre: string;
  type: "navigateur" | "telechargement";
  description: string;
  platforms: ("pc" | "android" | "ios")[] | null;
  price: "gratuit" | "payant" | null;
  featured: boolean;
};

// Lit les jeux dans Supabase. Si ça échoue, on garde l'ancienne liste locale.
export async function getGames(): Promise<Game[]> {
  "use cache";
  cacheLife("minutes"); // Next.js garde la réponse quelques minutes

  const url = process.env.https://pkhbuopeelgzxfbjdrlv.supabase.co/rest/v1/;
  const key = process.env.sb_publishable_e_jssPoLgOqQblREAu7XqQ_pXhDcr_Q;
  if (!url || !key) return localGames;

  try {
    const res = await fetch(
      `${url}/rest/v1/games?select=*&order=sort_order.asc`,
      { headers: { apikey: key } },
    );
    if (!res.ok) return localGames;

    const rows = (await res.json()) as Row[];
    if (!Array.isArray(rows) || rows.length === 0) return localGames;

    // On remet chaque ligne dans la forme "Game" que le site connaît
    return rows.map((r) => ({
      slug: r.slug,
      name: r.name,
      genre: r.genre,
      type: r.type,
      description: r.description,
      platforms: r.platforms ?? undefined,
      price: r.price ?? undefined,
      featured: r.featured || undefined,
    }));
  } catch {
    return localGames;
  }
}