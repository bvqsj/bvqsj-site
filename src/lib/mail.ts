import { Resend } from "resend";
import { SITE } from "@/lib/site";

// Envoi d'e-mails via Resend. Variables d'environnement (jamais dans le dépôt) :
//   RESEND_API_KEY  clé d'envoi Resend
//   MAIL_FROM       expéditeur, ex. « Bien vivre quartier St-Jérôme <noreply@bienvivre-quartierstjerome.fr> »
//   MAIL_TO         destinataire des demandes d'adhésion (par défaut : l'adresse de contact affichée)

type Mail = {
  to: string;
  subject: string;
  text: string;
  replyTo?: string;
};

const DEFAULT_FROM = `Bien vivre quartier St-Jérôme <${SITE.senderEmail}>`;

export const MAIL_TO = process.env.MAIL_TO ?? SITE.email;

/** Retire les retours à la ligne d'une valeur destinée à un objet ou à un en-tête. */
export const oneLine = (value: string) => value.replace(/[\r\n]+/g, " ").trim();

export async function sendMail(mail: Mail): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY;

  if (!apiKey) {
    if (process.env.NODE_ENV !== "production") {
      // Développement local uniquement : on affiche l'e-mail au lieu de l'envoyer.
      console.log(
        `\n--- E-mail (non envoyé, pas de clé Resend) ---\nÀ : ${mail.to}\nRépondre à : ${mail.replyTo ?? "-"}\nObjet : ${mail.subject}\n\n${mail.text}\n---------------------------------------------\n`,
      );
      return true;
    }
    // En production, on ne journalise jamais le contenu (données personnelles).
    console.error("[mail] RESEND_API_KEY absente : e-mail non envoyé.");
    return false;
  }

  const resend = new Resend(apiKey);
  const { error } = await resend.emails.send({
    from: process.env.MAIL_FROM ?? DEFAULT_FROM,
    to: [mail.to],
    replyTo: mail.replyTo,
    subject: mail.subject,
    text: mail.text,
  });

  if (error) {
    // Uniquement le type d'erreur : le message peut contenir des adresses e-mail.
    console.error("[mail] échec d'envoi Resend :", error.name);
    return false;
  }
  return true;
}
