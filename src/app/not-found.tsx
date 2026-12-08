import { ButtonLink, PageIntro } from "@/components/ui";

export default function NotFound() {
  return (
    <>
      <PageIntro eyebrow="Erreur 404" title="Page introuvable">
        <p>La page que vous cherchez n’existe pas ou a été déplacée.</p>
      </PageIntro>
      <div className="mx-auto max-w-6xl px-5 pb-20">
        <ButtonLink href="/">Retour à l’accueil</ButtonLink>
      </div>
    </>
  );
}
