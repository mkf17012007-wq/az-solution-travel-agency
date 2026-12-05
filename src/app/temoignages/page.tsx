import type { Metadata } from "next";
import { ContactCta } from "@/components/home/ContactCta";
import { PageHero } from "@/components/PageHero";
import { TestimonialsFilterable } from "@/components/testimonials/TestimonialsFilterable";
import { testimonials } from "@/content/home";
import { testimonialMedia } from "@/content/pages";
import { getStreamingVideos } from "@/lib/analyticsStore";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Témoignages à Douala & Yaoundé | AZ Solution",
  description:
    "Découvrez les retours des clients accompagnés par AZ Solution, en texte, en photo et en vidéo. Retours sur les matériaux, la plomberie et le forage, les cours de langues, l'immigration et bien plus.",
  alternates: { canonical: "/temoignages" }
};

export default async function TestimonialsPage() {
  const adminVideos = await getStreamingVideos();

  const combinedMedia = [
    ...adminVideos.map((video) => ({
      id: video.id,
      name: video.name,
      service: video.service,
      serviceSlug: video.serviceSlug,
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

      <TestimonialsFilterable items={testimonials} media={combinedMedia} />

      <ContactCta />
    </>
  );
}
