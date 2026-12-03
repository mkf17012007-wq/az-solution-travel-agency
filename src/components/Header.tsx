"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { siteConfig } from "@/config/site";
import { sendGAEvent } from "@next/third-parties/google";
import { navLinks } from "@/content/home";
import {
  ArrowRightIcon,
  CloseIcon,
  MenuIcon,
  WhatsAppIcon
} from "./icons";

export function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const close = () => setOpen(false);
  const linkHref = (href: string) => {
    if (href.startsWith("#")) {
      return pathname === "/" ? href : `/${href}`;
    }
    return href;
  };

  return (
    <header className="site-header" id="top">
      <div className="header-main">
        <div className="container header-main__inner">
          <a className="brand" href={linkHref("#top")} aria-label={`${siteConfig.legalName} — accueil`}>
            <Image
              className="brand__logo"
              src={siteConfig.headerLogo}
              alt={siteConfig.legalName}
              width={68}
              height={68}
              priority
            />
            <span className="brand__text">
              <strong>{siteConfig.legalName}</strong>
            </span>
          </a>

          <nav className="nav nav--desktop" aria-label="Navigation principale">
            {navLinks.map((link) => (
              <a key={link.href} className="nav__link" href={linkHref(link.href)}>
                {link.label}
              </a>
            ))}
          </nav>

          <div className="header-actions">
            <a className="btn btn--primary btn--sm header-cta" href="/contact">
              Prendre contact
              <ArrowRightIcon size={16} />
            </a>
            <button
              type="button"
              className="nav-toggle"
              aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((value) => !value)}
            >
              {open ? <CloseIcon size={24} /> : <MenuIcon size={24} />}
            </button>
          </div>
        </div>
      </div>

      <div
        id="mobile-menu"
        className={`mobile-menu${open ? " is-open" : ""}`}
        hidden={!open}
      >
        <nav className="mobile-menu__links" aria-label="Navigation mobile">
          {navLinks.map((link) => (
            <a
              key={link.href}
              className="mobile-menu__link"
              href={linkHref(link.href)}
              onClick={close}
            >
              {link.label}
            </a>
          ))}
        </nav>
        <div className="mobile-menu__actions">
          <a className="btn btn--primary btn--block" href="/contact" onClick={close}>
            Prendre contact
          </a>
<a
              className="btn btn--whatsapp btn--block"
              href={`https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(siteConfig.whatsappMessage)}`}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => {
                sendGAEvent("event", "clic_whatsapp", { page: "accueil" });
                close();
              }}
            >
            <WhatsAppIcon size={18} />
            WhatsApp
          </a>
        </div>
      </div>
    </header>
  );
}
