import { Suspense } from "react";

export const metadata = {
  title: "Test Supabase",
  robots: { index: false }, // pas pour Google
};

async function Result() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  const lines: string[] = [];
  lines.push(`URL présente : ${url ? "oui" : "NON"}`);
  lines.push(`Clé présente : ${key ? "oui" : "NON"}`);

  if (url && key) {
    try {
      const res = await fetch(
        `${url}/rest/v1/games?select=name&order=sort_order.asc&limit=3`,
        { headers: { apikey: key }, cache: "no-store" },
      );
      lines.push(`Réponse de Supabase : ${res.status}`);
      lines.push((await res.text()).slice(0, 300));
    } catch (e) {
      lines.push(
        "Erreur de connexion : " + (e instanceof Error ? e.message : "inconnue"),
      );
    }
  }

  return (
    <pre className="whitespace-pre-wrap rounded-xl border border-border bg-card p-4 text-sm">
      {lines.join("\n")}
    </pre>
  );
}

export default function TestSupabasePage() {
  return (
    <main className="mx-auto w-full max-w-2xl px-4 py-6">
      <h1 className="mb-4 text-2xl font-bold">Test Supabase</h1>
      <Suspense fallback={<p>Test en cours...</p>}>
        <Result />
      </Suspense>
    </main>
  );
}