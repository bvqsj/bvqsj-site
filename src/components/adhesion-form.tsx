"use client";

import Link from "next/link";
import { useActionState, useEffect, useRef, useState, type ReactNode } from "react";
import { envoyerAdhesion } from "@/app/adhesion/actions";
import {
  EMPTY_VALUES,
  type AdhesionField,
  type AdhesionState,
  type Statut,
} from "@/lib/adhesion";

const INITIAL_STATE: AdhesionState = { status: "idle" };

const INPUT =
  "mt-1 w-full rounded-xl border border-line bg-white px-4 py-3 text-base text-text focus:border-brand aria-[invalid=true]:border-red-700";

function Legend({ children }: { children: ReactNode }) {
  return <legend className="font-serif text-xl font-bold text-ink">{children}</legend>;
}

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="mt-1 text-sm font-semibold text-red-700">
      {message}
    </p>
  );
}

export function AdhesionForm() {
  const [state, formAction, pending] = useActionState(envoyerAdhesion, INITIAL_STATE);
  const values = state.values ?? EMPTY_VALUES;
  const errors = state.errors ?? {};

  // Le second groupe (résident / non-résident) n'est ouvert que pour un propriétaire.
  const [statut, setStatut] = useState<Statut | "">(values.statut);
  const alertRef = useRef<HTMLDivElement>(null);
  // Heure d'arrivée sur la page : un envoi quasi instantané est le signe d'un robot.
  const startedAt = useRef(0);

  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  useEffect(() => {
    if (state.status !== "idle") alertRef.current?.focus();
  }, [state]);

  const submit = (formData: FormData) => {
    // Durée écoulée mesurée côté navigateur uniquement : les horloges du visiteur
    // et du serveur peuvent être décalées.
    formData.set("elapsedMs", String(Date.now() - startedAt.current));
    formAction(formData);
  };

  if (state.status === "success") {
    return (
      <div
        ref={alertRef}
        tabIndex={-1}
        role="status"
        className="rounded-3xl border-2 border-brand bg-leaf p-8"
      >
        <h2 className="text-2xl">Votre demande a bien été envoyée</h2>
        <p className="mt-3">
          Merci ! Le bureau examine votre demande et vous répond par courriel. Un message
          d’accusé de réception vient de vous être envoyé.
        </p>
        <p className="mt-3 text-sm">
          Vous ne le voyez pas ? Pensez à vérifier vos courriers indésirables.
        </p>
      </div>
    );
  }

  const describe = (field: AdhesionField) => (errors[field] ? `err-${field}` : undefined);
  const invalid = (field: AdhesionField) => (errors[field] ? true : undefined);

  return (
    <form
      action={submit}
      noValidate
      className="space-y-9 rounded-3xl border border-line bg-white p-6 shadow-sm md:p-8"
    >
      <p className="text-sm text-text/75">Les champs suivis d’un astérisque (*) sont obligatoires.</p>

      {state.status === "error" && state.message ? (
        <div
          ref={alertRef}
          tabIndex={-1}
          role="alert"
          className="rounded-2xl border-2 border-red-700 bg-red-50 p-4 font-semibold text-red-900"
        >
          {state.message}
        </div>
      ) : null}

      {/* Champ piège anti-robots : ne pas remplir */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>
          Ne pas remplir ce champ
          <input type="text" name="website" tabIndex={-1} autoComplete="off" defaultValue="" />
        </label>
      </div>

      <fieldset aria-describedby={describe("categorie")} className="space-y-3">
        <Legend>Votre catégorie *</Legend>
        <label className="flex cursor-pointer gap-3 rounded-2xl border border-line p-4 has-[:checked]:border-brand has-[:checked]:bg-leaf">
          <input
            type="radio"
            name="categorie"
            value="actif"
            defaultChecked={values.categorie === "actif"}
            className="mt-1.5 h-4 w-4 accent-brand"
          />
          <span>
            <strong>Membre actif, 10 € par an.</strong> Droit de vote en assemblée générale et
            éligibilité au bureau.
          </span>
        </label>
        <label className="flex cursor-pointer gap-3 rounded-2xl border border-line p-4 has-[:checked]:border-brand has-[:checked]:bg-leaf">
          <input
            type="radio"
            name="categorie"
            value="adherent"
            defaultChecked={values.categorie === "adherent"}
            className="mt-1.5 h-4 w-4 accent-brand"
          />
          <span>
            <strong>Membre adhérent, sympathisant, gratuit.</strong> Informé et invité aux
            réunions, sans droit de vote.
          </span>
        </label>
        <FieldError id="err-categorie" message={errors.categorie} />
      </fieldset>

      <fieldset className="space-y-4">
        <Legend>Vos coordonnées</Legend>
        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <label htmlFor="prenom" className="font-bold">
              Prénom *
            </label>
            <input
              id="prenom"
              name="prenom"
              autoComplete="given-name"
              defaultValue={values.prenom}
              aria-invalid={invalid("prenom")}
              aria-describedby={describe("prenom")}
              className={INPUT}
            />
            <FieldError id="err-prenom" message={errors.prenom} />
          </div>
          <div>
            <label htmlFor="nom" className="font-bold">
              Nom *
            </label>
            <input
              id="nom"
              name="nom"
              autoComplete="family-name"
              defaultValue={values.nom}
              aria-invalid={invalid("nom")}
              aria-describedby={describe("nom")}
              className={INPUT}
            />
            <FieldError id="err-nom" message={errors.nom} />
          </div>
          <div>
            <label htmlFor="courriel" className="font-bold">
              Courriel *
            </label>
            <input
              id="courriel"
              name="courriel"
              type="email"
              autoComplete="email"
              defaultValue={values.courriel}
              aria-invalid={invalid("courriel")}
              aria-describedby={describe("courriel")}
              className={INPUT}
            />
            <FieldError id="err-courriel" message={errors.courriel} />
          </div>
          <div>
            <label htmlFor="telephone" className="font-bold">
              Téléphone <span className="font-normal text-text/70">(facultatif)</span>
            </label>
            <input
              id="telephone"
              name="telephone"
              type="tel"
              autoComplete="tel"
              defaultValue={values.telephone}
              aria-invalid={invalid("telephone")}
              aria-describedby={describe("telephone")}
              className={INPUT}
            />
            <FieldError id="err-telephone" message={errors.telephone} />
          </div>
        </div>
        <div>
          <label htmlFor="adresse" className="font-bold">
            Adresse postale *
          </label>
          <input
            id="adresse"
            name="adresse"
            autoComplete="street-address"
            defaultValue={values.adresse}
            aria-invalid={invalid("adresse")}
            aria-describedby={describe("adresse")}
            className={INPUT}
          />
          <FieldError id="err-adresse" message={errors.adresse} />
        </div>
        <label className="flex cursor-pointer items-start gap-3">
          <input
            type="checkbox"
            name="conseilSyndical"
            defaultChecked={values.conseilSyndical}
            className="mt-1.5 h-4 w-4 accent-brand"
          />
          <span>Je suis membre du conseil syndical de ma copropriété.</span>
        </label>
      </fieldset>

      <fieldset aria-describedby={describe("statut")} className="space-y-3">
        <Legend>Votre situation *</Legend>
        <div className="flex flex-wrap gap-x-6 gap-y-2">
          <label className="flex cursor-pointer items-center gap-2">
            <input
              type="radio"
              name="statut"
              value="proprietaire"
              defaultChecked={values.statut === "proprietaire"}
              onChange={() => setStatut("proprietaire")}
              className="h-4 w-4 accent-brand"
            />
            Propriétaire
          </label>
          <label className="flex cursor-pointer items-center gap-2">
            <input
              type="radio"
              name="statut"
              value="locataire"
              defaultChecked={values.statut === "locataire"}
              onChange={() => setStatut("locataire")}
              className="h-4 w-4 accent-brand"
            />
            Locataire
          </label>
        </div>
        <FieldError id="err-statut" message={errors.statut} />

        <fieldset
          disabled={statut !== "proprietaire"}
          aria-describedby={describe("occupation")}
          className="group mt-2 space-y-2 rounded-2xl border border-line p-4 disabled:border-transparent disabled:bg-mist"
        >
          <legend className="px-1 text-sm font-bold text-text group-disabled:text-text/45">
            Si vous êtes propriétaire *
          </legend>
          <div className="flex flex-wrap gap-x-6 gap-y-2 group-disabled:text-text/45">
            <label className="flex cursor-pointer items-center gap-2 group-disabled:cursor-not-allowed">
              <input
                type="radio"
                name="occupation"
                value="resident"
                defaultChecked={values.occupation === "resident"}
                className="h-4 w-4 accent-brand"
              />
              Résident
            </label>
            <label className="flex cursor-pointer items-center gap-2 group-disabled:cursor-not-allowed">
              <input
                type="radio"
                name="occupation"
                value="non-resident"
                defaultChecked={values.occupation === "non-resident"}
                className="h-4 w-4 accent-brand"
              />
              Non-résident
            </label>
          </div>
          {statut === "locataire" ? (
            <p className="text-sm text-text/70">Aucun choix à faire pour un locataire.</p>
          ) : null}
          <FieldError id="err-occupation" message={errors.occupation} />
        </fieldset>
      </fieldset>

      <fieldset className="space-y-4">
        <Legend>Vos accords</Legend>
        <div>
          <label className="flex cursor-pointer items-start gap-3">
            <input
              type="checkbox"
              name="accordStatuts"
              defaultChecked={values.accordStatuts}
              aria-required="true"
              aria-invalid={invalid("accordStatuts")}
              aria-describedby={describe("accordStatuts")}
              className="mt-1.5 h-4 w-4 accent-brand"
            />
            <span>
              J’ai pris connaissance des{" "}
              <Link href="/documents" target="_blank" className="text-brand underline">
                statuts et du règlement intérieur
              </Link>{" "}
              de l’association et j’en accepte les termes. *
            </span>
          </label>
          <FieldError id="err-accordStatuts" message={errors.accordStatuts} />
        </div>
        <div>
          <label className="flex cursor-pointer items-start gap-3">
            <input
              type="checkbox"
              name="accordConvocations"
              defaultChecked={values.accordConvocations}
              aria-required="true"
              aria-invalid={invalid("accordConvocations")}
              aria-describedby={describe("accordConvocations")}
              className="mt-1.5 h-4 w-4 accent-brand"
            />
            <span>
              J’accepte de recevoir par courriel, à l’adresse indiquée ci-dessus, les convocations
              aux assemblées générales et les relances de cotisation (art. 4.1 et 8.1 du règlement
              intérieur). *
            </span>
          </label>
          <FieldError id="err-accordConvocations" message={errors.accordConvocations} />
        </div>
        <div>
          <label className="flex cursor-pointer items-start gap-3">
            <input
              type="checkbox"
              name="accordActions"
              defaultChecked={values.accordActions}
              aria-describedby="aide-accordActions"
              className="mt-1.5 h-4 w-4 accent-brand"
            />
            <span>
              Je souhaite aussi recevoir par courriel des nouvelles des actions et projets de
              l’association.
            </span>
          </label>
          <p
            id="aide-accordActions"
            className="mt-2 rounded-xl bg-mist p-3 text-sm text-text/80"
          >
            Cette case est facultative. Si vous ne la cochez pas, vous recevrez uniquement les
            convocations et les relances : l’association ne pourra hélas pas vous tenir informé(e)
            de ses actions et projets entre deux assemblées générales. Vous pouvez changer d’avis à
            tout moment en écrivant à la secrétaire.
          </p>
        </div>
      </fieldset>

      <aside className="rounded-2xl bg-cream p-5 text-sm">
        <h2 className="font-sans text-sm font-bold text-ink">Vos données personnelles</h2>
        <p className="mt-2">
          Elles servent à gérer votre adhésion, y compris l’envoi des convocations et des
          relances. Elles servent à vous envoyer des nouvelles des actions et projets de
          l’association uniquement si vous cochez la case facultative, et vous pouvez retirer cet
          accord à tout moment auprès de la secrétaire. Elles ne sont accessibles qu’au bureau et
          aux membres fondateurs de l’association. Elles ne sont communiquées à aucun autre tiers
          sans votre accord écrit, et supprimées un an après la fin de votre adhésion. Vous pouvez
          demander l’accès, la rectification ou la suppression auprès de la secrétaire.{" "}
          <Link href="/mentions-legales#confidentialite" className="text-brand underline">
            Lire la mention d’information complète
          </Link>
          .
        </p>
      </aside>

      <button
        type="submit"
        disabled={pending}
        className="rounded-full bg-brand px-7 py-3 font-bold text-white hover:bg-brand-dark disabled:opacity-60"
      >
        {pending ? "Envoi en cours…" : "Envoyer ma demande d’adhésion"}
      </button>
    </form>
  );
}
