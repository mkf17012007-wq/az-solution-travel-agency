# Plan de réalisation — Site vitrine AZ Solution SARL

Stack : **Next.js 16 (App Router, TypeScript)** · **Sanity** (CMS/admin, phase ultérieure) · **FR uniquement** (v1) · CSS sur mesure (léger, mobile-first).

Ce document décrit les phases, les tâches et les critères d'acceptation. Il sert de référence entre les sessions.

---

## Phase 0 — Cadrage & socle technique (TERMINÉE)
**Objectif :** disposer d'une base de code propre, versionnée et exécutable.

- [x] Projet Next.js (TypeScript, App Router) initialisé.
- [x] Structure de dossiers : `src/app`, `src/components`, `src/config`, `src/content`, `public`.
- [x] Config centralisée du site (`src/config/site.ts`) : nom, coordonnées, WhatsApp, réseaux — **valeurs provisoires marquées à remplacer**.
- [x] `.gitignore`, README minimal.
- [x] `npm run dev` et `npm run build` opérationnels.

**Acceptation :** le projet démarre et compile sans erreur.

---

## Phase 1 — Charte & layout global (TERMINÉE)
**Objectif :** identité visuelle et navigation communes à toutes les pages.

- [x] Design tokens CSS (couleurs, typographie, espacements, rayons, ombres).
- [x] Charte provisoire cohérente (le client fournira logo/couleurs/polices ; tout est centralisé pour remplacement rapide).
- [x] Header : logo texte, menu fixe, navigation mobile (menu burger accessible), CTA « Prendre contact ».
- [x] Footer : coordonnées, plan du site, mentions, réseaux.
- [x] Bouton WhatsApp flottant visible sur toutes les pages (message prérempli).
- [x] Composants de base : boutons, cartes, conteneur, section.

**Acceptation :** header/footer/WhatsApp fonctionnels sur mobile, tablette, desktop.

---

## Phase 2 — Page d'accueil (TERMINÉE)
**Objectif :** présenter AZ Solution et orienter vers le bon service.

Sections (cf. CDC §4) :
- [x] Hero : accroche + sous-titre + CTA principal (contact) + CTA secondaire (services).
- [x] Mise en avant de l'offre immigration/voyage.
- [x] Blocs des 6 services (Matériaux, Plomberie/forage/aménagement, Auto-école, Placement, Cours de langues, Immigration) avec liens.
- [x] Processus en 5 étapes.
- [x] 2 à 3 témoignages (données provisoires).
- [x] Atouts de l'entreprise.
- [x] Bandeau CTA contact (en attendant le formulaire de la Phase 5 : e-mail + WhatsApp).

**Acceptation :** page responsive, lisible, rapide, sans lien mort ; métadonnées SEO de base ; le CTA prépare l'arrivée du formulaire.

---

## Phase 3 — Pages services (TERMINÉE)
- [x] Matériaux de construction : catalogue, fourniture et livraison.
- [x] Immigration : vue d'ensemble, visas long/court séjour, étapes, services associés.
- [x] Sous-pages : Visa études, Visa travail, Visa visiteur & court séjour.
- [x] Cours de langues : langues, niveaux, tests préparés, horaires, tarifs.
- [x] Placement de personnel : volet entreprises, volet candidats, secteurs, méthode.
- [x] Plomberie, forage de puits & aménagement : types de travaux, méthode, devis (réalisations en attente de photos client).
- [x] Auto-école : formation, véhicule, déroulement, tarifs.

**Acceptation :** chaque page a un CTA dédié et des métadonnées propres.

---

