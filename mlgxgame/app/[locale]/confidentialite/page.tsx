import type { Metadata } from "next";
import { notFound } from "next/navigation";
import TextPage from "@/components/TextPage";
import { CookieReset } from "@/components/CookieBanner";
import { getMessages, isLocale } from "@/lib/i18n";
import { contactEmail } from "@/lib/site";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return {
    title: locale === "fr" ? "Politique de confidentialité - MLGxGame" : "Privacy policy - MLGxGame",
    description:
      locale === "fr"
        ? "Quelles informations MLGxGame collecte, pourquoi, et quels sont tes droits."
        : "What information MLGxGame collects, why, and what your rights are.",
    alternates: {
      canonical: `/${locale}/confidentialite`,
      languages: { fr: "/fr/confidentialite", en: "/en/confidentialite" },
    },
  };
}

export default async function Page({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getMessages(locale);

  if (locale === "en") {
    return (
      <TextPage title="Privacy policy" updated="December 23, 2026" updatedLabel={t.common.updated}>
        <p>
          Your privacy matters. This page explains, simply, what information
          MLGxGame uses.
        </p>

        <h2>Visit statistics (Google Analytics)</h2>
        <p>
          If you click &quot;Accept&quot; in the banner, we use Google Analytics
          to find out, anonymously, how many people visit the site and which
          pages are viewed the most. This places cookies in your browser and
          sends data (page views, device type, approximate country) to Google.
          We do not use personalized advertising. If you decline, nothing is
          sent to Google. You can change your mind at any time:{" "}
          <CookieReset />.
        </p>

        <h2>What we collect today</h2>
        <ul>
          <li>
            <strong>Game history:</strong> to offer you &quot;Continue&quot; and
            &quot;For you&quot;, the site saves the games you open in your own
            browser&apos;s storage. This information stays on your device: we do
            not receive it. You can erase it by clearing the site&apos;s data in
            your browser.
          </li>
          <li>
            <strong>Technical hosting data:</strong> our host (Vercel) may record
            standard technical information when you visit, such as your IP
            address, device type and the pages requested, to run and secure the
            site.
          </li>
        </ul>

        <h2>Links to other sites</h2>
        <p>
          When you click on a game or a product, you may be sent to an outside
          site (the game publisher, an official store). These sites have their
          own privacy policy, which we advise you to read. We are not
          responsible for them.
        </p>

        <h2>Children</h2>
        <p>
          MLGxGame wants to stay a safe place for everyone. We do not knowingly
          collect personal information from children under 13. If you think a
          child has given us information, write to us and we will delete it.
        </p>

        <h2>If we add accounts, purchases or advertising</h2>
        <p>
          Later, MLGxGame may offer accounts, purchases or advertising. Before
          that, we will update this page to explain exactly what is collected,
          why, and how long it is kept.
        </p>

        <h2>Your rights</h2>
        <p>
          You can ask us what information we hold about you, correct it or
          delete it. Depending on where you live (for example in the European
          Union or in California), you also have rights provided by law. Write
          to us and we will answer.
        </p>

        <h2>Contact us</h2>
        <p>Email address: {contactEmail}</p>
      </TextPage>
    );
  }

  return (
    <TextPage title="Politique de confidentialité" updated="23 décembre 2026" updatedLabel={t.common.updated}>
        <p>
          Ta vie privée compte. Cette page explique, simplement, quelles
          informations MLGxGame utilise.
        </p>

        <h2>Statistiques de visite (Google Analytics)</h2>
        <p>
          Si tu cliques sur « Accepter » dans le bandeau, nous utilisons Google
          Analytics pour savoir, de façon anonyme, combien de personnes visitent
          le site et quelles pages sont les plus vues. Cela dépose des cookies
          dans ton navigateur et envoie des données (pages vues, type
          d&apos;appareil, pays approximatif) à Google. Nous n&apos;utilisons
          pas la publicité personnalisée. Si tu refuses, rien n&apos;est envoyé
          à Google. Tu peux changer d&apos;avis à tout moment :{" "}
          <CookieReset />.
        </p>

        <h2>Ce que nous collectons aujourd&apos;hui</h2>
        <ul>
          <li>
            <strong>Historique de jeux :</strong> pour te proposer
            &laquo;&nbsp;Reprendre&nbsp;&raquo; et &laquo;&nbsp;Pour
            toi&nbsp;&raquo;, le site enregistre les jeux que tu ouvres dans le
            stockage de ton propre navigateur. Cette information reste sur ton
            appareil : nous ne la recevons pas. Tu peux l&apos;effacer en
            vidant les données du site dans ton navigateur.
          </li>
          <li>
            <strong>Données techniques d&apos;hébergement :</strong> notre
            hébergeur (Vercel) peut enregistrer des informations techniques
            standard lors de ta visite, comme ton adresse IP, le type
            d&apos;appareil et les pages demandées, pour faire fonctionner et
            sécuriser le site.
          </li>
        </ul>

        <h2>Liens vers d&apos;autres sites</h2>
        <p>
          Quand tu cliques sur un jeu ou un produit, tu peux être envoyé vers un
          site extérieur (l&apos;éditeur du jeu, une boutique officielle).
          Ces sites ont leur propre politique de confidentialité, que nous te
          conseillons de lire. Nous n&apos;en sommes pas responsables.
        </p>

        <h2>Enfants</h2>
        <p>
          MLGxGame veut rester un endroit sûr pour tous. Nous ne collectons pas
          sciemment d&apos;informations personnelles auprès d&apos;enfants de
          moins de 13 ans. Si tu penses qu&apos;un enfant nous a transmis des
          informations, écris-nous et nous les supprimerons.
        </p>

        <h2>Si nous ajoutons des comptes, des achats ou de la publicité</h2>
        <p>
          Plus tard, MLGxGame pourra proposer des comptes, des achats ou de la
          publicité. Avant cela, nous mettrons cette page à jour pour
          t&apos;expliquer exactement ce qui est collecté, pourquoi, et combien
          de temps c&apos;est conservé.
        </p>

        <h2>Tes droits</h2>
        <p>
          Tu peux nous demander quelles informations nous avons sur toi, les
          corriger ou les supprimer. Selon l&apos;endroit où tu vis (par
          exemple dans l&apos;Union européenne ou en Californie), tu disposes
          aussi de droits prévus par la loi. Écris-nous et nous te répondrons.
        </p>

        <h2>Nous contacter</h2>
        <p>Adresse e-mail : {contactEmail}</p>
    </TextPage>
  );
}
