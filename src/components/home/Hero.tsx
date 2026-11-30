import Image from "next/image";
import { siteConfig } from "@/config/site";
import { heroChips } from "@/content/home";
import { ContactDialog } from "../contact/ContactDialog";
import { CheckIcon, PlaneIcon } from "../icons";

export function Hero() {
  return (
    <section className="hero">
      <div className="hero__bg" aria-hidden="true">
        {/* Image optimisée automatiquement en WebP/AVIF par Next.js */}
        <Image
          src="/images/hero.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          quality={80}
          className="hero__bg-img"
          style={{ objectFit: "cover", objectPosition: "center" }}
        />
      </div>
      <div className="container hero__inner">
        <div className="hero__content">
          <span className="pill">
            <PlaneIcon size={15} />
            {siteConfig.agencyName} · depuis {siteConfig.foundedYear}
          </span>

          <h1 className="hero__title">
            Réalisez vos projets d&apos;immigration et de voyage{" "}
            <span>en toute confiance.</span>
          </h1>

          <p className="hero__lead">
            Immigration, cours de langues, placement de personnel, immobilier,
            puits et aménagement, auto-école : AZ Solution vous accompagne de la
            première démarche jusqu&apos;à l&apos;installation.
          </p>

          <div className="hero__actions">
            <ContactDialog
              buttonClassName="btn btn--primary btn--lg"
              buttonLabel="Demander une évaluation"
            />
            <a className="btn btn--ghost btn--lg" href="#services">
              Découvrir nos services
            </a>
          </div>

          <ul className="hero__chips">
            {heroChips.map((chip) => (
              <li key={chip}>
                <CheckIcon size={16} />
                {chip}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
