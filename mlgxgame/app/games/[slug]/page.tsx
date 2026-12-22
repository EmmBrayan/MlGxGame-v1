import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getGames } from "@/lib/games";
import GamePageContent from "@/components/GamePageContent";

type Props = { params: Promise<{ slug: string }> };

// Dit à Next.js quelles pages créer à l'avance : une par jeu
export async function generateStaticParams() {
    const games = await getGames();
    // Next.js veut au moins une page : si Supabase ne répond pas, on en met une
    // "vide" (elle affichera simplement une page 404)
    if (games.length === 0) return [{ slug: "introuvable" }];
    return games.map((g) => ({ slug: g.slug }));
}

// Titre et description propres à chaque jeu (important pour Google)
export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { slug } = await params;
    const games = await getGames();
    const game = games.find((g) => g.slug === slug);
    if (!game) return {};
    return {
        title: `${game.name} : ${game.type === "navigateur" ? "jouer en ligne" : "télécharger"} - MLGxGame`,
        description: game.description,
    };
}

export default async function GamePage({ params }: Props) {
    const { slug } = await params; // le morceau de l'adresse : "agar-io"
    const games = await getGames();
    const game = games.find((g) => g.slug === slug);
    if (!game) notFound(); // jeu inconnu : page 404

    return <GamePageContent game={game} locale="fr" />;
}
