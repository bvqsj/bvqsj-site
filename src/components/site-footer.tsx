import Link from "next/link";
import { Logo } from "@/components/logo";
import { SITE } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer id="contact" className="bg-footer text-white/85">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-12 md:grid-cols-3">
        <div>
          <Logo light />
          <p className="mt-4 text-sm">Association régie par la loi du 1er juillet 1901.</p>
        </div>
        <div>
          <h2 className="font-sans text-base font-bold text-white">Contact</h2>
          <p className="mt-3">
            <a href={`mailto:${SITE.email}`} className="underline hover:text-white">
              {SITE.email}
            </a>
          </p>
          <p className="mt-2 text-sm">
            Siège social : {SITE.street}, {SITE.zipCity}
          </p>
        </div>
        <div>
          <h2 className="font-sans text-base font-bold text-white">L&rsquo;association</h2>
          <ul className="mt-3 space-y-2">
            <li>
              <Link href="/documents" className="underline hover:text-white">
                Statuts et règlement intérieur
              </Link>
            </li>
            <li>
              <Link href="/mentions-legales" className="underline hover:text-white">
                Mentions légales
              </Link>
            </li>
            <li>
              <Link href="/mentions-legales#confidentialite" className="underline hover:text-white">
                Données personnelles
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/15">
        <p className="mx-auto max-w-6xl px-5 py-5 text-xs text-white/70">
          N° RNA : {SITE.rna}
        </p>
      </div>
    </footer>
  );
}
