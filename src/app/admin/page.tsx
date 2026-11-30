import type { Metadata } from "next";
import { AdminDashboard, AdminLoginForm } from "@/components/admin/AdminClient";
import { PageHero } from "@/components/PageHero";
import { siteConfig } from "@/config/site";
import { founderProfile, teamImageSrc } from "@/content/pages";
import { isAdminAuthenticated, isAdminConfigured } from "@/lib/adminAuth";
import { getAdminDashboardData } from "@/lib/analyticsStore";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Administration",
  robots: { index: false, follow: false }
};

export default async function AdminPage() {
  const configured = isAdminConfigured();
  const authenticated = await isAdminAuthenticated();

  if (!authenticated) {
    return (
      <>
        <PageHero
          eyebrow="Espace privé"
          title="Administration AZ Solution"
          lead="Suivi des visites, analyse des services demandés et publication des vidéos streaming."
        />
        <section className="section">
          <div className="container">
            <AdminLoginForm configured={configured} />
          </div>
        </section>
      </>
    );
  }

  const data = await getAdminDashboardData();
  const smtpConfigured = Boolean(
    process.env.SMTP_HOST?.trim() &&
      process.env.SMTP_USER?.trim() &&
      process.env.SMTP_PASS?.trim()
  );
  const turnstileConfigured = Boolean(
    process.env.TURNSTILE_SECRET?.trim() &&
      process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY?.trim()
  );

  return (
    <>
      <PageHero
        eyebrow="Espace privé"
        title="Administration AZ Solution"
        lead="Suivi des visites, analyse des services demandés et publication des vidéos streaming."
      />
      <section className="section">
        <div className="container">
          <AdminDashboard
            data={data}
            status={{
              smtpConfigured,
              turnstileConfigured,
              founderPhotoSet: Boolean(founderProfile.photoSrc),
              teamPhotoSet: Boolean(teamImageSrc),
              whatsappDisplay: siteConfig.phoneDisplay
            }}
          />
        </div>
      </section>
    </>
  );
}
