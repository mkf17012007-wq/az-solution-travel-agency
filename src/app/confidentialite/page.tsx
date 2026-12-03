import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Politique de confidentialité",
  description: `Politique de confidentialité et traitement des données personnelles de ${siteConfig.legalName}.`,
  alternates: { canonical: "/confidentialite" }
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHero
        eyebrow="Protection des données"
        title="Politique de confidentialité"
        lead={`Comment ${siteConfig.legalName} collecte, utilise et protège les informations que vous nous transmettez.`}
      />

      <section className="section">
        <div className="container legal-content">
          <article className="legal-card">
            <h2>1. Données collectées</h2>
            <p>
              Lorsque vous nous contactez via le site {siteConfig.domain}, par WhatsApp ou par
              e-mail, nous recueillons uniquement les informations nécessaires à l&apos;évaluation
              de votre demande :
            </p>
            <ul>
              <li>Nom complet et coordonnées (téléphone, adresse e-mail) ;</li>
              <li>Service(s) souhaité(s) et créneau de disponibilité ;</li>
              <li>Description libre de votre besoin ou projet.</li>
            </ul>
            <p>
              Aucune pièce d&apos;identité, donnée bancaire ou document administratif sensible
              n&apos;est demandé via les formulaires publics du site.
            </p>
          </article>

          <article className="legal-card">
            <h2>2. Finalité du traitement</h2>
            <p>Vos données sont utilisées exclusivement pour :</p>
            <ul>
              <li>Qualifier et orienter votre demande vers le service concerné ;</li>
              <li>Vous recontacter sur le créneau convenu par téléphone, WhatsApp ou e-mail ;</li>
              <li>Assurer le suivi commercial et l&apos;accompagnement de votre dossier.</li>
            </ul>
          </article>

          <article className="legal-card">
            <h2>3. Destinataires et conservation</h2>
            <p>
              Les informations transmises sont destinées uniquement aux équipes habilitées de{" "}
              {siteConfig.legalName}. Elles ne sont ni vendues, ni cédées à des tiers à des fins
              publicitaires.
            </p>
            <p>
              Elles sont conservées pendant la durée nécessaire au traitement de votre demande et
              au suivi de la relation client.
            </p>
          </article>

          <article className="legal-card">
            <h2>4. Mesure d&apos;audience et cookies</h2>
            <p>
              Le site utilise un outil de mesure d&apos;audience interne (pages vues, clics
              WhatsApp) afin d&apos;améliorer ses contenus et son fonctionnement. Aucun cookie
              publicitaire n&apos;est déposé et aucune donnée n&apos;est revendue.
            </p>
            <p>
              Lors de votre première visite, un bandeau vous permet d&apos;accepter ou de refuser
              cette mesure d&apos;audience. Si vous refusez, aucun événement de mesure n&apos;est
              enregistré. Vous pouvez modifier votre choix à tout moment en effaçant les données du
              site dans votre navigateur.
            </p>
          </article>

          <article className="legal-card">
            <h2>5. Vos droits</h2>
            <p>
              Vous pouvez demander à tout moment l&apos;accès, la rectification ou la suppression
              de vos données personnelles en écrivant à{" "}
              <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>. Pour les mentions
              réglementaires, consultez également nos{" "}
              <Link href="/mentions-legales">mentions légales</Link>.
            </p>
          </article>
        </div>
      </section>
    </>
  );
}
