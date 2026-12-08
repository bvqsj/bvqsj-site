"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo } from "@/components/logo";

const LINKS = [
  { href: "/", label: "Accueil" },
  { href: "/documents", label: "Statuts et règlement" },
  { href: "/#contact", label: "Contact" },
];

export function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-6 gap-y-2 px-5 py-3">
        <Link href="/" aria-label="Bien vivre quartier St-Jérôme, retour à l'accueil">
          <Logo />
        </Link>
        <nav aria-label="Navigation principale">
          <ul className="flex flex-wrap items-center gap-x-5 gap-y-1 text-[0.95rem] font-semibold">
            {LINKS.map((link) => {
              const active = link.href === pathname;
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={active ? "page" : undefined}
                    className={`border-b-2 py-1 ${active ? "border-brand text-ink" : "border-transparent text-text hover:text-brand"}`}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
            <li>
              <Link
                href="/adhesion"
                aria-current={pathname === "/adhesion" ? "page" : undefined}
                className="inline-block rounded-full bg-brand px-5 py-2 text-white hover:bg-brand-dark"
              >
                Adhérer
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
