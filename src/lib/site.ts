// Informations publiques de l'association, utilisées partout sur le site.
// Aucune donnée de membre ici : ce fichier est dans un dépôt public.

export const SITE = {
  name: "Bien vivre quartier St-Jérôme",
  // Adresse de contact affichée sur le site (décision du 12 décembre 2026).
  email: "bienvivre.quartierstjerome@gmail.com",
  // Expéditeur technique des e-mails du bulletin (domaine vérifié chez Resend). Non affiché sur le site.
  senderEmail: "noreply@bienvivre-quartierstjerome.fr",
  street: "25 rue Saint-Jérôme",
  zipCity: "69007 Lyon",
  rna: "W691113477",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://bienvivre-quartierstjerome.fr",
} as const;

export const DOCUMENTS = {
  statuts: {
    title: "Statuts",
    version: "Version 1",
    adoptedOn: "adoptés le 6 octobre 2026",
    href: "/documents/statuts-bvqsj-v1.pdf",
    cta: "Télécharger les statuts (PDF)",
  },
  reglement: {
    title: "Règlement intérieur",
    version: "Version 1",
    adoptedOn: "adopté le 6 octobre 2026",
    href: "/documents/reglement-interieur-bvqsj-v1.pdf",
    cta: "Télécharger le règlement (PDF)",
  },
} as const;

// Version des documents acceptée par l'adhérent (tracée dans l'e-mail de la demande).
export const DOCUMENTS_VERSION_LABEL =
  "Statuts et règlement intérieur, version 1 (adoptés le 6 octobre 2026)";
