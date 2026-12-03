# Plan complet avant redéploiement — AZ Solution SARL

## 1. Images & assets
- [x] `hero.jpg` ajouté et utilisé dans `Hero.tsx` (nouveau visuel).
- [x] Dossier `public/images/services/` créé et alimenté avec les 6 visuels :
  `materiaux-de-construction.jpg`, `plomberie-puits-amenagement.jpg`,
  `auto-ecole.jpg`, `placement.jpg`, `cours-de-langues.jpg`, `immigration.jpg`.
- [x] Anciennes photos services restaurées (auto-école, langues, immigration, placement, forage) et visuel « Matériaux de construction » généré.
- [ ] Remplacer ces visuels de secours par les photos définitives du client.
- [ ] Convertir les nouvelles images en WebP/AVIF (script sharp) si souhaité.
- [x] Nouveau `logo.png` utilisé partout : header, footer, favicon et Open Graph.
- [x] Alt Open Graph corrigé (« Logo AZ Solution SARL »).

## 2. Contenu client à finaliser
- [x] Nom affiché remplacé par **AZ Solution SARL** (header, SEO, textes, e-mails).
- [x] Mentions légales réécrites (UTF-8 corrigé) : gérant M. Wandji Loïck, création M. Fredy Miafo Kengne, hébergeur Namecheap/Vercel.
- [x] Services fusionnés : « Plomberie, forage de puits & aménagement » (slug `plomberie-puits-amenagement`).
- [ ] RCCM et NIU à fournir pour compléter les mentions légales.
- [ ] Textes définitifs validés par le client (matériaux, plomberie, forage, etc.).
- [ ] Photos réelles (chantiers, équipe ; PDG déjà ok).
- [ ] Témoignages signés avec accords.
- [ ] Tarifs affichés ou non (décision).
- [ ] Liste complète des numéros WhatsApp destinataires.

## 3. Configuration & secrets (Vercel) — DÉJÀ FAIT
- [x] `ADMIN_PASSWORD`, `ADMIN_SESSION_SECRET`.
- [x] `CONTACT_TO_EMAIL`, `SMTP_*` (port 465/587).
- [x] `NEXT_PUBLIC_TURNSTILE_SITE_KEY`, `TURNSTILE_SECRET`, `TURNSTILE_HOSTNAMES`.
- [x] `DATABASE_URL` (PostgreSQL externe).
- [x] SSL prod correctement configuré.
- [x] `ADMIN_SESSION_SECRET` désormais obligatoire pour signer les sessions admin.

## 4. Base de données
- [ ] Vérifier que `migrations/001_store.sql` est appliqué (le code crée aussi les tables si le rôle en a le droit).
- [ ] Vérifier le rate-limit partagé en PostgreSQL.

## 5. DNS & domaine
- [x] Domaine conservé : `www.azsolutionsarl.com` (AZ Solution SARL).
- [x] Vercel : site déjà déployé, domaine rattaché.
- [x] Namecheap : A `@` et CNAME `www` vers Vercel ; MX/TXT conservés.
- [x] Certificat SSL automatique actif.

## 6. SEO / analytics / accessibilité
- [x] Métadonnées par page mises à jour.
- [x] `sitemap.xml` / `robots.txt` générés, route fusionnée prise en compte.
- [x] JSON-LD LocalBusiness (ancien `alternateName` retiré).
- [x] Redirections permanentes des anciens slugs : `/services/plomberie`, `/services/puits-et-amenagement`, `/services/immobilier`.
- [x] Bandeau cookies fonctionnel (Accepter / Refuser) et analytics conditionné au consentement.
- [x] Anciennes clés analytics (`plomberie`, `puits-et-amenagement`) agrégées dans le service fusionné.
- [ ] Lighthouse : Core Web Vitals, contrastes, alt, clavier.
- [ ] Tester formulaires anti-spam (honeypot + Turnstile).

## 7. Tests & vérification
- [x] `npm run typecheck` ✅ / `npm run build` ✅ (6 services, 23 pages).
- [ ] Parcours contact complet (e-mail + WhatsApp).
- [ ] Formulaires dédiés (cours, placement, plomberie/forage/aménagement).
- [ ] Admin `/admin` protégé + analytics.
- [ ] Responsive mobile/tablette/desktop.

## 8. Mise en ligne
- [x] Version précédente déjà déployée sur Vercel.
- [ ] Redéployer la nouvelle version après validation.
- [ ] Recette client (5 jours ouvrés) + corrections.
- [x] Formation admin + documentation (faite le jour du déploiement)
- [ ] Sauvegardes planifiées (DB + Git).
- [ ] Garantie 1 mois.

## 9. Modifications appliquées (validées)
- [x] Header : « AZ Solution SARL » écrit en noir avec le nouveau logo.
- [x] Nom « AZ Solution Travel Agency » remplacé par « AZ Solution SARL » dans les textes affichés et le SEO.
- [x] Mentions légales réécrites proprement en UTF-8.
- [x] Plomberie + forage de puits + aménagement fusionnés sous un seul service.
- [x] Formulaire de devis et types de travaux mis à jour pour le service fusionné.
- [x] Données de services, témoignages et JSON-LD alignées sur la fusion.
- [x] Redirections SEO des anciennes URL ajoutées.
- [x] Consentement cookies corrigé et respecté par l'analytics.
- [x] Migration des anciennes clés analytics vers le service fusionné.
- [x] Documentation `README.md`, `PLAN.md` et `plzn2.md` mise à jour.

## Points bloquants critiques avant deploy
- **RCCM et NIU** à fournir pour finaliser les mentions légales.
- Photos définitives des services à fournir (visuels de secours en place).
- Liste complète des numéros WhatsApp destinataires (numéros actuellement dans `src/config/site.ts`).
