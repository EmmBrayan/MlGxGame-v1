import PlatformGames from "@/components/PlatformGames";
import type { Game } from "@/data/games";

type Props = {
  title: string;
  intro: string; // un court texte unique par page (important pour Google)
  list: Game[];
};

export default function PlatformPage({ title, intro, list }: Props) {
  return (
    <main className="mx-auto w-full max-w-[1600px] px-4 py-6">
      <h1 className="text-3xl font-bold text-foreground">{title}</h1>
      <p className="mt-2 max-w-2xl text-foreground/70">{intro}</p>

      <PlatformGames list={list} />
    </main>
  );
}