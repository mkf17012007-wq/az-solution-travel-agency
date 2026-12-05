import Image from "next/image";
import Link from "next/link";
import { services } from "@/content/home";
import type { ServicePageData } from "@/content/services";
import type { FormMode } from "@/lib/contactSchema";
import { ContactDialog } from "../contact/ContactDialog";
import { InquiryForm } from "../contact/InquiryForm";
import { ArrowRightIcon, CheckIcon } from "../icons";
import { SectionHeading } from "../SectionHeading";
import { ServiceCta } from "./ServiceCta";

type ServiceLayoutProps = {
  page: ServicePageData;
};

const dedicatedFormConfig: Partial<
  Record<
    string,
    {
      mode: FormMode;
      eyebrow: string;
      title: string;
      lead: string;
      submitLabel: string;
    }
  >
> = {
  "cours-de-langues": {
    mode: "cours-de-langues",
    eyebrow: "Inscription",
    title: "Demander une inscription aux cours de langues",
    lead: "Indiquez la langue souhaitée, votre niveau actuel et vos disponibilités pour recevoir notre programme.",
    submitLabel: "Envoyer ma demande d'inscription"
  },
  placement: {
    mode: "placement",
    eyebrow: "Candidature ou recrutement",
    title: "Déposer une candidature ou un besoin en personnel",
    lead: "Que vous soyez candidat ou entreprise, décrivez le profil recherché pour une mise en relation ciblée.",
    submitLabel: "Transmettre ma demande de placement"
  },
  "plomberie-puits-amenagement": {
    mode: "plomberie-puits-amenagement",
    eyebrow: "Devis plomberie & travaux",
    title: "Demander un devis plomberie, forage ou aménagement",
    lead: "Précisez la nature du projet et la localisation du site pour planifier une visite technique et un devis.",
    submitLabel: "Demander mon devis"
  },
  "materiaux-de-construction": {
    mode: "materiaux-de-construction",
    eyebrow: "Devis matériaux",
    title: "Demander un devis pour vos matériaux",
    lead: "Précisez les matériaux, les quantités et le lieu de livraison pour recevoir notre programme.",
    submitLabel: "Demander mon devis matériaux"
  },
  "auto-ecole": {
    mode: "auto-ecole",
    eyebrow: "Inscription",
    title: "S'inscrire à l'auto-école",
    lead: "Indiquez la formule souhaitée et vos disponibilités pour une inscription.",
    submitLabel: "Envoyer ma demande d'inscription"
  },
  immigration: {
    mode: "immigration",
    eyebrow: "Projet d'immigration",
    title: "Préparer votre projet d'immigration ou de voyage",
    lead: "Précisez votre destination, le type de visa et votre calendrier...",
    submitLabel: "Transmettre mon projet"
  }
};

export function ServiceLayout({ page }: ServiceLayoutProps) {
  const related = services.filter((service) => service.slug !== page.slug);
  const dedicatedForm = dedicatedFormConfig[page.slug];
  const formServiceSlug =
    page.parent?.href === "/services/immigration" ? "immigration" : page.slug;

  return (
    <>
      <section className="service-hero">
        <div className="container service-hero__inner">
          <div className="service-hero__content">
            <nav className="breadcrumb" aria-label="Fil d'Ariane">
              <Link href="/">Accueil</Link>
              <span aria-hidden="true">/</span>
              <Link href="/#services">Services</Link>
              {page.parent && (
                <>
                  <span aria-hidden="true">/</span>
                  <Link href={page.parent.href}>{page.parent.title}</Link>
                </>
              )}
              <span aria-hidden="true">/</span>
              <span aria-current="page">{page.title}</span>
            </nav>
            <span className="eyebrow">{page.eyebrow}</span>
            <h1>{page.title}</h1>
            <p className="service-hero__lead">{page.lead}</p>
            <div className="service-hero__actions">
              <ContactDialog
                buttonClassName="btn btn--primary btn--lg"
                buttonLabel="Demander une évaluation"
                defaultServices={[formServiceSlug]}
              />
              <Link className="btn btn--ghost btn--lg" href="/contact">
                Nous contacter
              </Link>
            </div>
          </div>
          <div className="service-hero__media">
            <Image
              src={page.image}
              alt={`Illustration du service ${page.title}`}
              fill
              priority
              sizes="(max-width: 900px) 100vw, 45vw"
              className="service-hero__image"
            />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading
            align="left"
            eyebrow="Notre accompagnement"
            title="Comment nous vous accompagnons"
            lead={page.intro}
          />
          <div className="service-blocks">
            {page.blocks.map((block) => (
              <article className="service-block" key={block.title}>
                <h3>{block.title}</h3>
                <p>{block.text}</p>
                <ul className="check-list" role="list">
                  {block.points.map((point) => (
                    <li key={point}>
                      <CheckIcon size={17} />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--muted">
        <div className="container service-highlights">
          <div>
            <span className="eyebrow">Ce qui nous guide</span>
            <h2 className="section-title">Un cadre clair, avant tout engagement</h2>
          </div>
          <ul className="check-list check-list--large" role="list">
            {page.highlights.map((highlight) => (
              <li key={highlight}>
                <CheckIcon size={18} />
                <span>{highlight}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {page.faqs && (
        <section className="section" id="faqs">
          <div className="container">
            <SectionHeading
              align="left"
              eyebrow="Questions fréquentes"
              title="Nos réponses aux questions les plus posées"
            />
            <div className="faqs">
              {page.faqs.map((faq) => (
                <div className="faq-item" key={faq.question}>
                  <details>
                    <summary>{faq.question}</summary>
                    <p>{faq.answer}</p>
                  </details>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {page.faqs && (
        <script
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "FAQPage",
              mainEntity: page.faqs.map((faq) => ({
                "@type": "Question",
                name: faq.question,
                acceptedAnswer: {
                  "@type": "Answer",
                  text: faq.answer
                }
              }))
            }, null, 2)
          }}
          type="application/ld+json"
        />
      )}

      {page.subServices && (
        <section className="section">
          <div className="container">
            <SectionHeading
              align="left"
              eyebrow="Nos accompagnements"
              title="Les demandes les plus fréquentes"
            />
            <div className="subservices">
              {page.subServices.map((subService) => (
                <Link className="subservice-card" href={subService.href} key={subService.href}>
                  <h3>{subService.title}</h3>
                  <p>{subService.description}</p>
                  <span className="subservice-card__link">
                    En savoir plus
                    <ArrowRightIcon size={16} />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="section section--muted">
        <div className="container">
          <SectionHeading
            align="left"
            eyebrow="Découvrir aussi"
            title="Nos autres services"
          />
          <div className="related-services">
            {related.map((service) => (
              <Link className="related-service" href={service.href} key={service.slug}>
                <span>{service.title}</span>
                <ArrowRightIcon size={16} />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {dedicatedForm && (
        <section className="section" id="formulaire-dedie">
          <div className="container dedicated-form-section">
            <SectionHeading
              align="left"
              eyebrow={dedicatedForm.eyebrow}
              title={dedicatedForm.title}
              lead={dedicatedForm.lead}
            />
            <InquiryForm
              mode={dedicatedForm.mode}
              defaultServices={[formServiceSlug]}
              submitLabel={dedicatedForm.submitLabel}
            />
          </div>
        </section>
      )}

      <ServiceCta title={page.title} slug={formServiceSlug} />
    </>
  );
}
