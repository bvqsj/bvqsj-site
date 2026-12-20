"use server";

import { redirect } from "next/navigation";
import { DOCUMENTS_VERSION_LABEL, SITE } from "@/lib/site";
import {
  CATEGORIE_LABEL,
  OCCUPATION_LABEL,
  STATUT_LABEL,
  readValues,
  validate,
  type AdhesionState,
  type AdhesionValues,
} from "@/lib/adhesion";
import { MAIL_TO, oneLine, sendMail } from "@/lib/mail";

const MIN_FILL_MS = 3000;

const yesNo = (value: boolean) => (value ? "oui" : "non");

function notificationText(values: AdhesionValues, receivedAt: string) {
  const statut = values.statut ? STATUT_LABEL[values.statut] : "-";
  const occupation = values.occupation
    ? OCCUPATION_LABEL[values.occupation]
    : "non applicable (locataire)";
  const conseil =
    values.statut !== "proprietaire"
      ? "sans objet (locataire)"
      : values.conseilSyndical === "oui"
        ? "oui"
        : values.conseilSyndical === "non"
          ? "non"
          : "non renseigné";
  return [
    "Nouvelle demande d'adhésion reçue par le site.",
    `Reçue le : ${receivedAt}`,
    "",
    `Catégorie : ${values.categorie ? CATEGORIE_LABEL[values.categorie] : "-"}`,
    `Prénom : ${values.prenom}`,
    `Nom : ${values.nom}`,
    `Courriel : ${values.courriel}`,
    `Téléphone : ${values.telephone || "non renseigné"}`,
    `Adresse postale : ${values.adresse}`,
    `Situation : ${statut}`,
    `Résidence : ${occupation}`,
    `Membre du conseil syndical de la copropriété (réponse facultative) : ${conseil}`,
    "",
    "Accords donnés par la personne (cases cochées au moment de l'envoi) :",
    `- A pris connaissance des statuts et du règlement intérieur et en accepte les termes : ${yesNo(values.accordStatuts)} (${DOCUMENTS_VERSION_LABEL})`,
    "",
    "Courriels de l'association :",
    "- Convocations aux assemblées générales et relances de cotisation : acceptés (case obligatoire, art. 4.1 et 8.1 du règlement intérieur).",
    `- Nouvelles des actions et projets de l'association (case facultative) : ${yesNo(values.accordActions)}`,
    "",
    "Pour répondre à la personne, utilisez « Répondre » : la réponse part à son adresse.",
    "Suite à donner : le bureau statue sur la demande (art. 6 des statuts).",
  ].join("\n");
}

function confirmationText(values: AdhesionValues) {
  const lines = [
    `Bonjour ${values.prenom},`,
    "",
    `Nous avons bien reçu votre demande d'adhésion à l'association « ${SITE.name} » en tant que ${values.categorie === "actif" ? "membre actif" : "membre adhérent, sympathisant"}.`,
    "",
    "Le bureau examine votre demande et vous répondra par courriel.",
  ];
  if (values.categorie === "actif") {
    lines.push(
      "",
      "Une fois votre admission confirmée, le bureau vous enverra par courriel le lien pour régler la cotisation de 10 € en ligne.",
    );
  }
  lines.push(
    "",
    "Vos données ne servent qu'à gérer votre adhésion. Vous pouvez en demander l'accès, la rectification ou la suppression en répondant à ce message.",
    "",
    "Cordialement,",
    `Le bureau de l'association « ${SITE.name} »`,
    `${SITE.street}, ${SITE.zipCity}`,
  );
  return lines.join("\n");
}

export async function envoyerAdhesion(
  _previous: AdhesionState,
  formData: FormData,
): Promise<AdhesionState> {
  // Champ piège : invisible pour une personne, rempli par la plupart des robots.
  // On répond « succès » sans rien envoyer pour ne pas les renseigner.
  if (typeof formData.get("website") === "string" && formData.get("website") !== "") {
    redirect("/adhesion/merci");
  }

  const values = readValues(formData);

  const elapsed = Number(formData.get("elapsedMs"));
  if (!Number.isFinite(elapsed) || elapsed < MIN_FILL_MS) {
    return {
      status: "error",
      message: "Le formulaire a été envoyé trop vite. Merci de vérifier vos réponses et de réessayer.",
      values,
    };
  }

  const errors = validate(values);
  if (errors) {
    return {
      status: "error",
      message: "Certains champs sont à corriger avant l'envoi.",
      errors,
      values,
    };
  }

  const receivedAt = new Intl.DateTimeFormat("fr-FR", {
    dateStyle: "full",
    timeStyle: "short",
    timeZone: "Europe/Paris",
  }).format(new Date());

  const sent = await sendMail({
    to: MAIL_TO,
    replyTo: values.courriel,
    subject: oneLine(
      `Demande d'adhésion : ${values.prenom} ${values.nom} (${values.categorie === "actif" ? "membre actif" : "sympathisant"})`,
    ),
    text: notificationText(values, receivedAt),
  });

  if (!sent) {
    return {
      status: "error",
      message: `Votre demande n'a pas pu être envoyée. Merci de réessayer plus tard ou de nous écrire à ${SITE.email}.`,
      values,
    };
  }

  // Accusé de réception : un échec ici ne doit pas faire échouer la demande.
  await sendMail({
    to: values.courriel,
    replyTo: MAIL_TO,
    subject: "Votre demande d'adhésion à Bien vivre quartier St-Jérôme",
    text: confirmationText(values),
  });

  // Page de confirmation dédiée (maquette « Confirmation de demande d'adhésion »).
  redirect("/adhesion/merci");
}
