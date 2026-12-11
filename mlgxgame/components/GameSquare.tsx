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
      className={`group relative aspect-square overflow-hidden rounded-2xl border bg-card text-left transition duration-200 ${
        selected
          ? "border-accent shadow-[0_0_20px_-6px] shadow-accent/70"
          : "border-border hover:border-accent/60"
      }`}
    >
      {/* Une lueur violette dans le coin, comme le logo de l'accueil */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-5 -top-5 h-16 w-16 rounded-full bg-accent/30 blur-2xl transition duration-300 group-hover:bg-accent/50 sm:h-24 sm:w-24"
      />

      {/* La lettre du jeu, dessinée en contour (en attendant les vraies images) */}
      <span
        aria-hidden="true"
        className="absolute inset-0 flex items-center justify-center pb-4 text-5xl font-black text-transparent opacity-60 transition duration-300 [-webkit-text-stroke:1.5px_var(--accent)] group-hover:scale-110 group-hover:opacity-100 sm:pb-6 sm:text-7xl"
      >
        {game.name.charAt(0)}
      </span>

      {/* Le nom en bas, avec un petit trait violet */}
      <span className="absolute inset-x-0 bottom-0 px-2 pb-1.5 sm:px-3 sm:pb-2.5">
        <span className="mb-1 block h-0.5 w-4 rounded-full bg-accent transition-all duration-300 group-hover:w-8 sm:mb-1.5" />
        <span className="block truncate text-[11px] font-semibold sm:text-sm">
          {game.name}
        </span>
        <span className="hidden truncate text-[10px] text-foreground/50 sm:block">
          {game.genre}
        </span>
      </span>
    </button>
  );
}