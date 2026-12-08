# Site de l'association « Bien vivre quartier St-Jérôme » (BVQSJ)

Mini-site de l'association de riverains (loi 1901, RNA W691113477, siège 25 rue Saint-Jérôme, 69007 Lyon).
Domaine : bienvivre-quartierstjerome.fr. Contact : contact@bienvivre-quartierstjerome.fr.

**Dépôt public** : aucun secret, aucune donnée de membre dans le code ni dans l'historique.
Les secrets vivent dans le coffre Bitwarden (jamais dans le chat), les variables d'environnement dans `.env.local` et dans Vercel.
Le dossier `docs/` (PV d'AG, maquettes, Word) est ignoré par git : ne jamais le versionner.

## Stack
Next.js (App Router, `cacheComponents` activé), TypeScript, Tailwind CSS 4, polices Fraunces + Nunito (`next/font`), Resend pour l'e-mail.
Pas de base de données, pas d'authentification, pas de cookies ni d'analytics (donc pas de bandeau). Next.js standard, sans dépendance propre à Vercel.

## Pages
- `/` Accueil · `/adhesion` Bulletin d'adhésion · `/documents` Statuts et règlement (PDF) · `/mentions-legales` Mentions légales + politique de confidentialité (ancre `#confidentialite`).
- Pas de page Contact : le lien « Contact » mène au pied de page (`#contact`).

## Bulletin d'adhésion (sans base de données)
Action serveur `src/app/adhesion/actions.ts` : validation (`src/lib/adhesion.ts`), puis un e-mail Resend vers `MAIL_TO` (contact@) avec Reply-To = adhérent,
puis un accusé de réception à l'adhérent. Rien n'est stocké ni journalisé (aucune donnée personnelle dans les logs).
Anti-spam : champ piège + délai minimal de 3 s. Sans `RESEND_API_KEY`, en local uniquement, l'e-mail s'affiche dans la console.
Variables : voir `.env.example`.

## Règles métier à respecter
- Cotisation : 10 € par an (membre actif), payée sur HelloAsso. Le site ne gère aucun paiement et n'affiche PAS le lien HelloAsso (campagne privée) : le bureau l'envoie par e-mail après admission (art. 6 des statuts).
- Pas de reçu fiscal : ne jamais écrire « don » avec une promesse de déduction.
- Aucune promesse juridique non vérifiée dans les textes (mentions, confidentialité) : les faire relire par le bureau.
- Texte public tout en français, vouvoiement (ton des maquettes).
- Statuts art. 2 : le texte adopté dit « à l'Est » deux fois (avenue Jean Jaurès et rue d'Anvers). Sur le site, la rue d'Anvers est à l'ouest (confirmé par la secrétaire). Ne pas modifier les PDF : seule une AG extraordinaire modifie les statuts.
- À retirer en janvier 2027 : la mention « cotisation réglée avant le 31 décembre 2026 : elle couvre 2026 et 2027 » (page d'accueil).

## Commandes
`pnpm dev` (local) · `pnpm lint` · `pnpm tsc --noEmit`. Ne pas lancer `pnpm build` pour vérifier le code (lent, conflit avec le serveur de dev).
