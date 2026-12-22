import { cacheLife } from "next/cache";
import type { Game } from "@/data/games";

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
  url: string | null;
  affiliate_url: string | null;
  long_description: string | null;
  image_url: string | null;
  description_en: string | null;
  long_description_en: string | null;
};

// Lit les jeux dans Supabase. Si ça échoue, on renvoie une liste vide.
export async function getGames(): Promise<Game[]> {
  "use cache";
  cacheLife("minutes"); // Next.js garde la réponse quelques minutes

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return [];

  try {
    const res = await fetch(
      `${url}/rest/v1/games?select=*&order=sort_order.asc`,
      { headers: { apikey: key } },
    );
    if (!res.ok) return [];

    const rows = (await res.json()) as Row[];
    if (!Array.isArray(rows)) return [];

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
      url: r.url ?? undefined,
      long_description: r.long_description ?? undefined,
      affiliate_url: r.affiliate_url ?? undefined,
      image_url: r.image_url ?? undefined,
      description_en: r.description_en ?? undefined,
      long_description_en: r.long_description_en ?? undefined,
    }));
  } catch {
    return [];
  }
}