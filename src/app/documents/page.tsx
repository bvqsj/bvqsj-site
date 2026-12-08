import type { Metadata } from "next";
import { ButtonLink, PageIntro } from "@/components/ui";
import { DOCUMENTS, SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Statuts et règlement intérieur",
  description:
    "Les statuts et le règlement intérieur de l’association Bien vivre quartier St-Jérôme, en version 1 adoptée le 6 octobre 2026, à télécharger au format PDF.",
};

function FileIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="h-9 w-9 text-brand"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" />
      <path d="M14 3v5h5" />
      <path d="M9 13h6M9 17h6M9 9h2" />
    </svg>
  );
}

export default function DocumentsPage() {
  const docs = [DOCUMENTS.statuts, DOCUMENTS.reglement];

  return (
    <>
      <PageIntro eyebrow="Documents officiels" title="Statuts et règlement intérieur">
        <p>
          Les deux textes qui fondent et organisent l’association, au format PDF. Adhérer à
          l’association vaut acceptation de ces documents.
        </p>
      </PageIntro>

      <section className="bg-mist">
        <div className="mx-auto max-w-6xl px-5 py-12">
          <div className="grid gap-5 md:grid-cols-2">
            {docs.map((doc) => (
              <article key={doc.title} className="rounded-3xl border border-line bg-white p-7">
                <FileIcon />
                <h2 className="mt-4 text-2xl">{doc.title}</h2>
                <p className="mt-2 text-text/80">
                  {doc.version} · {doc.adoptedOn} · PDF
                </p>
                <div className="mt-6">
                  <ButtonLink href={doc.href}>{doc.cta}</ButtonLink>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-8 rounded-3xl bg-cream p-7">
            <h2 className="text-xl">Versions précédentes</h2>
            <p className="mt-2">
              Aucune version précédente pour le moment. Lorsqu’un document est modifié, la nouvelle
              version est publiée sur cette page et l’ancienne reste consultable.
            </p>
            <p className="mt-3 text-sm text-text/80">
              Une version papier ou PDF peut aussi vous être remise sur demande :{" "}
              <a href={`mailto:${SITE.email}`} className="text-brand underline">
                {SITE.email}
              </a>
              .
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
