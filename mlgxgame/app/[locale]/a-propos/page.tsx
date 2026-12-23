import type { Metadata } from "next";
import { notFound } from "next/navigation";
import TextPage from "@/components/TextPage";
import { getMessages, isLocale } from "@/lib/i18n";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const a = getMessages(locale).about;
  return {
    title: a.metaTitle,
    description: a.metaDescription,
    alternates: {
      canonical: `/${locale}/a-propos`,
      languages: { fr: "/fr/a-propos", en: "/en/a-propos" },
    },
  };
}

export default async function Page({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const a = getMessages(locale).about;

  if (locale === "en") {
    return (
      <TextPage title={a.title}>
        <p>
          MLGxGame is a games website made for healthy fun. Every game is picked
          by hand: the goal is simply to have fun.
        </p>

        <h2>What you&apos;ll find here</h2>
        <ul>
          <li>Browser games you can play right in your browser</li>
          <li>Games to download on PC, Android and iPhone</li>
          <li>Website templates and a selection of gaming gear</li>
        </ul>

        <h2>Brands, links and commissions</h2>
        <p>
          Game names and brands mentioned belong to their respective owners.
          MLGxGame is an independent website: it is not run by the publishers of
          the games shown, and we alone choose what we feature.
        </p>
        <p>
          Some links, to games, gaming gear or other products, may be affiliate
          links: if you buy after clicking, we may earn a small commission, at no
          extra cost to you. It helps us keep the site running. The links
          concerned will be marked.
        </p>

        <h2>Contact us</h2>
        <p>Email address: emmbrayan145@gmail.com</p>
      </TextPage>
    );
  }

  return (
    <TextPage title={a.title}>
      <p>
        MLGxGame est un site de jeux pensé pour divertir sainement. Chaque jeu
        est choisi à la main : le but est juste de s&apos;amuser.
      </p>

      <h2>Ce que tu trouves ici</h2>
      <ul>
        <li>Des jeux en ligne, jouables directement dans ton navigateur</li>
        <li>Des jeux à télécharger sur PC, Android et iPhone</li>
        <li>Des templates de sites web et une sélection de matériel gaming</li>
      </ul>

      <h2>Marques, liens et commissions</h2>
      <p>
        Les noms de jeux et les marques cités appartiennent à leurs
        propriétaires respectifs. MLGxGame est un site indépendant : il n&apos;est
        pas géré par les éditeurs des jeux présentés, et ce sont nous qui
        choisissons ce que nous mettons en avant.
      </p>
      <p>
        Certains liens, vers des jeux, du matériel gaming ou d&apos;autres
        produits, peuvent être des liens d&apos;affiliation : si tu achètes
        après avoir cliqué, nous pouvons toucher une petite commission, sans
        aucun coût supplémentaire pour toi. Cela nous aide à faire vivre le
        site. Les liens concernés seront signalés.
      </p>

      <h2>Nous contacter</h2>
      <p>Adresse e-mail : emmbrayan145@gmail.com</p>
    </TextPage>
  );
}
