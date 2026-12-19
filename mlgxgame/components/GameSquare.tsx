import type { Game } from "@/data/games";

type Props = {
  game: Game;
  selected: boolean; // ce carré est-il celui qui est ouvert ?
  onSelect: () => void;
};

export default function GameSquare({ game, selected, onSelect }: Props) {
  return (
    <button
      type="button"
      onClick={onSelect}
      aria-pressed={selected}
      className={`group relative aspect-square overflow-hidden rounded-xl border border-l-[3px] border-l-accent text-left transition duration-200 ${
        selected
          ? "border-accent bg-accent/10"
          : "border-border bg-card hover:-translate-y-0.5 hover:border-accent/60 hover:border-l-accent"
      }`}
    >
      {/* Le nom en bas, puis le genre en petite pastille */}
      <span className="absolute inset-x-0 bottom-0 px-2 pb-1.5 sm:px-3 sm:pb-2.5">
        <span className="block truncate text-[11px] font-semibold sm:text-sm">
          {game.name}
        </span>
        <span className="mt-1 block w-max max-w-full truncate rounded-full bg-accent/15 px-1.5 py-px text-[8px] text-violet-300 sm:text-[10px]">
          {game.genre}
        </span>
      </span>
    </button>
  );
}