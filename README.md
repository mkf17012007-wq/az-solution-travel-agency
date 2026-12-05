# AZ Solution SARL — Site vitrine

Site vitrine officiel d'AZ Solution SARL : matériaux de construction, plomberie
et forage de puits, aménagement, auto-école, placement de personnel, cours de
langues et immigration.

Conception et développement : M. Fredy Miafo Kengne.

## Stack technique

- **Next.js 16** (App Router, TypeScript, Turbopack)
- **React 19**
- **CSS** maison (`src/app/globals.css`), aucun framework UI
- **Nodemailer** pour l'envoi des fiches de contact et accusés de réception
- **PostgreSQL** (`pg`) en production, stockage fichier local en développement
- **Cloudflare Turnstile** pour l'anti-spam
- **Vitest** + **Testing Library** (tests unitaires) et **Playwright** (E2E)
- Déploiement **Vercel**

## Démarrage

Prérequis : Node.js ≥ 20.9 et npm.

```bash
npm install
cp .env.example .env   # puis renseigner les valeurs utiles
npm run dev            # http://localhost:3000
```

Sans variables d'environnement, le site fonctionne en local : Turnstile et SMTP
sont désactivés et les données sont stockées dans `data/az-store.json`.

## Variables d'environnement

Toutes les variables sont documentées dans [`.env.example`](./.env.example).
Les principales :

| Variable | Rôle | Requis en prod |
| --- | --- | --- |
| `DATABASE_URL` | Connexion PostgreSQL (Neon/Supabase) | Oui (persistance) |
| `DATABASE_SSL_REJECT_UNAUTHORIZED` / `DATABASE_SSL_CA` | Réglages SSL PostgreSQL | Selon l'hébergeur |
| `ADMIN_PASSWORD` | Mot de passe de l'espace `/admin` | Oui |
| `ADMIN_SESSION_SECRET` | Signature du cookie de session admin | Oui |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` / `TURNSTILE_SECRET` | Anti-spam Cloudflare Turnstile | Recommandé |
| `SMTP_HOST` / `SMTP_PORT` / `SMTP_SECURE` / `SMTP_USER` / `SMTP_PASS` | Envoi des e-mails | Recommandé |
| `SMTP_FROM` / `CONTACT_TO_EMAIL` | Expéditeur et destinataire des demandes | Recommandé |
| `NEXT_PUBLIC_GTM_ID` | Google Tag Manager (chargé après consentement) | Optionnel |

## Scripts

| Commande | Description |
| --- | --- |
| `npm run dev` | Serveur de développement |
| `npm run build` | Build de production |
| `npm run start` | Démarre le build de production |
| `npm run lint` | Analyse ESLint (config Next) |
| `npm run typecheck` | Vérification TypeScript |
| `npm run test` | Tests unitaires (Vitest) |
| `npm run test:watch` | Tests unitaires en mode watch |
| `npm run test:coverage` | Tests unitaires + rapport de couverture |
| `npm run test:e2e` | Tests end-to-end (Playwright) |

## Tests

```bash
npm run test          # unitaires
npm run test:e2e      # end-to-end (build + serve automatiquement)
```

Les tests unitaires couvrent la validation des formulaires, les e-mails, le
rate-limiting, l'intégration des vidéos, l'IP client, le store et le bandeau
cookies. Les tests E2E vérifient la navigation et le parcours de contact.

## Structure du projet

```
src/
  app/            Pages (App Router) et routes API
  components/     Composants UI réutilisables
  config/         Configuration du site
  content/        Contenu éditorial (services, pages, visas)
  lib/            Logique métier (validation, e-mail, rate-limit, store)
migrations/       Schéma SQL PostgreSQL
scripts/          Utilitaires (ex. conversion d'images)
e2e/              Tests Playwright
docs/             Documentation projet
```

## Stockage et données

En production (Vercel), PostgreSQL est obligatoire : le système de fichiers
n'est pas persistant. Les migrations se trouvent dans `migrations/`. En local et
sans `DATABASE_URL`, un fichier `data/az-store.json` sert de stockage de secours.

## Déploiement

Le projet est déployé sur Vercel depuis la branche `main`. Renseigner les
variables d'environnement dans le tableau de bord Vercel, puis déployer. La CI
GitHub Actions (`.github/workflows/ci.yml`) exécute lint, typecheck, tests,
build et E2E à chaque push et pull request.

## Documentation

- [`docs/PROJECT.md`](./docs/PROJECT.md) — architecture, conventions et notes projet.
