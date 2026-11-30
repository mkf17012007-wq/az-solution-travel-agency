"use client";

import type { FormEvent } from "react";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { services } from "@/content/home";
import type { StreamingVideoItem } from "@/lib/analyticsStore";

type DashboardProps = {
  data: {
    totals: {
      pageViews: number;
      uniqueVisitors: number;
      whatsappClicks: number;
      inquiries: number;
    };
    mostRequestedService: { slug: string; title: string; count: number } | null;
    rankedServices: Array<{ slug: string; title: string; count: number }>;
    totalServiceRequests: number;
    rankedCities: Array<{ city: string; count: number }>;
    topPages: Array<{ path: string; views: number }>;
    last7Days: Array<{ date: string; views: number; whatsapp: number }>;
    recentInquiries: Array<{
      id: string;
      createdAt: string;
      mode: string;
      name: string;
      phone: string;
      city: string;
      serviceTitles: string[];
      slot: string;
    }>;
    streamingVideos: StreamingVideoItem[];
  };
  status: {
    smtpConfigured: boolean;
    turnstileConfigured: boolean;
    founderPhotoSet: boolean;
    teamPhotoSet: boolean;
    whatsappDisplay: string;
  };
};

export function AdminLoginForm({ configured }: { configured: boolean }) {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    setLoading(true);
    try {
      const response = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password })
      });
      const payload = (await response.json()) as { ok?: boolean; error?: string };
      if (!response.ok || !payload.ok) {
        setError(payload.error || "Connexion refusée.");
        return;
      }
      router.refresh();
    } catch {
      setError("Impossible de vérifier le mot de passe.");
    } finally {
      setLoading(false);
    }
  };

  if (!configured) {
    return (
      <div className="admin-card admin-login">
        <h2>Configuration requise</h2>
        <p>
          Ajoutez <code>ADMIN_PASSWORD=votre_mot_de_passe</code> dans votre fichier{" "}
          <code>.env.local</code> (ou les variables d&apos;environnement du serveur), puis
          redémarrez l&apos;application pour activer la connexion administrateur.
        </p>
      </div>
    );
  }

  return (
    <form className="admin-card admin-login" onSubmit={handleSubmit}>
      <h2>Connexion administrateur</h2>
      <p>Accédez aux statistiques de visites, aux demandes clients et aux vidéos streaming.</p>
      <label>
        Mot de passe administrateur
        <input
          type="password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          required
          autoFocus
        />
      </label>
      {error && (
        <p className="contact-form__error" role="alert">
          {error}
        </p>
      )}
      <button className="btn btn--primary" type="submit" disabled={loading}>
        {loading ? "Connexion..." : "Se connecter"}
      </button>
    </form>
  );
}

