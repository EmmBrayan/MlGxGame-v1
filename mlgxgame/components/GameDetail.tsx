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
      className={`flex aspect-square flex-col overflow-hidden rounded-xl border bg-card text-left transition ${
        selected
          ? "border-accent ring-2 ring-accent/60"
          : "border-border hover:border-accent"
      }`}
    >
      {/* L'image (pour l'instant : la première lettre du jeu) */}
      <span className="flex min-h-0 flex-1 items-center justify-center bg-accent/10 text-3xl font-bold text-accent/70 sm:text-5xl">
        {game.name.charAt(0)}
      </span>
      {/* Le nom, rien d'autre */}
      <span className="truncate px-1.5 py-1.5 text-[11px] font-medium sm:px-2.5 sm:py-2 sm:text-sm">
        {game.name}
      </span>
    </button>
  );
}