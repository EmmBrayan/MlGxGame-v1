import type { Metadata } from "next";
import { notFound } from "next/navigation";
import TextPage from "@/components/TextPage";

import { getMessages, isLocale } from "@/lib/i18n";
import { contactEmail } from "@/lib/site";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return {
    title: locale === "fr" ? "Conditions d'utilisation - MLGxGame" : "Terms of use - MLGxGame",
    description:
      locale === "fr"
        ? "Les règles d'utilisation du site MLGxGame."
        : "The rules for using the MLGxGame site.",
    alternates: {
      canonical: `/${locale}/conditions`,
      languages: { fr: "/fr/conditions", en: "/en/conditions" },
    },
  };
}

export default async function Page({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getMessages(locale);

  if (locale === "en") {
    return (
      <TextPage title="Terms of use" updated="December 23, 2026" updatedLabel={t.common.updated}>
        <p>
          By using MLGxGame, you accept the rules below. If you do not agree,
          you can simply not use the site.
        </p>

        <h2>What MLGxGame is</h2>
        <p>
          MLGxGame presents a selection of games, website templates and gaming
          gear. We neither create nor host the games: we send you to the
          publishers&apos; official sites.
        </p>

        <h2>Using the site</h2>
        <ul>
          <li>The site is meant for personal and lawful use.</li>
          <li>
            You must not try to disrupt the site, hack it or copy its content in
            bulk.
          </li>
          <li>
            Children must use the site with the permission of a parent or
            guardian.
          </li>
        </ul>

        <h2>Links and outside sites</h2>
        <p>
          When you leave MLGxGame to play, download or buy, you arrive on a site
          we do not control. Its content, prices and rules are the
          responsibility of its owner. Always check the information on the
          official site before downloading or buying.
        </p>

        <h2>Brands and intellectual property</h2>
        <p>
          Game names, brands and logos mentioned belong to their respective
          owners. MLGxGame is not affiliated with any game publisher and does
          not claim to be. The original design and texts of the site belong to
          MLGxGame.
        </p>

        <h2>Affiliate links</h2>
        <p>
          Some links may earn us a commission if you buy, at no extra cost to
          you. When this is the case, we say so.
        </p>

        <h2>No warranty</h2>
        <p>
          We do our best to keep the information accurate (game types,
          platforms, prices), but it may change or contain errors. The site is
          provided as is, without warranty. To the extent permitted by law,
          MLGxGame cannot be held responsible for damages related to the use of
          the site or of the sites it links to.
        </p>

        <h2>Changes</h2>
        <p>
          We may change these terms. The update date at the top of the page
          shows the latest version.
        </p>

        <h2>Governing law</h2>
        <p>
          These terms are governed by the laws of the United States and of the
          state where the site&apos;s publisher resides.
        </p>

        <h2>Contact us</h2>
        <p>Email address: {contactEmail}</p>
      </TextPage>
    );
  }

  return (
    <TextPage title="Conditions d'utilisation" updated="23 décembre 2026" updatedLabel={t.common.updated}>
        <p>
          En utilisant MLGxGame, tu acceptes les règles ci-dessous. Si tu
          n&apos;es pas d&apos;accord, tu peux simplement ne pas utiliser le
          site.
        </p>

        <h2>Ce qu&apos;est MLGxGame</h2>
        <p>
          MLGxGame présente une sélection de jeux, de templates de sites web et
          de matériel gaming. Nous ne créons ni n&apos;hébergeons les jeux :
          nous t&apos;envoyons vers les sites officiels des éditeurs.
        </p>

        <h2>Utilisation du site</h2>
        <ul>
          <li>Le site est destiné à un usage personnel et légal.</li>
          <li>
            Tu ne dois pas essayer de perturber le site, de le pirater ou
            d&apos;en copier massivement le contenu.
          </li>
          <li>
            Les enfants doivent utiliser le site avec l&apos;accord d&apos;un
            parent ou d&apos;un responsable.
          </li>
        </ul>

        <h2>Liens et sites extérieurs</h2>
        <p>
          Quand tu quittes MLGxGame pour jouer, télécharger ou acheter, tu
          arrives sur un site que nous ne contrôlons pas. Son contenu, ses prix
          et ses règles sont de la responsabilité de son propriétaire. Vérifie
          toujours les informations sur le site officiel avant de télécharger
          ou d&apos;acheter.
        </p>

        <h2>Marques et propriété intellectuelle</h2>
        <p>
          Les noms de jeux, les marques et les logos cités appartiennent à leurs
          propriétaires respectifs. MLGxGame n&apos;est affilié à aucun éditeur
          de jeux et ne prétend pas l&apos;être. Le design et les textes
          originaux du site appartiennent à MLGxGame.
        </p>

        <h2>Liens d&apos;affiliation</h2>
        <p>
          Certains liens pourront nous rapporter une commission si tu achètes,
          sans coût supplémentaire pour toi. Quand c&apos;est le cas, nous
          l&apos;indiquons.
        </p>

        <h2>Aucune garantie</h2>
        <p>
          Nous faisons de notre mieux pour que les informations soient justes
          (types de jeux, plateformes, prix), mais elles peuvent changer ou
          contenir des erreurs. Le site est fourni tel quel, sans garantie.
          Dans la limite permise par la loi, MLGxGame ne peut pas être tenu
          responsable des dommages liés à l&apos;utilisation du site ou des
          sites vers lesquels il renvoie.
        </p>

        <h2>Modifications</h2>
        <p>
          Nous pouvons modifier ces conditions. La date de mise à jour en haut
          de la page indique la dernière version.
        </p>

        <h2>Droit applicable</h2>
        <p>
          Ces conditions sont régies par les lois des États-Unis et de
          l&apos;État où réside l&apos;éditeur du site.
        </p>

        <h2>Nous contacter</h2>
        <p>Adresse e-mail : {contactEmail}</p>
    </TextPage>
  );
}
