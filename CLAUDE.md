# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Astro 5 static site with React integration, Tailwind CSS v3, and TypeScript strict mode. Deployment target: Cloudflare Pages.

## Commands

- `npm run dev` — Start dev server on localhost:4321
- `npm run build` — Production build to `./dist/`
- `npm run preview` — Preview production build locally
- `npm run astro check` — Run TypeScript and Astro diagnostics

## Architecture

- **`src/pages/`** — File-based routing. Each `.astro` file becomes a route.
- **`src/layouts/`** — Reusable page layouts wrapping page content via `<slot />`.
- **`src/components/ui/`** — Base reusable components (buttons, cards, etc.).
- **`src/components/sections/`** — Page section components (hero, footer, etc.).
- **`src/components/react/`** — Interactive React components (use `client:*` directives).
- **`src/styles/`** — Global CSS and Tailwind directives.
- **`src/utils/`** — Helpers and custom hooks.
- **`src/content/`** — Data files (projects, etc.).
- **`public/images/`** — Static images. **`public/fonts/`** — Custom font files.

## Path Aliases

Configured in `tsconfig.json`:
- `@/*` → `src/*`
- `@components/*` → `src/components/*`
- `@layouts/*` → `src/layouts/*`
- `@utils/*` → `src/utils/*`
- `@styles/*` → `src/styles/*`

## Key Conventions

- `.astro` files use a frontmatter script block (between `---` fences) for server-side logic, followed by an HTML-like template.
- Astro components render to static HTML by default (zero JS shipped). Use `client:*` directives to hydrate React components.
- Tailwind: use `font-display` for Playfair Display, `font-body` for Inter.
- Image optimization: use the built-in `<Image />` component from `astro:assets`.
- Animations: use `framer-motion` in React components.
- Validation: use `zod` schemas.
- Conditional classes: use `clsx()`.

---

# Le projet SB Design Riviera (partie métier)

> Ajouté le 28/10/2026. La partie technique ci-dessus (rédigée par Sébastien) reste valable.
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
- Le dépôt contient `netlify.toml` et un formulaire Netlify Forms ; la partie technique ci-dessus mentionne Cloudflare Pages : **hébergement réel à confirmer avec Sébastien**.
- Optimisation des images : `npm run images` (`scripts/optimize-images.mjs`). Le site est très visuel : surveiller le poids des galeries.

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