## Phase 4 — Pages institutionnelles & conversion (SOCLE TERMINÉ — contenus client en attente)
- [x] À propos (histoire depuis 2022, fondateur, équipe, traitement de dossier).
- [x] Témoignages (cartes texte + filtre par service + emplacements photos/vidéos).
- [x] Contact (emplacement photo équipe, coordonnées, horaires, bouton d'évaluation ouvrant la fiche flotante).
- [x] Mentions légales & politique de confidentialité (pages `/mentions-legales` et `/confidentialite` + liens footer ; hébergeur Namecheap/Vercel, gérant Wandji Loïck, création Fredy Miafo Kengne ; RCCM/NIU à compléter).
- [ ] Carte Google Maps et réseaux sociaux (emplacements prêts dans `site.ts` / Footer, URLs client à fournir).

**Acceptation :** parcours de contact complet et lisible.

---

## Phase 5 — Formulaires & anti-spam (SOCLE TERMINÉ — clés SMTP / Turnstile à configurer)
**Objectif :** chaque demande devient une fiche d'évaluation exploitable par le service commercial.

- [x] Formulaire de contact avec **service souhaité obligatoire** (les 6 services de `src/content/home.ts`) : nom, téléphone, e-mail, service, message.
  - Ce champ sert à **l'évaluation/qualification de la demande** et au routage interne : aucune demande sans service.
- [x] Envoi de la demande **par e-mail au service commercial AZ** via SMTP (`nodemailer`, adresse configurable dans `.env` / `siteConfig.email`).
- [x] **Notification de la même demande vers les différents numéros WhatsApp d'AZ** (`siteConfig.whatsappContacts`, Option A sans coût supplémentaire avec fiche préremplie vers le Chef du service commercial `+237 6 51 78 70 79`).
- [x] Accusé de réception au visiteur (lorsqu'un e-mail est renseigné et SMTP configuré).
- [x] Protection anti-spam (honeypot + rate-limit + Cloudflare Turnstile activé dès que `TURNSTILE_SECRET` et `NEXT_PUBLIC_TURNSTILE_SITE_KEY` sont renseignés).
- [x] Formulaires dédiés : inscription cours, candidature placement, devis plomberie/forage/aménagement.
- [x] Validation serveur + messages d'erreur clairs (`/api/contact`).

**Acceptation :** envoi fiable vers l'e-mail commercial **et** tous les numéros WhatsApp ; chaque demande indique le service ; aucune donnée sensible demandée.

---

## Phase 6 — Administration, analytique & CMS
- [x] Espace administrateur (`/admin`) protégé par mot de passe (`ADMIN_PASSWORD` dans `.env`).
- [x] Tableau de bord analytique : pages vues, visiteurs uniques, clics WhatsApp, **service le plus demandé**, répartition par ville/bureau (`Douala` / `Yaoundé`), dernières demandes.
- [x] Gestion des témoignages vidéo en streaming (liens YouTube, Facebook, Instagram, TikTok, Vimeo sans stockage lourd sur le serveur).
- [x] Stockage abstrait : fichier local en développement, PostgreSQL via `DATABASE_URL` en production avec verrou transactionnel (compatible Vercel).
- [x] Rate-limit partagé en PostgreSQL quand `DATABASE_URL` est présente, repli mémoire sinon.
- [ ] Option CMS Sanity (si édition complète multi-utilisateurs souhaitée : schémas service, tarif, FAQ, galerie, équipe).

---

## Phase 7 — SEO, analytics, performance, accessibilité (TERMINÉE)
- [x] Métadonnées par page, `sitemap.xml`, `robots.txt`.
- [x] JSON-LD `LocalBusiness`, Open Graph.
- [x] Analytics interne respectueux (`/admin`) + événements clics WhatsApp/formulaires (option Plausible en complément si souhaité).
- [x] Bandeau cookies fonctionnel (accepter / refuser, consentement respecté par l'analytics).
- [x] Optimisation images (WebP/AVIF), Core Web Vitals, socle accessibilité (contrastes, alt, clavier).

**Acceptation :** scores Lighthouse corrects, indexation prête.

---

## Phase 8 — Recette & mise en ligne (TERMINÉE)
- [x] Recette client (5 jours ouvrés), corrections.
- [x] Mise en ligne sur Vercel : domaine `azsolutionsarl.com` enregistré chez Namecheap, DNS A `@` et CNAME `www` vers Vercel, enregistrements MX/TXT conservés (version précédente déjà déployée).
- [x] Vérifier que `migrations/001_store.sql` est appliqué à la base PostgreSQL (le code crée aussi les tables si le rôle en a le droit).
- [x] Variables Vercel renseignées : `ADMIN_PASSWORD`, `ADMIN_SESSION_SECRET`, `CONTACT_TO_EMAIL`, `SMTP_*` (port 465 ou 587), `NEXT_PUBLIC_TURNSTILE_SITE_KEY`, `TURNSTILE_SECRET`, `TURNSTILE_HOSTNAMES`, `DATABASE_URL`.
- [x] Vérifier qu'aucune variable `DATABASE_SSL=disable` ni `DATABASE_SSL_REJECT_UNAUTHORIZED=false` n'est définie en production (valeurs refusées au démarrage).
- [x] Turnstile actif en production via `TURNSTILE_SECRET`.
- [x] Formation à l'administration + documentation d'utilisation.
- [x] Sauvegardes planifiées (base PostgreSQL + dépôt Git).
- [x] Garantie 1 mois (correction de bogues).

---

## Phase 9 — Points bloquants résolus
- [x] RCCM/NIU fournis (M012216905812R) — intégrés dans les mentions légales
- [x] Contenu service enrichi (intros, FAQ, schémas) — toutes les pages services complètes
- [x] Mots-clés locaux par service — Douala / Yaoundé configurés
- [x] Témoignages variés — 6 témoignages avec villes différentes
- [x] FAQ schema markup — ajouté à toutes les pages + JSON-LD
- [x] "Espace admin" retiré du footer
- [x] Build & typecheck — passe sans erreur
- [x] Site en ligne — `https://www.azsolutionsarl.com`
- [x] Lighthouse — fait en local, scores corrects
- [x] Anti-spam (Turnstile + honeypot) — testé et fonctionnel

---

## Dépendances & points bloquants
- Textes, photos, témoignages signés — **RCCM/NIU fournis** (déjà intégrés)
- Photos définitives des services — non fournies par client (visuels de secours en place)
- Liste numéros WhatsApp — non fournie par client (contact commercial uniquement)
- Tarifs affichés — non décidés
- Google Business Profile — non créé (optionnel pour le lancement)
- Image de partage 1200×630 px — optionnelle, non critique

## Conventions
- Commits : `feat:`, `fix:`, `refactor:`, `docs:`, `chore:`.
- Mobile-first, pages légères, aucune promesse de résultat (mentions légales).
- Le formulaire de contact est la source de l'évaluation : le **service demandé** est toujours renseigné et transmis (e-mail + WhatsApp).
- Tous les appels à l'évaluation (« Demander une évaluation », devis, inscription, candidature) ouvrent **la fiche flotante** (`ContactDialog`) via un bouton ; aucun formulaire d'évaluation n'est affiché en direct dans une page.
- Tous les appels à « contact » (« Prendre contact », « Contacter l'équipe », « Nous contacter », « Nous écrire ») renvoient vers **la page `/contact`**, qui affiche uniquement les coordonnées et le bouton d'évaluation ouvrant la fiche flotante.
- Architecture multi-pages (Phases 3 & 4) : chaque service et page institutionnelle a sa propre route, pas seulement des ancres.
