"use client";

import { useSyncExternalStore } from "react";
import { getConsent, setConsent, subscribeConsent, type Consent } from "@/lib/consent";

function useConsent(): Consent | null {
  // null côté serveur : le bandeau n'apparaît qu'une fois la page chargée
  return useSyncExternalStore(subscribeConsent, getConsent, () => null);
}

export default function CookieBanner() {
  const consent = useConsent();
  if (consent !== "unset") return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-[60] p-3">
      <div className="mx-auto flex max-w-2xl flex-col gap-3 rounded-md border border-border bg-card p-4 text-sm text-foreground shadow-lg shadow-black/50 sm:flex-row sm:items-center">
        <p className="flex-1 text-foreground/80">
          On aimerait mesurer les visites (anonymement) avec Google Analytics pour
          améliorer le site. Tu peux refuser, le site marche pareil.{" "}
          <a href="/confidentialite" className="text-accent underline">
            En savoir plus
          </a>
        </p>
        <div className="flex gap-2">
          <button
            onClick={() => setConsent("denied")}
            className="rounded-md border border-border px-4 py-2 hover:bg-background"
          >
            Refuser
          </button>
          <button
            onClick={() => setConsent("granted")}
            className="rounded-md bg-accent px-4 py-2 font-medium text-white hover:opacity-90"
          >
            Accepter
          </button>
        </div>
      </div>
    </div>
  );
}

// Bouton à mettre dans la page Confidentialité pour changer d'avis
export function CookieReset() {
  return (
    <button
      onClick={() => setConsent("unset")}
      className="text-accent underline"
    >
      Modifier mon choix sur les cookies
    </button>
  );
}