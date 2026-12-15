# CLAUDE.md

Ce fichier guide Claude Code (claude.ai/code) dans ce dépôt : la partie technique d'abord, la partie métier ensuite.

## Vue d'ensemble

Site vitrine statique de SB Design Riviera (www.sbdesign.fr), en Astro 7 et TypeScript strict, en trois langues (FR, EN, IT), publié sur Netlify. C'est la refonte « V3.2 » de Dino Bisciglia, en ligne depuis le 10/12/2026.

L'ancien site (Astro 5, Tailwind, React, framer-motion) a été entièrement remplacé : il n'y a plus ni Tailwind, ni React, ni bibliothèque d'animation. Dépendances : `astro`, `@astrojs/sitemap`, `sharp`. L'ancien site reste consultable au tag git `avant-refonte-2026-12-10`.

## Commandes

Il faut Node 22.23.4 au minimum (exigence d'Astro 7). Netlify compile avec Node 22 (`netlify.toml`).

- `npm ci` : installer les dépendances
- `npm run dev` : serveur local sur localhost:4321
- `npm run build` : compilation dans `./dist/`
- `npm run preview` : aperçu de la compilation

Il n'y a ni tests ni `astro check` : le contrôle, c'est une compilation sans erreur (88 pages au 15/12/2026).

La variable d'environnement `SB_LOCAL=1` coupe Google Tag Manager, pour un aperçu local qui n'envoie rien aux statistiques (PowerShell : `$env:SB_LOCAL='1'; npm run dev`).

## Architecture

**Pages et gabarit**
- `src/pages/` : une route par fichier. FR à la racine, EN dans `en/`, IT dans `it/`. Chaque page est courte : un titre, une description et un composant de `src/components/v32/`. Les fiches projets sont générées par `projets/[slug].astro` à partir de `src/data/projects.ts`.
- `src/layouts/V32.astro` : le seul gabarit. Il pose l'en-tête, le pied de page et le panneau de contact, et confie tout le `<head>` à `src/components/SeoHead.astro` (title, canonical, hreflang, données structurées, Open Graph, GTM).
- `src/components/v32/` : composants de page (`Accueil`, `Expertise`, `ProjetFiche`, `PageLocale` pour les pages de commune et de zone…) et de structure (`Entete`, `Pied`, `Photo`, `Visionneuse`, formulaires).

**Contenus**
- `src/data/` : projets (`projects.ts`, traductions dans `projects-i18n.ts`), communes, zones, textes légaux, pages agences et climatisation.
- `src/data/publication.json` : interrupteur des pages agences et climatisation. Elles sont publiées ; `agencesClimPubliees: false` les repasse hors index, hors sitemap et hors liens.
- `src/i18n/` : `strings.ts` (textes FR/EN/IT), `v32.ts` (libellés de l'en-tête, du menu et du pied), `utils.ts` (langue courante, chemins traduits, hreflang).

**Habillage : feuille de style, script, police**
- `public/refonte/commun/` : `site.min.css`, `js/site.min.js` et la police Hanken Grotesk. Ces fichiers sont produits hors de ce dépôt, dans le système de design que Dino partage avec RS.D Agencements. **Ne pas les modifier ici** : son prochain envoi écraserait la modification.
- `src/v32-version.txt` : numéro ajouté aux adresses du CSS et du script (`?v=…`) pour que les navigateurs rechargent ces fichiers. Il change avec chaque nouvelle feuille de style.

**Photos**
- `public/images/` : photos d'origine. `public/photos/` : leurs variantes AVIF et WebP en plusieurs largeurs, répertoriées dans `src/data/photos.json`.
- `src/components/v32/Photo.astro` sert la bonne variante à partir de l'adresse d'origine (`/images/…`) : passer par lui pour toute photo. Les variantes sont produites par un outil de Dino, hors dépôt. Une photo sans variantes s'affiche quand même, dans son fichier d'origine.

**Traitements après compilation** (`integrations/`, branchés dans `astro.config.mjs`)
- `typo-fr.mjs` : ponctuation française (espaces insécables), apostrophes typographiques, suppression des tirets cadratins du texte visible.
- `css-utile.mjs` : retire de la feuille de style publiée les règles qu'aucune page n'utilise.

**Le reste**
- `public/_redirects`, `public/robots.txt`, `netlify.toml` (cache, en-têtes de sécurité).
- `functions/_middleware.js` : ne concerne que la copie Cloudflare Pages du dépôt (renvoi des adresses `*.pages.dev` vers le vrai domaine). Sans effet sur Netlify.
- `outils/pdf-agences/` : source du PDF « dossier de soumission agences » servi depuis `public/docs/`.
- `docs/formulaire-pipedrive.md` : le formulaire de contact et son envoi vers Pipedrive.

## Alias de chemins

Dans `tsconfig.json` : `@/*` → `src/*`, `@components/*`, `@layouts/*`, `@utils/*`, `@i18n/*`, et `@i18n` → `src/i18n/index.ts`.

## Conventions

- **Trois langues** : toute page et tout texte ajoutés existent en FR, EN et IT. Les adresses sont les mêmes dans les trois langues, sauf pour les pages agences et climatisation (`/en/real-estate-agents/`, `/it/partner-agenzie-immobiliari/`, `/en/air-conditioning-villa-var/`, `/it/climatizzazione-villa-var/`). Dans ce cas, passer les trois adresses au gabarit par la propriété `alternates`.
- **Styles** : les classes viennent de `site.min.css`. Il n'y a pas de classes utilitaires Tailwind.
- **Textes** : écrire avec une ponctuation simple, `typo-fr` pose les espaces insécables à la compilation. Pas de tiret cadratin.
- **Formulaires** : Netlify Forms, deux formulaires (`contact` et `agence-var`). Les champs de suivi viennent de `src/components/TrackingFields.astro` et sont remplis par `src/scripts/contact-form.ts`.

## Publication

- Netlify (projet `sb-design-riviera`) publie la branche **`master`** à chaque push : pousser `master`, c'est mettre en ligne.
- `refonte-dino-2026-12-10` est la branche sur laquelle Dino prépare ses envois. La pousser seule ne publie rien : ses commits doivent aussi être reportés sur `master`.

---

# Le projet SB Design Riviera (partie métier)

> Ajouté le 28/10/2026 par Dino. La partie technique ci-dessus a été réécrite le 15/12/2026, après la refonte.
> Les règles de travail propres à Dino sont dans `CLAUDE.local.md` (non partagé).

## La marque
- **Nom** : SB Design Riviera (société SB DESIGN, groupe STUDIO B HOLDING) — site www.sbdesign.fr
- **Métier** : architecture d'intérieur de luxe, rénovation complète de villas et d'appartements, mobilier et agencements sur-mesure, valorisation avant location ou vente
- **Zone** : Côte d'Azur et Var — Bormes-les-Mimosas, Le Lavandou, Rayol-Canadel, Ramatuelle, Saint-Tropez, Sainte-Maxime, Cannes, Mougins, Antibes, Nice, Cap-Ferrat
- **Clientèle** : propriétaires de villas et de résidences secondaires, dont une clientèle internationale
- **Adresse affichée** : actuellement Chassieu. **Ne pas la changer** (une adresse dans le Var est en réflexion) sans validation de Roberto.
- **Réseaux** : Instagram @sbdesignriviera, page Facebook — garder une cohérence visuelle avec le compte Instagram.

## Positionnement et ton
- Très haut de gamme, sobre, épuré : peu de texte, de grandes images.
- Vocabulaire de l'architecture d'intérieur (matières, lumière, volumes, sur-mesure).
- Aucun prix affiché sur les pages ; les tranches de budget n'existent que dans le formulaire.
- Uniquement des projets réels et des photos de qualité professionnelle.
- Trois langues : FR (racine), EN (`/en/`), IT (`/it/`). Traductions naturelles, pas de mot à mot.

## Technique (précisions)
- Hébergement : Netlify, géré par Sébastien (`netlify.toml`, Netlify Forms).
- Optimisation des images : variantes AVIF/WebP produites par `refonte/outils/variantes-photos.mjs` (src/data/photos.json), refonte du 04/12.

## SEO — règles
- Les pages `architecte-interieur-<commune>` existent déjà : chacune doit rester **réellement différente** (projets, contexte local, architecture typique). Pas de copier-coller avec seul le nom de commune changé.
- Une seule balise `<h1>` par page, `<title>` < 60 caractères, meta description < 155 caractères.
- `alt` des images dans la langue de la page.
- **Ne jamais changer ou supprimer une URL** sans redirection 301 dans `public/_redirects`.

## À ne pas toucher sans accord de Sébastien
- Formulaire de contact et champs cachés (Netlify Forms → Pipedrive, pipeline « SB Design ») — voir `docs/formulaire-pipedrive.md`
- Champs de suivi (`TrackingFields.astro`), pixel Meta, Analytics
- `public/_redirects`, `public/robots.txt`, configuration du sitemap
- Mentions légales
