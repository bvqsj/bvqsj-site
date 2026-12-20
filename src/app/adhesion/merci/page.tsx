import type { Metadata } from "next";
import { ButtonLink, Eyebrow } from "@/components/ui";
import { SITE } from "@/lib/site";

// Page de confirmation affichée après l'envoi du bulletin (voir actions.ts).
// Elle ne contient aucune donnée personnelle et n'a pas à être indexée.
export const metadata: Metadata = {
  title: "Demande d’adhésion envoyée",
  robots: { index: false, follow: false },
};

export default function MerciPage() {
  return (
    <section className="bg-mist">
      <div className="mx-auto max-w-6xl px-5 py-16">
        <div className="mx-auto max-w-2xl rounded-3xl border border-line bg-white p-8 shadow-sm md:p-10">
          <span
            aria-hidden="true"
            className="flex h-14 w-14 items-center justify-center rounded-full bg-leaf text-brand"
          >
            <svg
              viewBox="0 0 24 24"
              className="h-6 w-6"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M5 12.5l4.5 4.5L19 7.5" />
            </svg>
          </span>

          <div className="mt-6">
            <Eyebrow>Demande d’adhésion</Eyebrow>
          </div>
          <h1 className="mt-3 text-4xl md:text-5xl">Merci, votre demande est bien envoyée</h1>

          <div className="mt-6 space-y-5 text-lg">
            <p>
              Merci pour votre demande et pour l’intérêt que vous portez à l’association. Le bureau
              l’examine dans les meilleurs délais et vous répond par courriel, à l’adresse que vous
              avez indiquée.
            </p>
            <p>
              Si votre demande est acceptée et que vous avez choisi la catégorie membre actif, ce
              courriel contiendra le lien pour régler en ligne la cotisation annuelle de 10 €. Aucun
              paiement n’est demandé à ce stade.
            </p>
          </div>

          <p className="mt-6 rounded-2xl bg-cream p-5 text-sm">
            Sans nouvelles de notre part, pensez à regarder vos courriers indésirables, ou
            écrivez-nous à{" "}
            <a href={`mailto:${SITE.email}`} className="font-semibold text-brand underline">
              {SITE.email}
            </a>
            .
          </p>

          <div className="mt-6">
            <ButtonLink href="/">Retour à l’accueil</ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