export function AdminDashboard({ data, status }: DashboardProps) {
  const router = useRouter();
  const [videos, setVideos] = useState<StreamingVideoItem[]>(data.streamingVideos);
  const [videoName, setVideoName] = useState("");
  const [videoService, setVideoService] = useState(services[0]?.slug ?? "immigration");
  const [videoUrl, setVideoUrl] = useState("");
  const [videoQuote, setVideoQuote] = useState("");
  const [videoError, setVideoError] = useState("");
  const [videoSuccess, setVideoSuccess] = useState("");
  const [savingVideo, setSavingVideo] = useState(false);

  const maxServiceCount = Math.max(
    1,
    ...data.rankedServices.map((item) => item.count)
  );
  const maxPageViews = Math.max(1, ...data.topPages.map((item) => item.views));

  const handleLogout = async () => {
    await fetch("/api/admin/logout", { method: "POST" });
    router.refresh();
  };

  const handleAddVideo = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setVideoError("");
    setVideoSuccess("");
    setSavingVideo(true);

    try {
      const response = await fetch("/api/admin/videos", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: videoName,
          serviceSlug: videoService,
          videoUrl,
          quote: videoQuote
        })
      });
      const payload = (await response.json()) as {
        ok?: boolean;
        error?: string;
        item?: StreamingVideoItem;
      };
      if (!response.ok || !payload.ok || !payload.item) {
        setVideoError(payload.error || "Impossible d'ajouter la vidéo.");
        return;
      }

      setVideos((prev) => [payload.item!, ...prev]);
      setVideoName("");
      setVideoUrl("");
      setVideoQuote("");
      setVideoSuccess("Vidéo ajoutée en streaming sur la page Témoignages.");
      router.refresh();
    } catch {
      setVideoError("Erreur réseau lors de l'enregistrement.");
    } finally {
      setSavingVideo(false);
    }
  };

  const handleDeleteVideo = async (id: string) => {
    const response = await fetch(`/api/admin/videos?id=${encodeURIComponent(id)}`, {
      method: "DELETE"
    });
    if (response.ok) {
      setVideos((prev) => prev.filter((item) => item.id !== id));
      router.refresh();
    }
  };

  return (
    <div className="admin-shell">
      <div className="admin-toolbar">
        <div>
          <span className="eyebrow">Tableau de bord</span>
          <h2>Analyse &amp; gestion du site</h2>
        </div>
        <div className="admin-toolbar__actions">
          <Link className="btn btn--ghost btn--sm" href="/temoignages">
            Voir les témoignages
          </Link>
          <button
            className="btn btn--ghost btn--sm"
            type="button"
            onClick={() => router.refresh()}
          >
            Actualiser
          </button>
          <button className="btn btn--primary btn--sm" type="button" onClick={handleLogout}>
            Déconnexion
          </button>
        </div>
      </div>

      {/* KPIs */}
      <div className="admin-kpis">
        <article className="admin-kpi">
          <span>Pages vues</span>
          <strong>{data.totals.pageViews}</strong>
          <small>{data.totals.uniqueVisitors} visiteur(s) unique(s)</small>
        </article>
        <article className="admin-kpi">
          <span>Demandes formulaires</span>
          <strong>{data.totals.inquiries}</strong>
          <small>Fiches qualifiées avec ville</small>
        </article>
        <article className="admin-kpi">
          <span>Clics WhatsApp</span>
          <strong>{data.totals.whatsappClicks}</strong>
          <small>Tous boutons confondus</small>
        </article>
        <article className="admin-kpi admin-kpi--highlight">
          <span>Service le plus demandé</span>
          <strong>
            {data.mostRequestedService ? data.mostRequestedService.title : "En attente"}
          </strong>
          <small>
            {data.mostRequestedService
              ? `${data.mostRequestedService.count} demande(s)`
              : "Aucune demande enregistrée"}
          </small>
        </article>
      </div>

      {/* Charts grid */}
      <div className="admin-grid">
        <section className="admin-card">
          <h3>Classement des services demandés</h3>
          <div className="admin-bars">
            {data.rankedServices.map((service) => {
              const pct =
                data.totalServiceRequests > 0
                  ? Math.round((service.count / data.totalServiceRequests) * 100)
                  : 0;
              const width = Math.round((service.count / maxServiceCount) * 100);
              return (
                <div className="admin-bar-row" key={service.slug}>
                  <div className="admin-bar-row__meta">
                    <span>{service.title}</span>
                    <strong>
                      {service.count} ({pct}%)
                    </strong>
                  </div>
                  <div className="admin-bar-track">
                    <div
                      className="admin-bar-fill"
                      style={{ width: `${width}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <section className="admin-card">
          <h3>Répartition par bureau / ville</h3>
          {data.rankedCities.length > 0 ? (
            <ul className="admin-list" role="list">
              {data.rankedCities.map((item) => (
                <li key={item.city}>
                  <span>{item.city}</span>
                  <strong>{item.count} demande(s)</strong>
                </li>
              ))}
            </ul>
          ) : (
            <p className="admin-empty">Aucune répartition ville enregistrée pour le moment.</p>
          )}

          <h3 className="admin-subtitle">Pages les plus visitées</h3>
          {data.topPages.length > 0 ? (
            <div className="admin-bars">
              {data.topPages.map((page) => (
                <div className="admin-bar-row" key={page.path}>
                  <div className="admin-bar-row__meta">
                    <span>{page.path}</span>
                    <strong>{page.views} vue(s)</strong>
                  </div>
                  <div className="admin-bar-track">
                    <div
                      className="admin-bar-fill admin-bar-fill--accent"
                      style={{
                        width: `${Math.round((page.views / maxPageViews) * 100)}%`
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="admin-empty">Naviguez sur le site pour voir les pages les plus vues.</p>
          )}
        </section>
      </div>

      {/* 7-day trend & system status */}
      <div className="admin-grid">
        <section className="admin-card">
          <h3>Activité des 7 derniers jours</h3>
          <div className="admin-days">
            {data.last7Days.map((day) => (
              <div className="admin-day" key={day.date}>
                <span>{day.date.slice(5)}</span>
                <strong>{day.views} vues</strong>
                <small>{day.whatsapp} WA</small>
              </div>
            ))}
          </div>
        </section>

        <section className="admin-card">
          <h3>État technique &amp; médias</h3>
          <ul className="admin-list" role="list">
            <li>
              <span>WhatsApp commercial</span>
              <strong>{status.whatsappDisplay}</strong>
            </li>
            <li>
              <span>Envoi e-mail SMTP</span>
              <strong>{status.smtpConfigured ? "Actif" : "À configurer (.env)"}</strong>
            </li>
            <li>
              <span>Anti-spam Turnstile</span>
              <strong>{status.turnstileConfigured ? "Actif" : "Optionnel (non configuré)"}</strong>
            </li>
            <li>
              <span>Photo du PDG (/a-propos)</span>
              <strong>{status.founderPhotoSet ? "En ligne" : "À ajouter (src/content/pages.ts)"}</strong>
            </li>
            <li>
              <span>Photo de l&apos;équipe</span>
              <strong>{status.teamPhotoSet ? "En ligne" : "À ajouter (src/content/pages.ts)"}</strong>
            </li>
          </ul>
        </section>
      </div>

      {/* Streaming videos manager */}
      <section className="admin-card" id="videos">
        <h3>Vidéos en streaming (réseaux sociaux)</h3>
        <p className="admin-lead">
          Collez le lien d&apos;une vidéo publiée sur YouTube, Facebook, TikTok, Instagram ou
          Vimeo. Elle sera diffusée en streaming sur <Link href="/temoignages">/temoignages</Link>{" "}
          sans alourdir votre hébergement.
        </p>

        <form className="admin-video-form" onSubmit={handleAddVideo}>
          <div className="contact-form__row">
            <label>
              Nom du client / Titre *
              <input
                type="text"
                value={videoName}
                onChange={(event) => setVideoName(event.target.value)}
                placeholder="Ex. : Brice M. — Visa Canada"
                required
              />
            </label>
            <label>
              Service concerné *
              <select
                value={videoService}
                onChange={(event) => setVideoService(event.target.value)}
              >
                {services.map((service) => (
                  <option key={service.slug} value={service.slug}>
                    {service.title}
                  </option>
                ))}
              </select>
            </label>
          </div>
          <label>
            Lien de la vidéo (YouTube, Facebook, Instagram, TikTok, Vimeo ou .mp4) *
            <input
              type="url"
              value={videoUrl}
              onChange={(event) => setVideoUrl(event.target.value)}
              placeholder="https://www.facebook.com/... ou https://youtu.be/..."
              required
            />
          </label>
          <label>
            Citation / description courte
            <textarea
              rows={2}
              value={videoQuote}
              onChange={(event) => setVideoQuote(event.target.value)}
              placeholder="Court témoignage affiché sous la vidéo..."
            />
          </label>
          {videoError && (
            <p className="contact-form__error" role="alert">
              {videoError}
            </p>
          )}
          {videoSuccess && <p className="admin-success">{videoSuccess}</p>}
          <div>
            <button className="btn btn--primary" type="submit" disabled={savingVideo}>
              {savingVideo ? "Ajout en cours..." : "Publier la vidéo en streaming"}
            </button>
          </div>
        </form>

        {videos.length > 0 && (
          <div className="admin-video-list">
            {videos.map((video) => (
              <div className="admin-video-item" key={video.id}>
                <div>
                  <strong>{video.name}</strong>{" "}
                  <span className="testimonial-media__platform">{video.platform}</span>
                  <p>
                    {video.service} — <a href={video.videoUrl} target="_blank" rel="noopener noreferrer">{video.videoUrl}</a>
                  </p>
                </div>
                <button
                  type="button"
                  className="btn btn--ghost btn--sm"
                  onClick={() => handleDeleteVideo(video.id)}
                >
                  Supprimer
                </button>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Recent inquiries */}
      <section className="admin-card">
        <h3>Dernières demandes reçues</h3>
        {data.recentInquiries.length > 0 ? (
          <div className="admin-table-wrap">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Client</th>
                  <th>Téléphone</th>
                  <th>Ville / Bureau</th>
                  <th>Service(s)</th>
                  <th>Créneau</th>
                </tr>
              </thead>
              <tbody>
                {data.recentInquiries.map((item) => (
                  <tr key={item.id}>
                    <td>{new Date(item.createdAt).toLocaleString("fr-FR")}</td>
                    <td>{item.name}</td>
                    <td>{item.phone}</td>
                    <td>{item.city || "—"}</td>
                    <td>{item.serviceTitles.join(", ")}</td>
                    <td>{item.slot || "—"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="admin-empty">
            Aucune fiche d&apos;évaluation enregistrée pour le moment.
          </p>
        )}
      </section>
    </div>
  );
}
