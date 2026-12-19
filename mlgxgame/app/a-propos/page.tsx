import type { Metadata } from "next";
import TextPage from "@/components/TextPage";

export const metadata: Metadata = {
  title: "À propos - MLGxGame",
  description:
    "MLGxGame sélectionne des jeux pour se divertir sainement, des templates web et du matériel gaming.",
};

export default function AboutPage() {
  return (
    <TextPage title="À propos de MLGxGame">
      <p>
        MLGxGame est un site de jeux pensé pour divertir sainement. Chaque jeu
        est choisi à la main : le but est juste de s&apos;amuser.
      </p>

      <h2>Ce que tu trouves ici</h2>
      <ul>
        <li>Des jeux en ligne, jouables directement dans ton navigateur</li>
        <li>
          Des jeux à télécharger sur PC et Android et Ios.
        </li>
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

      <h2>Liens d&apos;affiliation</h2>
      <p>
        Certains liens, notamment pour le matériel gaming, pourront nous
        rapporter une petite commission si tu achètes, sans aucun coût
        supplémentaire pour toi. Cela nous aide à faire vivre le site.
      </p>

      <h2>Nous contacter</h2>
      <p>Adresse e-mail : emmbrayan145@gmail.com </p>
    </TextPage>
  );
}