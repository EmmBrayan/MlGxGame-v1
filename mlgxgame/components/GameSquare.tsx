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
      className="tile aspect-square text-left"
    >
      {/* Le nom en bas, puis le genre */}
      <span className="absolute inset-x-0 bottom-0 px-2 pb-2 sm:px-3 sm:pb-3">
        <span className="line-clamp-2 block text-xs font-semibold leading-tight sm:text-sm">
          {game.name}
        </span>
        <span className="mt-1.5 hidden sm:block">
          <span className="pill">{game.genre}</span>
        </span>
      </span>
    </button>
  );
}