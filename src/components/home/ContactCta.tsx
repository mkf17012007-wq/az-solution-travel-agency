import Link from "next/link";
import { whatsappHref } from "@/config/site";
import { ContactDialog } from "../contact/ContactDialog";
import { WhatsAppIcon } from "../icons";

export function ContactCta() {
  return (
    <section className="cta-band" id="contact">
      <div className="container cta-band__inner">
        <div className="cta-band__text">
          <span className="eyebrow eyebrow--light">Parlons de votre projet</span>
          <h2>Prêt à démarrer ? Nous vous répondons rapidement.</h2>
          <p>
            Remplissez notre fiche d&apos;évaluation en ligne ou retrouvez toutes nos
            coordonnées sur la page contact. Un conseiller vous recontacte pour
            étudier votre situation.
          </p>
        </div>

        <div className="cta-band__actions">
          <ContactDialog
            buttonClassName="btn btn--light btn--lg"
            buttonLabel="Demander une évaluation"
          />
          <a
            className="btn btn--whatsapp btn--lg"
            href={whatsappHref()}
            target="_blank"
            rel="noopener noreferrer"
          >
            <WhatsAppIcon size={18} />
            Discuter sur WhatsApp
          </a>
          <Link className="btn btn--outline-light btn--lg" href="/contact">
            Voir la page contact
          </Link>
        </div>
      </div>
    </section>
  );
}
