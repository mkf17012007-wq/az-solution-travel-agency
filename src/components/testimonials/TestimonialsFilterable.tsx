"use client";

import { useState } from "react";
import { services, type Testimonial } from "@/content/home";
import { StarIcon } from "../icons";

type TestimonialsFilterableProps = {
  items: Testimonial[];
};

export function TestimonialsFilterable({ items }: TestimonialsFilterableProps) {
  const [activeService, setActiveService] = useState<string>("all");

  const filteredItems =
    activeService === "all"
      ? items
      : items.filter((item) => item.serviceSlug === activeService);

  return (
    <>
      <div className="testimonial-filters" role="group" aria-label="Filtrer par service">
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
              <div className="testimonial__stars" aria-label="Note : 5 sur 5">
                {Array.from({ length: 5 }).map((_, index) => (
                  <StarIcon key={index} size={16} />
                ))}
              </div>
              <blockquote>{testimonial.quote}</blockquote>
              <figcaption>
                <span className="testimonial__name">{testimonial.name}</span>
                <span className="testimonial__service">{testimonial.service}</span>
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
    </>
  );
}
