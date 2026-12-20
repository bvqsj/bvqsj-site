import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { PageIntro } from "@/components/ui";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Mentions légales et confidentialité",
  description:
    "Mentions légales du site de l’association Bien vivre quartier St-Jérôme et information sur la protection des données personnelles.",
};

function Section({ id, title, children }: { id?: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="mt-10">
      <h2 className="text-2xl">{title}</h2>
      <div className="mt-3 space-y-3">{children}</div>
    </section>
  );
}

export default function MentionsLegalesPage() {
  return (
    <>
      <PageIntro eyebrow="Informations légales" title="Mentions légales et confidentialité" />

      <div className="mx-auto max-w-3xl px-5 pb-20">
        <nav aria-label="Sur cette page" className="rounded-2xl bg-mist p-5">
          <ul className="space-y-1">
            <li>
              <a href="#mentions" className="text-brand underline">
                Mentions légales
              </a>
            </li>
            <li>
              <a href="#confidentialite" className="text-brand underline">
                Politique de confidentialité (données personnelles)
              </a>
            </li>
          </ul>
        </nav>

        <h2 id="mentions" className="mt-12 text-3xl">
          Mentions légales
        </h2>

        <Section title="Éditeur du site">
          <p>
            Association « {SITE.name} », association régie par la loi du 1er juillet 1901 et le
            décret du 16 août 1901.
          </p>
          <ul className="list-disc space-y-1 pl-5">
            <li>
              Siège social : {SITE.street}, {SITE.zipCity}
            </li>
            <li>N° RNA : {SITE.rna}</li>
            <li>
              Contact :{" "}
              <a href={`mailto:${SITE.email}`} className="text-brand underline">
                {SITE.email}
              </a>
            </li>
          </ul>
        </Section>

        <Section title="Directrice de la publication">
          <p>Marie Alleno, secrétaire de l’association.</p>
        </Section>

        <Section title="Hébergeur">
          {/* Coordonnées à faire vérifier avant la mise en ligne (voir récapitulatif). */}
          <p>
            Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis ·{" "}
            <a href="https://vercel.com" className="text-brand underline" rel="noopener">
              vercel.com
            </a>
          </p>
        </Section>

        <Section title="Propriété intellectuelle">
          <p>
            Les textes et éléments graphiques de ce site sont ceux de l’association, sauf mention
            contraire. Pour toute reproduction, merci de nous écrire à{" "}
            <a href={`mailto:${SITE.email}`} className="text-brand underline">
              {SITE.email}
            </a>
            .
          </p>
        </Section>

        <Section title="Cookies">
          <p>
            Ce site n’utilise ni cookie de suivi, ni outil de mesure d’audience, ni publicité.
          </p>
        </Section>

        <h2 id="confidentialite" className="mt-16 text-3xl">
          Politique de confidentialité
        </h2>
        <p className="mt-3">
          Cette page explique comment l’association traite les données personnelles recueillies
          par le bulletin d’adhésion. Elle complète l’article 9 du{" "}
          <Link href="/documents" className="text-brand underline">
            règlement intérieur
          </Link>
          .
        </p>

        <Section title="Qui est responsable ?">
          <p>
            L’association « {SITE.name} », {SITE.street}, {SITE.zipCity}. Pour toute question sur
            vos données :{" "}
            <a href={`mailto:${SITE.email}`} className="text-brand underline">
              {SITE.email}
            </a>{" "}
            (à l’attention de la secrétaire).
          </p>
        </Section>

        <Section title="Quelles données, pour quoi faire ?">
          <p>Lorsque vous remplissez le bulletin d’adhésion, nous recueillons :</p>
          <ul className="list-disc space-y-1 pl-5">
            <li>
              vos nom, prénom, adresse postale, courriel et, si vous le souhaitez, votre téléphone ;
            </li>
            <li>
              le fait d’être propriétaire ou locataire et, pour un propriétaire, résident ou
              non-résident ;
            </li>
            <li>
              si vous êtes propriétaire et si vous le souhaitez, le fait d’être membre du conseil
              syndical de votre copropriété (réponse facultative) ;
            </li>
            <li>votre catégorie de membre (actif ou adhérent, sympathisant) ;</li>
            <li>
              la date et l’heure de votre demande, ainsi que vos accords : prise de connaissance
              des statuts et du règlement intérieur, acceptation de recevoir par courriel les
              convocations et les relances de cotisation (obligatoire pour adhérer), et, si vous
              le souhaitez, des nouvelles des actions et projets de l’association.
            </li>
          </ul>
          <p>Ces données servent à trois usages distincts :</p>
          <ul className="list-disc space-y-1 pl-5">
            <li>
              examiner et gérer votre adhésion, y compris vous adresser par courriel les
              convocations aux assemblées générales et les relances de cotisation (articles 4.1 et
              8.1 du règlement intérieur) ;
            </li>
            <li>
              vous envoyer des nouvelles des actions et projets de l’association, uniquement si vous
              avez coché la case facultative prévue à cet effet. Vous pouvez retirer cet accord à
              tout moment en écrivant à la secrétaire : vous ne recevrez alors plus que les
              convocations et les relances ;
            </li>
            <li>
              identifier, au sein de chaque copropriété, un relais parmi les membres du conseil
              syndical, grâce à votre réponse facultative à la question correspondante.
            </li>
          </ul>
        </Section>

        <Section title="Qui y a accès ?">
          <p>
            Elles ne sont accessibles qu’au bureau et aux membres fondateurs de l’association.
            Elles ne sont communiquées à aucun autre tiers sans votre accord écrit.
          </p>
          <p>
            Pour faire fonctionner le bulletin, l’association s’appuie sur des prestataires
            techniques qui traitent ces données pour son compte :
          </p>
          <ul className="list-disc space-y-1 pl-5">
            <li>Resend : envoi par courriel de votre demande d’adhésion au bureau ;</li>
            <li>Google (Gmail) : messagerie de l’association, où arrive votre demande ;</li>
            <li>
              Vercel : hébergement du site. Le formulaire ne conserve aucune donnée sur le site
              lui-même : votre demande n’est transmise que par courriel.
            </li>
          </ul>
          <p>Ces prestataires sont établis, en tout ou partie, aux États-Unis.</p>
        </Section>

        <Section title="Combien de temps ?">
          <p>
            Les données d’un ancien membre sont supprimées un an après la perte de sa qualité de
            membre. Les pièces comptables sont conservées 10 ans (article 9.4 du règlement
            intérieur).
          </p>
        </Section>

        <Section title="Vos droits">
          <p>
            Vous pouvez demander l’accès à vos données, leur rectification ou leur suppression en
            écrivant à{" "}
            <a href={`mailto:${SITE.email}`} className="text-brand underline">
              {SITE.email}
            </a>
            , ainsi que faire valoir les autres droits prévus par le règlement général sur la
            protection des données (RGPD). Vous pouvez aussi adresser une réclamation à la CNIL
            (
            <a href="https://www.cnil.fr" className="text-brand underline" rel="noopener">
              cnil.fr
            </a>
            ).
          </p>
        </Section>

        <p className="mt-12 text-sm text-text/70">Dernière mise à jour : 20 décembre 2026.</p>
      </div>
    </>
  );
}
