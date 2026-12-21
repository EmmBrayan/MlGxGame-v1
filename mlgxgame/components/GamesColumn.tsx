import ALaUneGames from "@/components/ALaUneGames";
import GamesScroller from "@/components/GamesScroller";
import type { Game } from "@/data/games";

export default function GamesColumn({
  title,
  list,
}: {
  title: string;
  list: Game[];
}) {
  // Le jeu marqué "featured: true", sinon le premier de la liste
  const featured = list.find((g) => g.featured) ?? list[0];

  return (
    <div className="flex min-w-0 flex-col gap-3">
      {featured && <ALaUneGames game={featured} />}

      <div className="panel bar overflow-hidden p-2">
        <h3 className="px-2 pb-2 pt-2 text-base font-semibold sm:text-lg">{title}</h3>
        <div className="h-48 sm:h-56 lg:h-72">
          <GamesScroller games={list} />
        </div>
      </div>
    </div>
  );
}
