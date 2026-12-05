"use client";

import { useState, type CSSProperties } from "react";
import Link from "next/link";
import { SectionHeading } from "@/components/SectionHeading";
import { services, type Testimonial } from "@/content/home";
import type { TestimonialMedia } from "@/content/pages";
import { parseVideoEmbed } from "@/lib/videoEmbed";
import { StarIcon } from "../icons";

type TestimonialsFilterableProps = {
  items: Testimonial[];
  media: TestimonialMedia[];
};

export function TestimonialsFilterable({
  items,
  media
}: TestimonialsFilterableProps) {
  const [activeService, setActiveService] = useState<string>("all");

  const matchesService = (serviceSlug: string) =>
    activeService === "all" || serviceSlug === activeService;

  const filteredItems = items.filter((item) => matchesService(item.serviceSlug));
  const filteredMedia = media.filter((item) => matchesService(item.serviceSlug));

  return (
    <>
      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="Leurs mots"
            title="Des expériences partagées"
            lead="Filtrez par service pour consulter les retours écrits et vidéo correspondants."
          />

          <div
            className="testimonial-filters"
            role="group"
            aria-label="Filtrer les témoignages et les vidéos par service"
          >
            <button
              type="button"
              className={`filter-pill${activeService === "all" ? " is-active" : ""}`}
              aria-pressed={activeService === "all"}
              onClick={() => setActiveService("all")}
            >
              Tous les services
            </button>
            {services.map((service) => (
              <button
                key={service.slug}
                type="button"
                className={`filter-pill${activeService === service.slug ? " is-active" : ""}`}
                aria-pressed={activeService === service.slug}
                onClick={() => setActiveService(service.slug)}
              >
                {service.title}
              </button>
            ))}
          </div>

          {filteredItems.length > 0 ? (
            <div className="testimonials">
              {filteredItems.map((testimonial) => (
                <figure className="testimonial" key={testimonial.name}>
                  <div className="testimonial__stars" role="img" aria-label="Note : 5 sur 5">
                    {Array.from({ length: 5 }).map((_, index) => (
                      <StarIcon key={index} size={16} />
                    ))}
                  </div>
                  <blockquote>{testimonial.quote}</blockquote>
                  <figcaption>
                    <span className="testimonial__name">{testimonial.name}</span>
                    <span className="testimonial__service">
                      {testimonial.service}
                    </span>
                  </figcaption>
                </figure>
              ))}
            </div>
          ) : (
            <div className="testimonials-empty" role="status">
              <p>Aucun témoignage publié pour ce service pour le moment.</p>
              <button
                type="button"
                className="btn btn--ghost btn--sm"
                onClick={() => setActiveService("all")}
              >
                Voir tous les témoignages
              </button>
            </div>
          )}
        </div>
      </section>

      <section className="section section--muted">
        <div className="container">
          <SectionHeading
            eyebrow="Témoignages en vidéo & image"
            title="Vidéos en streaming depuis nos réseaux"
            lead="Pour garder le site rapide et léger, nos témoignages vidéo publiés sur les réseaux sociaux sont lus en streaming."
          />

          {filteredMedia.length > 0 ? (
            <div className="testimonial-media-grid">
              {filteredMedia.map((item) => {
                const embed = item.videoUrl ? parseVideoEmbed(item.videoUrl) : null;
                return (
                  <article className="testimonial-media" key={item.id}>
                    {embed ? (
                      embed.kind === "iframe" ? (
                        <div className="testimonial-media__embed">
                          <iframe
                            src={embed.embedUrl}
                            title={`Témoignage vidéo de ${item.name} (${embed.platform})`}
                            loading="lazy"
                            allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                            allowFullScreen
                            referrerPolicy="strict-origin-when-cross-origin"
                          />
                        </div>
                      ) : (
                        <video
                          className="testimonial-media__video"
                          src={embed.embedUrl}
                          controls
                          preload="none"
                          aria-label={`Témoignage vidéo de ${item.name}`}
                        />
                      )
                    ) : item.videoSrc ? (
                      <video
                        className="testimonial-media__video"
                        src={item.videoSrc}
                        controls
                        preload="none"
                        aria-label={`Témoignage vidéo de ${item.name}`}
                      />
                    ) : (
                      <div className="testimonial-media__placeholder">
                        <span>Photo de {item.name}</span>
                      </div>
                    )}

                    <div className="testimonial-media__body">
                      <div className="testimonial-media__head">
                        <h3>{item.name}</h3>
                        {embed && (
                          <span className="testimonial-media__platform">
                            {embed.platform}
                          </span>
                        )}
                      </div>
                      <span className="testimonial__service">{item.service}</span>
                      <p>{item.quote}</p>
                      {embed && (
                        <a
                          className="testimonial-media__ext"
                          href={embed.originalUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          Ouvrir sur {embed.platform}
                        </a>
                      )}
                      {item.photoSrc && (
                        <div
                          className="testimonial-media__photo"
                          role="img"
                          aria-label={`Photo de ${item.name}`}
                          style={{ "--img": `url(${item.photoSrc})` } as CSSProperties}
                        />
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="testimonials-empty" role="status">
              <p>
                {activeService === "all"
                  ? "Aucune vidéo publiée pour le moment. Vous pouvez ajouter des liens YouTube, Facebook, TikTok ou Instagram depuis l'espace d'administration."
                  : "Aucune vidéo publiée pour ce service pour le moment."}
              </p>
              {activeService !== "all" && (
                <button
                  type="button"
                  className="btn btn--ghost btn--sm"
                  onClick={() => setActiveService("all")}
                >
                  Voir toutes les vidéos
                </button>
              )}
            </div>
          )}

          <div className="testimonial-share">
            <p>Vous avez été accompagné par AZ Solution ? Partagez votre expérience.</p>
            <Link className="btn btn--primary" href="/contact">
              Partager mon témoignage
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
