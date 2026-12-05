import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { ContactCta } from "@/components/home/ContactCta";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/SectionHeading";
import { siteConfig } from "@/config/site";
import {
  companyDepartments,
  founderProfile,
  teamImageSrc
} from "@/content/pages";
import { steps } from "@/content/home";
import { CheckIcon, ShieldIcon, UsersIcon } from "@/components/icons";

export const metadata: Metadata = {
  title: "À propos d'AZ Solution SARL | Douala & Yaoundé",
  description: `Découvrez l'histoire et la méthode de ${siteConfig.legalName}, à Douala et Yaoundé. AZ Solution accompagne particuliers et entreprises depuis 2022 dans la vente de matériaux, la plomberie, le forage de puits et bien plus encore.`,
  alternates: { canonical: "/a-propos" }
};

export default function AboutPage() {
  const hasTeamImage = Boolean(teamImageSrc);
  const teamImage = hasTeamImage ? `url(${teamImageSrc})` : "none";
  const founderImage = founderProfile.photoSrc
    ? `url(${founderProfile.photoSrc})`
    : "none";

  return (
    <>
      <PageHero
        eyebrow="À propos"
        title="Une équipe à vos côtés, depuis 2022"
        lead="AZ Solution SARL réunit plusieurs expertises autour d'une même idée : rendre les démarches plus simples et le suivi plus humain."
      />

  <section className="section">
    <div className="container about-story">
      <div>
        <span className="eyebrow">Notre histoire</span>
        <h2 className="section-title">Deux villes, une seule ambition</h2>
          <p>
           Fondée en {siteConfig.foundedYear} par M. Wandji Loïck, AZ Solution accompagne les
          particuliers et les entreprises à Douala, Yaoundé et à l&apos;international. Partie
          de la vente de matériaux et de la plomberie, l&apos;entreprise a progressivement
          élargi son offre au forage de puits, à l&apos;aménagement, aux cours de langues,
          au placement de personnel et à l&apos;auto-école, avant d&apos;ajouter
          l&apos;immigration — toujours avec la même exigence dans le suivi des dossiers.
        </p>
        <p>
          Notre organisation interne — accueil, pôle commercial, pôle technique et
          conseillers de suivi — repose sur un principe simple : expliquer clairement,
          vérifier avec soin et rester joignable à chaque étape.
        </p>
      </div>
      <div className="about-map">
        <iframe
          title="Carte Google Maps — AZ Solution Travel Agency"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3980.829!2d11.491429!3d3.8343896!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x108bcf62a2f480cd%3A0xf04539cdd0253c6f!2sAZ%20Solution%20Travel%20Agency!5e0!3m2!1sfr!2scm!4v1700000000000!5m2!1sfr!2scm"
          width="100%"
          height="400"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
    </div>
  </section>

      <section className="section section--muted">
        <div className="container founder-section">
          <div
            className="founder-photo"
            role="img"
            aria-label={
              founderProfile.photoSrc
                ? `${founderProfile.name} — ${founderProfile.role}`
                : "Photo du PDG d'AZ Solution à ajouter"
            }
            style={{ "--img": founderImage } as CSSProperties}
          >
            {!founderProfile.photoSrc && (
              <span>Photo du PDG à ajouter (public/images/pdg-az.jpg)</span>
            )}
          </div>
          <div className="founder-content">
            <span className="eyebrow">Direction</span>
            <h2 className="section-title">{founderProfile.name}</h2>
            <p className="founder-role">{founderProfile.role}</p>
            <blockquote className="founder-quote">« {founderProfile.quote} »</blockquote>
            <p className="founder-bio">{founderProfile.bio}</p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className={`container team-section${hasTeamImage ? "" : " team-section--single"}`}>
          <div>
            <SectionHeading
              align="left"
              eyebrow="Notre équipe"
              title="Des personnes, pas un standard"
              lead="Un interlocuteur dédié vous accompagne et coordonne les intervenants selon votre besoin."
            />
            <div className="team-values">
              <div>
                <UsersIcon size={22} />
                <span>Accompagnement humain</span>
              </div>
              <div>
                <ShieldIcon size={22} />
                <span>Transparence des étapes</span>
              </div>
              <div>
                <CheckIcon size={22} />
                <span>Suivi jusqu&apos;au bout</span>
              </div>
            </div>
          </div>
          {hasTeamImage && (
            <div
              className="team-photo"
              role="img"
              aria-label="L'équipe AZ Solution"
              style={{ "--img": teamImage } as CSSProperties}
            />
          )}
        </div>
      </section>

      <section className="section section--muted">
        <div className="container">
          <SectionHeading
            eyebrow="Organisation"
            title="Nos pôles opérationnels"
            lead="Quatre services coordonnés pour assurer l'accueil, le conseil, la logistique voyage et le suivi de votre dossier."
          />
          <div className="process">
            {companyDepartments.map((dept, index) => (
              <article className="process__step" key={dept.title}>
                <span className="process__num">{String(index + 1).padStart(2, "0")}</span>
                <h3>{dept.title}</h3>
                <p>{dept.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="Notre méthode"
            title="Comment nous traitons un dossier"
            lead="Une organisation claire, pour que vous sachiez toujours où en est votre demande."
          />
          <div className="process">
            {steps.map((step, index) => (
              <article className="process__step" key={step.title}>
                <span className="process__num">{String(index + 1).padStart(2, "0")}</span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <ContactCta />
    </>
  );
}
