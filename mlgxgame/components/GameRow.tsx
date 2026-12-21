"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

const MIN_CARD = 104; // largeur minimale d'une carte sur téléphone / tablette (en px)
const MIN_CARD_PC = 220; // largeur minimale d'une carte sur grand écran (dès 1024 px)
const GAP = 8; // espace entre les cartes (en px)

type Props = {
  items: ReactNode[]; // les cartes de jeux
  more: ReactNode; // le rectangle "+", toujours en dernier
};

export default function GameRow({ items, more }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const [fit, setFit] = useState(2); // nombre de cartes de jeux qui tiennent

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Se déclenche au départ, puis à chaque changement de largeur
    const observer = new ResizeObserver(() => {
      const min = window.innerWidth >= 1024 ? MIN_CARD_PC : MIN_CARD;
      const columns = Math.floor((el.clientWidth + GAP) / (min + GAP));
      setFit(Math.max(1, columns - 1)); // on garde une colonne pour le "+"
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const visible = Math.min(fit, items.length);

  return (
    <div
      ref={ref}
      className="grid gap-2 lg:gap-3"
      // Toujours le même nombre de colonnes : les cartes gardent la même taille,
      // même s'il y a moins de jeux que de place.
      style={{ gridTemplateColumns: `repeat(${fit + 1}, minmax(0, 1fr))` }}
    >
      {items.slice(0, visible)}
      {more}
    </div>
  );
}
