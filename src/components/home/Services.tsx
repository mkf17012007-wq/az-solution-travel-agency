import Image from "next/image";
import Link from "next/link";
import { services } from "@/content/home";
import { IconByKey } from "../IconByKey";
import { Reveal } from "../Reveal";
import { SectionHeading } from "../SectionHeading";
import { ArrowRightIcon } from "../icons";

export function Services() {
  return (
    <section className="section" id="services">
      <div className="container">
        <SectionHeading
          eyebrow="Nos domaines d'expertise"
          title="Un accompagnement pour chaque projet"
          lead="Six services complémentaires réunis sous un même toit, pour vous simplifier la vie et vous faire gagner du temps."
        />

        <div className="services">
          {services.map((service, index) => (
            <Reveal key={service.slug} delay={index * 90}>
              <article
                className={`service-card${
                  service.featured ? " service-card--featured" : ""
                }`}
              >
                <Link
                  className="service-card__media"
                  href={service.href}
                  aria-label={`Découvrir ${service.title}`}
                >
                  {/* Image optimisée automatiquement en WebP/AVIF par Next.js */}
                  <Image
                    src={`/images/services/${service.slug}.webp`}
                    alt={service.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    quality={75}
                    style={{ objectFit: "cover", objectPosition: "center" }}
                    className="service-card__img"
                  />
                  <span className="service-card__icon">
                    <IconByKey name={service.icon} size={26} />
                  </span>
                  {service.featured && (
                    <span className="service-card__badge">Service phare</span>
                  )}
                </Link>
                <div className="service-card__body">
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                  <Link className="service-card__link" href={service.href}>
                    Découvrir le service
                    <ArrowRightIcon size={16} />
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
