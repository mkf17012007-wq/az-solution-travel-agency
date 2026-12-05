import Link from "next/link";
import { whatsappHref } from "@/config/site";
import { ContactDialog } from "../contact/ContactDialog";
import { WhatsAppIcon } from "../icons";

type ServiceCtaProps = {
  title: string;
  slug: string;
};

export function ServiceCta({ title, slug }: ServiceCtaProps) {
  const message = `Bonjour AZ Solution, je souhaite obtenir des informations sur ${title}.`;

  return (
    <section className="cta-band" id="contact">
      <div className="container cta-band__inner">
        <div className="cta-band__text">
          <span className="eyebrow eyebrow--light">Parlons de votre projet</span>
          <h2>Un besoin lié à notre service « {title} » ? Écrivez-nous.</h2>
          <p>
            Indiquez le service souhaité et quelques détails sur votre situation dans
            la fiche d&apos;évaluation, ou retrouvez toutes nos coordonnées sur la page contact.
          </p>
        </div>
        <div className="cta-band__actions">
          <ContactDialog
            buttonClassName="btn btn--light btn--lg"
            buttonLabel="Demander une évaluation"
            defaultServices={[slug]}
          />
          <Link className="btn btn--outline-light btn--lg" href="/contact">
            Voir la page contact
          </Link>
          <a
            className="btn btn--whatsapp btn--lg"
            href={whatsappHref(message)}
            target="_blank"
            rel="noopener noreferrer"
          >
            <WhatsAppIcon size={18} />
            Discuter sur WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
