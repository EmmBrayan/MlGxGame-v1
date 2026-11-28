import { Suspense } from "react";
import SearchResults from "@/components/SearchResults";

export const metadata = {
  title: "Recherche",
  robots: { index: false }, // pas besoin que Google indexe les recherches
};

export default function RecherchePage() {
  return (
    <main className="mx-auto w-full max-w-[1600px] px-4 py-6">
      {/* Suspense est obligatoire quand on lit l'adresse (useSearchParams) */}
      <Suspense fallback={<p className="text-foreground/60">Recherche...</p>}>
        <SearchResults />
      </Suspense>
    </main>
  );
}