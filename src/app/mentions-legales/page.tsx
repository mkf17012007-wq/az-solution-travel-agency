import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Mentions légales",
  description: `Mentions légales et informations réglementaires de ${siteConfig.legalName}.`,
  alternates: { canonical: "/mentions-legales" }
};

export default function LegalNoticePage() {
  return (
    <>
      <PageHero
        eyebrow="Informations légales"
        title="Mentions légales"
        lead={`Informations relatives à l'éditeur, à l'hébergement et aux conditions d'utilisation du site ${siteConfig.domain}.`}
      />

      <section className="section">
        <div className="container legal-content">
          <div className="legal-note">
            Le RCCM et le NIU seront ajoutés dès réception des documents officiels de
            l&apos;entreprise.
          </div>

          <article className="legal-card">
            <h2>1. Éditeur du site</h2>
            <p>
              Le site <strong>{siteConfig.domain}</strong> est édité par{" "}
              <strong>{siteConfig.legalName}</strong>, société à responsabilité limitée créée en{" "}
              {siteConfig.foundedYear}.
            </p>
            <ul>
              <li>
                <strong>Siège / Implantations :</strong> {siteConfig.addressLines.join(", ")}
              </li>
              <li>
                <strong>Téléphone :</strong> {siteConfig.phoneDisplay}
              </li>
              <li>
                <strong>E-mail :</strong>{" "}
                <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
              </li>
              <li>
                <strong>Directeur de publication :</strong> M. Wandji Loïck
              </li>
              <li>
                <strong>Conception et développement :</strong> M. Fredy Miafo Kengne
              </li>
              <li>
                <strong>Immatriculation (RCCM / NIU) :</strong> à compléter
              </li>
            </ul>
          </article>

          <article className="legal-card">
            <h2>2. Hébergement</h2>
            <p>
              Le site est hébergé sur une infrastructure sécurisée. Le nom de domaine est
              enregistré et géré chez Namecheap, Inc., et l&apos;application est exécutée sur
              l&apos;infrastructure Vercel Inc.
            </p>
            <ul>
              <li>
                <strong>Hébergeur / nom de domaine :</strong> Namecheap, Inc., 4600 East
                Washington Street, Suite 305, Phoenix, AZ 85034, États-Unis —{" "}
                <a href="https://www.namecheap.com/support/" target="_blank" rel="noreferrer">
                  namecheap.com
                </a>
              </li>
              <li>
                <strong>Plateforme d&apos;hébergement :</strong> Vercel Inc., 440 N Barranca Ave
                #4133, Covina, CA 91723, États-Unis —{" "}
                <a href="https://vercel.com" target="_blank" rel="noreferrer">
                  vercel.com
                </a>
              </li>
            </ul>
          </article>

          <article className="legal-card">
            <h2>3. Nature des prestations et absence de promesse de résultat</h2>
            <p>
              {siteConfig.legalName} propose des services d&apos;accompagnement, de conseil, de
              préparation de dossiers et d&apos;orientation dans les domaines de la vente de
              matériaux de construction, de la plomberie, du forage de puits et de
              l&apos;aménagement, de l&apos;auto-école, du placement de personnel, des cours de
              langues, ainsi que de l&apos;immigration et du voyage.
            </p>
            <p>
              Les informations publiées sur ce site ont un caractère indicatif et ne constituent
              en aucun cas une promesse ou une garantie de résultat, notamment s&apos;agissant de
              décisions prises par des autorités administratives, consulaires, académiques ou
              tierces.
            </p>
          </article>

          <article className="legal-card">
            <h2>4. Propriété intellectuelle</h2>
            <p>
              L&apos;ensemble des contenus présents sur ce site (textes, visuels, logos, structure
              et éléments graphiques) est la propriété exclusive de {siteConfig.legalName} ou fait
              l&apos;objet d&apos;une autorisation d&apos;utilisation. Toute reproduction ou
              diffusion sans autorisation préalable est interdite.
            </p>
          </article>

          <article className="legal-card">
            <h2>5. Données personnelles et contact</h2>
            <p>
              Pour en savoir plus sur la gestion de vos données personnelles lors de vos demandes
              d&apos;information ou de rendez-vous, consultez notre{" "}
              <Link href="/confidentialite">politique de confidentialité</Link>.
            </p>
          </article>
        </div>
      </section>
    </>
  );
}
