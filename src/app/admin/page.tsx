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

  let data: Awaited<ReturnType<typeof getAdminDashboardData>> | null = null;
  let dataErrorCode = "";

  try {
    data = await getAdminDashboardData();
  } catch (error) {
    dataErrorCode =
      (error as { code?: string })?.code ??
      (error as { message?: string })?.message ??
      "inconnue";
    console.error("[AZ Solution] Lecture base admin impossible :", dataErrorCode);
  }

  if (!data) {
    return (
      <>
        <PageHero
          eyebrow="Espace privé"
          title="Administration AZ Solution"
          lead="La base de données n'est pas joignable pour le moment."
        />
        <section className="section">
          <div className="container">
            <div className="card" role="alert">
              <h2 className="h3">Base de données indisponible</h2>
              <p>
                La connexion à la base (PostgreSQL) a échoué. Vérifiez la variable
                d&apos;environnement <code>DATABASE_URL</code> sur Vercel : elle doit
                utiliser l&apos;hôte du <strong>pooler</strong> Supabase (
                <code>...pooler.supabase.com</code>) et se terminer par{" "}
                <code>?sslmode=require</code>.
              </p>
              <p>
                Code technique : <code>{dataErrorCode}</code>
              </p>
            </div>
          </div>
        </section>
      </>
    );
  }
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
