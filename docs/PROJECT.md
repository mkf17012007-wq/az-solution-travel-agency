# AZ Solution SARL — Documentation du projet

## Vue d'ensemble

**Site vitrine officiel d'AZ Solution SARL** — basé à Cameroun (Douala & Yaoundé).

Domaines d'activité :
- Vente de matériaux de construction
- Plomberie, forage de puits & aménagement
- Auto-école
- Placement de personnel
- Cours de langues (français, anglais, allemand, italien)
- Immigration & voyage (visas études, travail, visiteur)

Technologie : **Next.js 16 (App Router, TypeScript)** · CSS sur mesure · Déploiement **Vercel**.

---

## Installation & développement

```bash
# Cloner le projet
git clone <repository-url>
cd www.azsolutionsarl.com

# Installer les dépendances
npm install

# Lancer le serveur de développement
npm run dev

# Build de production
npm run build

# Vérifier le typecheck
npm run typecheck
```

### Variables d'environnement

Copier `.env.example` vers `.env` et remplir les valeurs suivantes :

| Variable | Description | Requise |
|----------|-------------|---------|
| `ADMIN_PASSWORD` | Mot de passe protégeant `/admin` | Oui |
| `ADMIN_SESSION_SECRET` | Secret de session admin | Oui |
| `CONTACT_TO_EMAIL` | Adresse e-mail destinataire des formulaires | Oui |
| `SMTP_HOST` | Serveur SMTP (ex: smtp.gmail.com) | Oui |
| `SMTP_PORT` | Port SMTP (465 ou 587) | Oui |
| `SMTP_USER` | Identifiant SMTP | Oui |
| `SMTP_PASS` | Mot de passe SMTP | Oui |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | Clé publique reCAPTCHA Turnstile | Oui |
| `TURNSTILE_SECRET` | Clé secrète reCAPTCHA Turnstile | Oui |
| `DATABASE_URL` | URL PostgreSQL (optionnel, pour analytics/rate-limit) | Non |
| `siteConfig.domain` | Domaine du site (ex: azsolutionsarl.com) | Non |
| `siteConfig.legalName` | Nom légal de l'entreprise | Non |
| `siteConfig.email` | E-mail de contact | Non |
| `siteConfig.whatsappContacts` | Liste des numéros WhatsApp (JSON array) | Non |

---

## Structure du projet

```
src/
  app/              # Routes Next.js (App Router)
  components/       # Composants React UI
  config/           # Configuration du site (site.ts)
  content/          # Contenus statiques (services, témoignages, home)
  lib/              # Fonctions utilitaires
  styles/           # Styles CSS globaux

public/
  images/           # Images statiques (logo, visuels services)
  sitemap.xml       # Sitemap généré automatiquement
```

### Services (src/content/services.ts)

6 services principaux, chacun avec :
- `title`, `eyebrow`, `lead`, `intro`
- `blocks` (features avec points)
- `highlights` (ce qui guide l'entreprise)
- `faqs` (questions fréquentes avec schéma JSON-LD)
- `image` (chemin vers l'image de service)
- `subServices` (sous-catégories optionnelles)
- `parent` (pour la hiérarchie immigration)

### Témoignages (src/content/home.ts)

Structure `Testimonial` : `quote`, `name`, `service`, `serviceSlug`, `city?` (optionnel).

---

## Administration (/admin)

L'espace administrateur est protégé par mot de passe (`ADMIN_PASSWORD` dans `.env`).

**URL** : `https://<votre-domaine>/admin`

Fonctionnalités :
- Tableau de bord analytique : pages vues, visiteurs uniques, clics WhatsApp
- Service le plus demandé, répartition par ville (Douala / Yaoundé)
- Dernières demandes de contact
- Gestion des témoignages vidéo (YouTube, Vimeo, Facebook, Instagram, TikTok)
- Rate-limit partagé en PostgreSQL quand `DATABASE_URL` est présent

---

## SEO & métadonnées

### Métadonnées par page

Chaque page de service (`/services/[slug]`) génère automatiquement :
- `title` : `${page.title} à ${city} | AZ Solution`
- `description` : `page.lead + " Demande d'évaluation disponible à " + city`
- `openGraph` : titre, description, image par service
- `schema` : `FAQPage` avec toutes les questions/réponses du service

### Sitemap & robots.txt

- `sitemap.xml` : généré automatiquement par Next.js, inclut toutes les routes statiques
- `robots.txt` : autorise l'indexation de base

### Open Graph

- Image par défaut : `logo-az.png` (512×512)
- Pour de meilleurs partages réseaux sociaux, ajouter une image `og-image.png` de 1200×630 px dans `public/images/`

---

## Déploiement

### Vercel

1. Pousser sur GitHub : `git push`
2. Connecter le repository à Vercel
3. Configurer les variables d'environnement dans le dashboard Vercel
4. Le domaine `azsolutionsarl.com` doit avoir :
   - Enregistrement A `@` pointant vers l'IP de Vercel
   - Enregistrement CNAME `www` pointant vers `your-project.vercel.app`

### Post-déploiement

- Vérifier que `TURNSTILE_SECRET` est défini en production
- Tester les formulaires de contact
- Vérifier la page `/admin` (mot de passe requis)
- Confirmer l'indexation Google via Search Console

---

## Points critiques & à fournir par le client

| Item | Statut | Commentaires |
|------|--------|--------------|
| RCCM/NIU | ✅ Fournis (M012216905812R) | Déjà intégrés dans les mentions légales |
| Liste numéros WhatsApp | ❌ Non fourni | Nécessaire pour les notifications formulaires |
| Photos definitives des services | ❌ Non fournies | Visuels de secours en place |
| Tarifs affichés | ❌ Non décidé | À déterminer |
| Google Business Profile | ⏳ Non créé | Optionnel pour le lancement |
| Image de partage 1200×630 px | ⏳ Optionnelle | Recommandée pour les réseaux |

---

## Conventions de développement

### Commits

- `feat:`Nouvelle fonctionnalité
- `fix:`Correction de bug
- `refactor:`Refactoring sans changement de comportement
- `docs:)`Modification de documentation
- `chore:`Tâches de maintenance

### Formulaires de contact

- Chaque formulaire doit inclure le champ `service` (obligatoire)
- Le service détermine le routage interne (e-mail + WhatsApp)
- Aucune donnée sensible ne doit être demandée

### Architecture multi-pages

- Chaque service et page institutionnelle a sa propre route
- Pas d'ancres uniquement pour la navigation
- Toutes les CTA "contact" mènent vers `/contact`
- Toutes les CTA "demander une évaluation" ouvrent la fiche flottante `ContactDialog`

### Responsive-first

- Mobile-first dans le design CSS
- Testé sur Android, iOS et ordinateur
- Breakpoints courants prise en charge

---

## Dépannage courant

### Build échoue

1. Vérifier que toutes les variables d'environnement sont définies
2. Exécuter `npm run typecheck` pour voir les erreurs TypeScript
3. Nettoyer le cache : `rm -rf .next && npm run build`

### Formulaire ne s'envoie pas

1. Vérifier les credentials SMTP dans `.env`
2. Confirmer que `TURNSTILE_SECRET` est défini
3. Vérifier la console navigateur pour les erreurs JS

### /admin inaccessible

1. Vérifier que `ADMIN_PASSWORD` est défini dans `.env`
2. Effacer le cache du navigateur si verrouillé
3. Redémarrer le serveur de développement