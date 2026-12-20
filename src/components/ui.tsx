import Link from "next/link";
import type { ReactNode } from "react";

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand">{children}</p>
  );
}

// Astérisque des champs obligatoires : collé au mot qui précède (aucun espace avant),
// petit, en exposant, sans décaler la ligne. Décoratif : l'obligation est portée
// par l'attribut `required` du champ.
export function RequiredMark() {
  return (
    <span aria-hidden="true" className="align-super text-[0.65em] leading-[0]">
      *
    </span>
  );
}

const BUTTON_BASE =
  "inline-flex items-center justify-center rounded-full px-6 py-3 font-bold transition-colors";

export function ButtonLink({
  href,
  children,
  variant = "solid",
}: {
  href: string;
  children: ReactNode;
  variant?: "solid" | "outline";
}) {
  const style =
    variant === "solid"
      ? "bg-brand text-white hover:bg-brand-dark"
      : "border-2 border-brand text-brand hover:bg-leaf";
  const isFile = href.endsWith(".pdf");
  if (isFile) {
    return (
      // Un PDF s'ouvre dans un nouvel onglet ; l'indication est lue par les lecteurs d'écran.
      <a href={href} target="_blank" rel="noopener noreferrer" className={`${BUTTON_BASE} ${style}`}>
        {children}
        <span className="sr-only"> (s’ouvre dans un nouvel onglet)</span>
      </a>
    );
  }
  return (
    <Link href={href} className={`${BUTTON_BASE} ${style}`}>
      {children}
    </Link>
  );
}

export function PageIntro({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: string;
  children?: ReactNode;
}) {
  return (
    <section className="mx-auto max-w-6xl px-5 pb-10 pt-14">
      <Eyebrow>{eyebrow}</Eyebrow>
      <h1 className="mt-3 text-4xl md:text-5xl">{title}</h1>
      {children ? <div className="mt-5 max-w-2xl text-lg">{children}</div> : null}
    </section>
  );
}
