import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { ContactCta } from "@/components/home/ContactCta";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/SectionHeading";
import { TestimonialsFilterable } from "@/components/testimonials/TestimonialsFilterable";
import { testimonials } from "@/content/home";
import { testimonialMedia } from "@/content/pages";
import { getStreamingVideos } from "@/lib/analyticsStore";
import { parseVideoEmbed } from "@/lib/videoEmbed";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Témoignages",
  description:
    "Découvrez les retours des clients accompagnés par AZ Solution, en texte, en photo et en vidéo streaming.",
  alternates: { canonical: "/temoignages" }
};

export default async function TestimonialsPage() {
  const adminVideos = await getStreamingVideos();

  const combinedMedia = [
    ...adminVideos.map((video) => ({
      id: video.id,
      name: video.name,
      service: video.service,
      quote: video.quote,
      photoSrc: "",
      videoSrc: "",
      videoUrl: video.videoUrl
    })),
    ...testimonialMedia.filter(
      (item) => item.photoSrc || item.videoSrc || item.videoUrl
    )
  ];

  return (
    <>
      <PageHero
        eyebrow="Témoignages"
        title="Ils ont fait confiance à AZ Solution"
        lead="Des retours sincères, recueillis auprès de personnes et de familles accompagnées dans leurs démarches."
      />

      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="Leurs mots"
            title="Des expériences partagées"
            lead="Chaque projet est différent. Filtrez par service pour consulter les retours correspondants."
          />
          <TestimonialsFilterable items={testimonials} />
        </div>
      </section>

      <section className="section section--muted">
        <div className="container">
          <SectionHeading
            eyebrow="Témoignages en vidéo & image"
            title="Vidéos en streaming depuis nos réseaux"
            lead="Pour garder le site rapide et léger, nos témoignages vidéo publiés sur les réseaux sociaux sont lus en streaming."
          />

          {combinedMedia.length > 0 ? (
            <div className="testimonial-media-grid">
              {combinedMedia.map((item) => {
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
            <div className="testimonials-empty">
              <p>
                Aucune vidéo publiée pour le moment. Vous pouvez ajouter des liens YouTube,
                Facebook, TikTok ou Instagram depuis l&apos;espace d&apos;administration.
              </p>
            </div>
          )}

          <div className="testimonial-share">
            <p>Vous avez été accompagné par AZ Solution ? Partagez votre expérience.</p>
            <a className="btn btn--primary" href="/contact">
              Partager mon témoignage
            </a>
          </div>
        </div>
      </section>

      <ContactCta />
    </>
  );
}
