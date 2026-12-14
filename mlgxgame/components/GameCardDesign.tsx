import GameTile from "@/components/GameTile";
import type { Game } from "@/data/games";

type Props = {
  game: Game;
  badge?: string; // petite étiquette en haut à gauche
  className?: string; // la taille de la carte (par défaut : un carré)
  onClick?: () => void;
};

// La carte de l'accueil utilise le même style que les pages de jeux (GameTile)
export default function GameCardDesign({ game, badge, className, onClick }: Props) {
  return (
    <GameTile game={game} badge={badge} className={className} onClick={onClick} />
  );
}