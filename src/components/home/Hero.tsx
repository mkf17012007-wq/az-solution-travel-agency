import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { heroChips } from "@/content/home";
import { ContactDialog } from "../contact/ContactDialog";
import { CheckIcon, ShieldIcon } from "../icons";

export function Hero() {
  return (
    <section className="hero">
      <div className="hero__bg">
        {/* Image optimisée automatiquement en WebP/AVIF par Next.js */}
          <Image
            src="/images/hero.webp"
          alt="Chantier de construction avec matériaux AZ Solution au Cameroun"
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
            <ShieldIcon size={15} />
            AZ Solution SARL — depuis {siteConfig.foundedYear}
          </span>

          <h1 className="hero__title">
            Vos projets de construction et d&apos;aménagement{" "}
            <span>en toute confiance.</span>
          </h1>

          <p className="hero__lead">
            Vente de matériaux de construction, plomberie, forage de puits et
            aménagement, auto-école, placement de personnel, cours de langues et
            immigration : AZ Solution vous accompagne de la première démarche
            jusqu&apos;à la réalisation.
          </p>

          <div className="hero__actions">
            <ContactDialog
              buttonClassName="btn btn--primary btn--lg"
              buttonLabel="Demander une évaluation"
            />
            <Link className="btn btn--ghost btn--lg" href="#services">
              Découvrir nos services
            </Link>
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
