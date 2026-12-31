# Zeta Nu Chapter Website

The website for the Zeta Nu Chapter of Phi Beta Sigma Fraternity, Inc. at the University of Georgia. It introduces the chapter, shares its history and programs, highlights community service, and provides a password-protected lineage archive.

**Live site:** [theugasigmas.com](https://www.theugasigmas.com)

## Pages

- **Home** — chapter welcome, hero montage, and featured history and service links (`/`).
- **Sigma** — fraternity overview and objectives (`/sigma`).
- **National History** — fraternity history and timeline (`/national-history`).
- **The Founders** — profiles of the three founders (`/copy-of-national-history`).
- **Zeta Nu** — chapter history, charter members, leadership, and awards (`/about`).
- **Programming** — event flyers, signature events, national programs, and upcoming-event information (`/upcoming-events`).
- **Service** — service photos and the chapter’s service area (`/national-initiatives`).
- **Gallery** — Instagram embed, featured photo carousel, and expanded collage/grid with a full-screen viewer (`/gallery`).
- **Lineage archive** — password-only archive served from private Supabase Storage (`/lineage`).

The shared header and footer are in `src/components`. Page copy and most page-specific data are in `src/pages/[page].astro`; the home page is in `src/pages/index.astro`.

## Stack

- Astro with TypeScript
- Astro Vercel and Cloudflare Workers adapters
- Vercel Web Analytics
- Supabase Auth and private Storage for the lineage archive
- Static chapter media in `public/media`

The site uses a shared visual system, responsive layouts, keyboard-accessible controls, reduced-motion support, and subtle page and image reveals. The hero montage is muted and has a pause/play control.

## Run locally

Use Node.js 22.12 or newer. Install dependencies and start the dev server:

```sh
npm install
npm run dev
```

Astro prints the local URL, usually `http://localhost:4321`.

Create a local environment file from the example when working on the lineage archive:

```sh
cp .env.example .env
```

Set the Supabase values described below. Public pages can be developed without archive credentials; the lineage page will show that archive setup is unavailable until its server environment is configured.

Available scripts:

```sh
npm run dev      # local development
npm run build    # production build
npm run preview  # serve the production build locally
npm run build:cloudflare  # build for Cloudflare Workers
npm run preview:cloudflare  # preview the Cloudflare build locally
npm run deploy:cloudflare  # build and deploy with Wrangler
```

## Lineage archive configuration

The archive is password-only for people using the site. Supabase Auth validates the shared password against one dedicated account; the browser does not receive the account email or lineage file. After authentication, server routes use the session to download `lineage-data.json` from the private `lineage-archive` bucket. Responses are marked private and non-cacheable.

Follow [`docs/lineage-archive-setup.md`](docs/lineage-archive-setup.md) to provision the account and private bucket. Configure these server environment variables in the local `.env`, Vercel Production, and Cloudflare Worker Production:

- `SUPABASE_URL`
- `SUPABASE_ANON_KEY` (the project publishable/anon key; never a service-role key)
- `SUPABASE_LINEAGE_EMAIL` (the dedicated archive account email)

Keep Supabase sign-ups disabled and the bucket private. Do not put passwords, service-role keys, or lineage records in Git, public media, client code, or preview deployments. Rotate the shared password in Supabase Auth when access needs to be revoked; shared-password access cannot be revoked for one person independently.

## Media and content updates

- Replace or add public images and video under `public/media`; update references and accessible descriptions in the relevant page data or component.
- The gallery manifest is generated before each build from supported files in `public/media/gallery`. Add a matching thumbnail under `public/media/gallery/thumbs` for the carousel and gallery grid. The full-screen viewer uses the original image. Intentionally removed images are excluded by `scripts/generate-gallery-manifest.mjs`.
- Event flyers and event descriptions are maintained in the Programming page data in `src/pages/[page].astro`.
- The Instagram profile embed is controlled by Instagram; the page includes a direct profile link as a fallback.
- There is no content-management system. Review chapter facts, dates, people, awards, image permissions, and captions with the chapter before publishing updates.

## Deploy

Vercel remains the default adapter and rollback target: `npm run build`. Cloudflare Workers uses the checked-in `wrangler.jsonc` and explicit command `npm run build:cloudflare`; configure the GitHub-connected Workers build to run that command, then deploy the generated Worker with Wrangler. Configure lineage variables/secrets separately in each provider. Never enable production lineage credentials in untrusted preview deployments. Vercel Web Analytics remains in the shared Astro layouts.

## Project references

- [`docs/sitemap.md`](docs/sitemap.md) — page structure and routes
- [`docs/decisions.md`](docs/decisions.md) — recorded design and implementation decisions
- [`docs/lineage-archive-setup.md`](docs/lineage-archive-setup.md) — Supabase setup
- [`docs/architecture.md`](docs/architecture.md) — application structure and security boundaries
- [`docs/maintenance-and-migration.md`](docs/maintenance-and-migration.md) — maintenance guidance
