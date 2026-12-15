import type { Metadata } from "next";
import { AdhesionForm } from "@/components/adhesion-form";
import { PageIntro } from "@/components/ui";

export const metadata: Metadata = {
  title: "Adhérer à l’association",
  description:
    "Bulletin d’adhésion à l’association Bien vivre quartier St-Jérôme : membre actif (10 € par an) ou membre adhérent sympathisant (gratuit).",
};

const NEXT_STEPS = [
  "Le bureau examine votre demande.",
  "Membres actifs : après votre admission, le bureau vous envoie par courriel le lien pour régler la cotisation de 10 € en ligne.",
  "Vous recevez par courriel les convocations aux assemblées générales et les relances de cotisation, ainsi que des nouvelles des actions et projets si vous avez coché la case facultative.",
];

export default function AdhesionPage() {
  return (
    <>
      <PageIntro eyebrow="Bulletin d’adhésion" title="Adhérer à l’association">
        <p>
          Une adhésion correspond à une personne : chaque membre d’un même foyer remplit son propre
          bulletin. Le bureau examine votre demande et vous répond par courriel.
        </p>
      </PageIntro>

      <section className="bg-mist">
        <div className="mx-auto grid max-w-6xl items-start gap-8 px-5 py-12 lg:grid-cols-[1fr_20rem]">
          <AdhesionForm />

          <aside className="rounded-3xl bg-cream p-7">
            <h2 className="text-2xl">Et ensuite ?</h2>
            <ol className="mt-5 space-y-4">
              {NEXT_STEPS.map((step, index) => (
                <li key={step} className="flex gap-3">
                  <span
                    aria-hidden="true"
                    className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand text-sm font-bold text-white"
                  >
                    {index + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </aside>
        </div>
      </section>
    </>
  );
}
