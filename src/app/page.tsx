import { ButtonLink, Eyebrow } from "@/components/ui";
import { PerimeterMap } from "@/components/perimeter-map";

const STEPS = [
  {
    title: "Dialoguer",
    text: "Notre voie prioritaire : le dialogue avec les collectivités et les exploitants concernés.",
  },
  {
    title: "Agir à l’amiable",
    text: "Toute démarche amiable en lien direct avec notre objet, menée au nom de l’association par son bureau.",
  },
  {
    title: "Recourir en dernier ressort",
    text: "Une action contentieuse n’est décidée que collectivement, par le conseil d’administration ou l’assemblée générale.",
  },
];

export default function HomePage() {
  return (
    <>
      <section className="bg-mist">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-16 md:grid-cols-2">
          <div>
            <Eyebrow>Association de riverains · Lyon 7e</Eyebrow>
            <h1 className="mt-4 text-5xl md:text-6xl">Bien vivre dans notre quartier, ensemble.</h1>
            <p className="mt-6 max-w-lg text-lg">
              Des habitants et copropriétaires de la rue Saint-Jérôme et des rues voisines
              s’organisent pour préserver leur cadre de vie, leur tranquillité et leur sécurité.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/adhesion">Adhérer à l’association</ButtonLink>
              <ButtonLink href="/documents" variant="outline">
                Lire les statuts
              </ButtonLink>
            </div>
          </div>
          <PerimeterMap />
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-10 px-5 py-16 md:grid-cols-[1fr_1.6fr]">
        <div>
          <Eyebrow>Notre objet</Eyebrow>
          <h2 className="mt-3 text-4xl">Défendre et préserver notre cadre de vie</h2>
        </div>
        <blockquote className="rounded-3xl bg-cream p-8 font-serif text-xl leading-relaxed text-ink">
          <p>
            «&nbsp;L’association a pour objet la défense et la préservation du cadre de vie, de la
            tranquillité et de la sécurité des habitants et copropriétaires de la rue Saint-Jérôme
            et des rues avoisinantes situées dans le 7e arrondissement de Lyon […].
          </p>
          <p className="mt-4">
            Ses actions auront pour but de préserver cette zone notamment face aux nuisances
            sonores et à l’occupation de l’espace public liées à l’exploitation d’établissements de
            restauration, de débit de boissons ou de loisirs nocturnes dans la rue.&nbsp;»
          </p>
          <footer className="mt-5 font-sans text-sm text-text/70">
            Source : article 2 des statuts de l’association.
          </footer>
        </blockquote>
      </section>

      <section className="bg-mist">
        <div className="mx-auto max-w-6xl px-5 py-16">
          <Eyebrow>Notre façon d’agir</Eyebrow>
          <h2 className="mt-3 text-4xl">Le dialogue d’abord</h2>
          <ol className="mt-8 grid gap-5 md:grid-cols-3">
            {STEPS.map((step, index) => (
              <li key={step.title} className="rounded-3xl border border-line bg-white p-6">
                <span
                  aria-hidden="true"
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-brand font-serif font-bold text-white"
                >
                  {index + 1}
                </span>
                <h3 className="mt-4 text-xl">{step.title}</h3>
                <p className="mt-2">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16">
        <Eyebrow>Adhérer</Eyebrow>
        <h2 className="mt-3 text-4xl">Rejoindre l’association</h2>
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          <div className="rounded-3xl border-2 border-brand bg-leaf p-7">
            <h3 className="text-2xl">Membre actif</h3>
            <p className="mt-2 font-serif text-5xl font-bold text-brand">
              10&nbsp;€ <span className="font-sans text-base font-normal text-text/80">par an</span>
            </p>
            <ul className="mt-4 list-disc space-y-1 pl-5">
              <li>Droit de vote en assemblée générale</li>
              <li>Éligible au bureau et au conseil d’administration</li>
            </ul>
            <p className="mt-4 text-sm">
              Cotisation réglée avant le 31&nbsp;décembre&nbsp;2026 : elle couvre les années 2026 et
              2027.
            </p>
          </div>
          <div className="rounded-3xl border border-line bg-white p-7">
            <h3 className="text-2xl">Membre adhérent, sympathisant</h3>
            <p className="mt-2 font-serif text-5xl font-bold text-brand">Gratuit</p>
            <ul className="mt-4 list-disc space-y-1 pl-5">
              <li>Informé des activités de l’association</li>
              <li>Invité aux réunions, sans droit de vote</li>
            </ul>
          </div>
        </div>
        <p className="mt-6 max-w-2xl">
          L’adhésion est individuelle : chaque personne d’un même foyer remplit son propre
          bulletin. Le bureau examine chaque demande.
        </p>
        <div className="mt-6">
          <ButtonLink href="/adhesion">Remplir le bulletin d’adhésion</ButtonLink>
        </div>
      </section>
    </>
  );
}
