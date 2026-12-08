// Modèle et validation du bulletin d'adhésion.
// Aucune donnée n'est stockée : le bulletin part uniquement par e-mail (voir actions.ts).

export type Categorie = "actif" | "adherent";
export type Statut = "proprietaire" | "locataire";
export type Occupation = "resident" | "non-resident";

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
  copropriete: string;
  conseilSyndical: boolean;
  statut: Statut | "";
  occupation: Occupation | "";
  accordStatuts: boolean;
  accordEmail: boolean;
};

export type AdhesionField = keyof AdhesionValues;

export type AdhesionState = {
  status: "idle" | "error" | "success";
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
  copropriete: "",
  conseilSyndical: false,
  statut: "",
  occupation: "",
  accordStatuts: false,
  accordEmail: false,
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
  return {
    categorie: categorie === "actif" || categorie === "adherent" ? categorie : "",
    prenom: text(data, "prenom").slice(0, 100),
    nom: text(data, "nom").slice(0, 100),
    courriel: text(data, "courriel").slice(0, 254),
    telephone: text(data, "telephone").slice(0, 25),
    adresse: text(data, "adresse").slice(0, 250),
    copropriete: text(data, "copropriete").slice(0, 200),
    conseilSyndical: checked(data, "conseilSyndical"),
    statut: statut === "proprietaire" || statut === "locataire" ? statut : "",
    // Le groupe « résident / non-résident » ne concerne que les propriétaires.
    occupation:
      statut === "proprietaire" && (occupation === "resident" || occupation === "non-resident")
        ? occupation
        : "",
    accordStatuts: checked(data, "accordStatuts"),
    accordEmail: checked(data, "accordEmail"),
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
  if (!values.copropriete) errors.copropriete = required;
  if (!values.statut) errors.statut = "Indiquez si vous êtes propriétaire ou locataire.";
  if (values.statut === "proprietaire" && !values.occupation)
    errors.occupation = "Indiquez si vous êtes résident ou non-résident.";
  if (!values.accordStatuts)
    errors.accordStatuts = "Cet accord est nécessaire pour adhérer.";
  if (!values.accordEmail) errors.accordEmail = "Cet accord est nécessaire pour adhérer.";

  return Object.keys(errors).length > 0 ? errors : undefined;
}
