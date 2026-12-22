"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { L, Slide } from "@/lib/banners";
import { useI18n } from "@/lib/use-i18n";

const DELAY = 6000; // temps (ms) avant de passer au panneau suivant
const SWIPE = 50; // distance minimale (px) d'un glissement du doigt

type Props = {
  slides: Slide[];
  compact?: boolean; // true = version plus petite pour les pages de jeux
  firstIsH1?: boolean; // true = le titre du 1er panneau est le titre de la page
};

// Un panneau qui change tout seul, ou quand tu glisses le doigt, ou quand tu
// cliques sur les points ou les flèches. Celui qui part glisse en s'effaçant,
// le suivant arrive du côté opposé.
export default function HeroBanner({ slides, firstIsH1 = false }: Props) {
  const compact = false; // même taille sur toutes les pages
  const { locale, t, link } = useI18n();
  const tr = (l: L) => l[locale]; // le texte dans la langue de la page
  const n = slides.length;
  const [state, setState] = useState({ current: 0, previous: -1 });
  const [paused, setPaused] = useState(false);
  const startX = useRef<number | null>(null);
  const swiped = useRef(false);

  useEffect(() => {
    if (n < 2 || paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const id = setTimeout(() => {
      setState((s) => ({ current: (s.current + 1) % n, previous: s.current }));
    }, DELAY);
    return () => clearTimeout(id);
  }, [state.current, paused, n]);

  function goTo(index: number) {
    setState((s) => (s.current === index ? s : { current: index, previous: s.current }));
  }

  function step(direction: 1 | -1) {
    setState((s) => ({ current: (s.current + direction + n) % n, previous: s.current }));
  }

  // De quel côté attend un panneau qui n'est pas affiché ?
  function side(i: number): "left" | "right" {
    if (n === 2) return i === state.previous ? "left" : "right";
    const offset = (i - state.current + n) % n;
    return offset <= n / 2 ? "right" : "left";
  }

  return (
    <section
      className="panel relative touch-pan-y select-none overflow-hidden"
      // Souris seulement : le doigt ne doit pas bloquer le défilement
      onPointerEnter={(e) => e.pointerType === "mouse" && setPaused(true)}
      onPointerLeave={(e) => e.pointerType === "mouse" && setPaused(false)}
      // Glisser le doigt (ou la souris) à gauche ou à droite change de panneau
      onPointerDown={(e) => {
        startX.current = e.clientX;
        swiped.current = false;
      }}
      onPointerUp={(e) => {
        if (startX.current === null) return;
        const dx = e.clientX - startX.current;
        startX.current = null;
        if (Math.abs(dx) > SWIPE) {
          swiped.current = true;
          step(dx < 0 ? 1 : -1);
        }
      }}
      onPointerCancel={() => {
        startX.current = null;
      }}
    >
      <div className="pointer-events-none absolute inset-0 [background-image:radial-gradient(#ffffff22_1px,transparent_1px)] [background-size:18px_18px] [-webkit-mask-image:linear-gradient(to_left,black,transparent_70%)] [mask-image:linear-gradient(to_left,black,transparent_70%)]" />
      {/* Tous les panneaux sont empilés : la hauteur est celle du plus grand */}
      <div className="grid min-h-[11rem] sm:h-[16rem]">
        {slides.map((s, i) => {
          const active = i === state.current;
          const Title = i === 0 && firstIsH1 ? "h1" : "p";
          const title = tr(s.title);
          const highlight = s.highlight ? tr(s.highlight) : undefined;
          const parts = highlight ? title.split(highlight) : [title];

          return (
            <Link
              key={s.href + s.title.fr}
              href={link(s.href)}
              draggable={false}
              aria-hidden={!active}
              tabIndex={active ? 0 : -1}
              onClick={(e) => {
                // Si on vient de glisser, ce n'est pas un clic
                if (swiped.current) {
                  e.preventDefault();
                  swiped.current = false;
                }
              }}
              className={`group relative col-start-1 row-start-1 flex items-center transition duration-700 ease-out ${
                compact
                  ? "px-5 pb-9 pt-5 sm:px-8 sm:pt-7"
                  : "px-5 pb-10 pt-7 sm:px-8 sm:pt-10"
              } ${
                active
                  ? "translate-x-0 opacity-100"
                  : side(i) === "left"
                    ? "pointer-events-none -translate-x-10 opacity-0"
                    : "pointer-events-none translate-x-10 opacity-0"
              }`}
            >
              {/* Dessin discret en arrière-plan : manette, PC ou téléphone */}
              {s.art && (
                <Image
                  src={`/art/${s.art}.svg`}
                  alt=""
                  width={240}
                  height={170}
                  className="pointer-events-none absolute -right-2 top-1/2 h-[105%] w-auto -translate-y-1/2 opacity-[0.13] [-webkit-mask-image:linear-gradient(to_left,black_30%,transparent_80%)] [mask-image:linear-gradient(to_left,black_30%,transparent_80%)] sm:-right-4"
                />
              )}

              <div className="relative z-10 max-w-[70%] sm:max-w-md">
                <Title
                  className={`font-bold leading-tight tracking-tight ${
                    compact ? "text-lg sm:text-2xl" : "text-2xl sm:text-4xl"
                  }`}
                >
                  {parts[0]}
                  {highlight && <span className="text-accent">{highlight}</span>}
                  {parts[1]}
                </Title>
                <p className={`mt-1.5 text-foreground/70 ${compact ? "text-xs sm:text-sm" : "text-sm sm:text-base"}`}>
                  {tr(s.text)}
                </p>
                <span className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-accent">
                  {tr(s.cta)}
                  <span className="transition group-hover:translate-x-1">→</span>
                </span>
              </div>

              {s.logo && (
                <Image
                  src="/logo.svg"
                  alt=""
                  width={256}
                  height={256}
                  priority={i === 0}
                  className={`pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 sm:right-10 ${
                    compact ? "h-16 w-16 sm:h-24 sm:w-24" : "h-24 w-24 sm:h-36 sm:w-36"
                  }`}
                />
              )}
              {s.icon && (
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute right-5 top-1/2 -translate-y-1/2 font-black text-transparent opacity-70 [-webkit-text-stroke:2px_var(--accent)] sm:right-14 ${
                    compact ? "text-5xl sm:text-6xl" : "text-6xl sm:text-8xl"
                  }`}
                >
                  {s.icon}
                </span>
              )}
            </Link>
          );
        })}
      </div>

      {/* Les petits points pour choisir un panneau */}
      {n > 1 && (
        <div className="absolute bottom-3 left-5 z-20 flex gap-1.5 sm:left-8">
          {slides.map((s, i) => (
            <button
              key={s.title.fr}
              type="button"
              aria-label={`${t.banner.panel} ${i + 1}`}
              onClick={() => goTo(i)}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                i === state.current ? "w-6 bg-accent" : "w-1.5 bg-foreground/30 hover:bg-foreground/50"
              }`}
            />
          ))}
        </div>
      )}

      {/* Flèches : seulement sur grand écran */}
      {n > 1 && (
        <div className="absolute bottom-2.5 right-4 z-20 hidden gap-1.5 sm:flex">
          <button
            type="button"
            aria-label={t.banner.prev}
            onClick={() => step(-1)}
            className="flex h-7 w-7 items-center justify-center rounded-md border border-border text-foreground/60 transition hover:border-accent hover:text-accent"
          >
            ‹
          </button>
          <button
            type="button"
            aria-label={t.banner.next}
            onClick={() => step(1)}
            className="flex h-7 w-7 items-center justify-center rounded-md border border-border text-foreground/60 transition hover:border-accent hover:text-accent"
          >
            ›
          </button>
        </div>
      )}
    </section>
  );
}