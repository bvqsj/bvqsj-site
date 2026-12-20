// Modèle et validation du bulletin d'adhésion.
// Aucune donnée n'est stockée : le bulletin part uniquement par e-mail (voir actions.ts).

export type Categorie = "actif" | "adherent";
export type Statut = "proprietaire" | "locataire";
export type Occupation = "resident" | "non-resident";
// Facultatif, propriétaires uniquement : oui, non, ou non renseigné ("").
export type ConseilSyndical = "oui" | "non" | "";

export const CATEGORIE_LABEL: Record<Categorie, string> = {
  actif: "Membre actif (10 € par an)",
  adherent: "Membre adhérent, sympathisant (gratuit)",
};

export const STATUT_LABEL: Record<Statut, string> = {
  proprietaire: "Propriétaire",
  locataire: "Locataire",
};

export const OCCUPATION_LABEL: Record<Occupation, string> = {
  resident: "Résident",
  "non-resident": "Non-résident",
};

export type AdhesionValues = {
  categorie: Categorie | "";
  prenom: string;
  nom: string;
  courriel: string;
  telephone: string;
  adresse: string;
  conseilSyndical: ConseilSyndical;
  statut: Statut | "";
  occupation: Occupation | "";
  accordStatuts: boolean;
  // Obligatoire : convocations et relances par courriel (RI art. 4.1 et 8.1).
  // L'envoi du formulaire vaut acceptation, elle n'est pas conservée comme un consentement.
  accordConvocations: boolean;
  // Facultatif : nouvelles des actions et projets. Transmise au bureau comme information distincte.
  accordActions: boolean;
};

export type AdhesionField = keyof AdhesionValues;

export type AdhesionState = {
  // Un envoi réussi redirige vers /adhesion/merci : il n'y a pas d'état « succès ».
  status: "idle" | "error";
  message?: string;
  errors?: Partial<Record<AdhesionField, string>>;
  values?: AdhesionValues;
};

export const EMPTY_VALUES: AdhesionValues = {
  categorie: "actif",
  prenom: "",
  nom: "",
  courriel: "",
  telephone: "",
  adresse: "",
  conseilSyndical: "",
  statut: "",
  occupation: "",
  accordStatuts: false,
  accordConvocations: false,
  accordActions: false,
};

const text = (data: FormData, key: string) => {
  const value = data.get(key);
  return typeof value === "string" ? value.trim() : "";
};

const checked = (data: FormData, key: string) => data.get(key) === "on";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^[+()\d\s.-]{6,25}$/;

export function readValues(data: FormData): AdhesionValues {
  const categorie = text(data, "categorie");
  const statut = text(data, "statut");
  const occupation = text(data, "occupation");
  const conseil = text(data, "conseilSyndical");
  return {
    categorie: categorie === "actif" || categorie === "adherent" ? categorie : "",
    prenom: text(data, "prenom").slice(0, 100),
    nom: text(data, "nom").slice(0, 100),
    courriel: text(data, "courriel").slice(0, 254),
    telephone: text(data, "telephone").slice(0, 25),
    adresse: text(data, "adresse").slice(0, 250),
    // La question sur le conseil syndical ne concerne que les propriétaires.
    conseilSyndical:
      statut === "proprietaire" && (conseil === "oui" || conseil === "non") ? conseil : "",
    statut: statut === "proprietaire" || statut === "locataire" ? statut : "",
    // Le groupe « résident / non-résident » ne concerne que les propriétaires.
    occupation:
      statut === "proprietaire" && (occupation === "resident" || occupation === "non-resident")
        ? occupation
        : "",
    accordStatuts: checked(data, "accordStatuts"),
    accordConvocations: checked(data, "accordConvocations"),
    accordActions: checked(data, "accordActions"),
  };
}

export function validate(values: AdhesionValues): AdhesionState["errors"] {
  const errors: NonNullable<AdhesionState["errors"]> = {};
  const required = "Ce champ est obligatoire.";

  if (!values.categorie) errors.categorie = "Choisissez votre catégorie.";
  if (!values.prenom) errors.prenom = required;
  if (!values.nom) errors.nom = required;
  if (!values.courriel) errors.courriel = required;
  else if (!EMAIL_RE.test(values.courriel)) errors.courriel = "Cette adresse e-mail semble incorrecte.";
  if (values.telephone && !PHONE_RE.test(values.telephone))
    errors.telephone = "Ce numéro semble incorrect.";
  if (!values.adresse) errors.adresse = required;
  if (!values.statut) errors.statut = "Indiquez si vous êtes propriétaire ou locataire.";
  if (values.statut === "proprietaire" && !values.occupation)
    errors.occupation = "Indiquez si vous êtes résident ou non-résident.";
  if (!values.accordStatuts)
    errors.accordStatuts =
      "Pour adhérer, il faut avoir pris connaissance des statuts et du règlement intérieur et en accepter les termes.";
  if (!values.accordConvocations)
    errors.accordConvocations =
      "Pour adhérer, il faut accepter de recevoir les convocations et les relances par courriel.";

  return Object.keys(errors).length > 0 ? errors : undefined;
}
