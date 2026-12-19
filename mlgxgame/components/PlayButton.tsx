import type { Game } from "@/data/games";

type Props = { game: Game; className: string };

export default function PlayButton({ game, className }: Props) {
  const label = game.type === "navigateur" ? "Jouer" : "Télécharger";
  const href = game.affiliate_url ?? game.url;

  // Pas de lien : bouton grisé
  if (!href) {
    return (
      <button type="button" disabled title="Bientôt disponible" className={`${className} opacity-60`}>
        {label}
      </button>
    );
  }

  return (
    <a
      href={href}
      target="_blank"
      rel={game.affiliate_url ? "noopener noreferrer sponsored" : "noopener noreferrer"}
      className={className}
    >
      {label}
    </a>
  );
}