# Lineage archive setup

The `/lineage` page provides a password-only experience. It signs into Supabase with one shared, provisioned user behind the scenes; people using the archive enter only the shared password. The public website contains no lineage records. Archive files belong in a private Supabase Storage bucket.

## Supabase project setup

1. Create or select a Supabase project. Do not put lineage files in this Git repository or a public media folder.
2. In Supabase Auth, disable public sign-ups and provision one dedicated archive user with a strong shared password. Set its email as `SUPABASE_LINEAGE_EMAIL` in the server environment.
3. Replace the example email in `supabase/migrations/202612290001_lineage_private_bucket.sql` with that dedicated account’s email, then run the migration in the project’s SQL editor. It creates a private `lineage-archive` bucket and allows only that account to read it.
4. Set `SUPABASE_URL`, `SUPABASE_ANON_KEY` (publishable/anon key), and `SUPABASE_LINEAGE_EMAIL` in the local `.env` and the hosting provider’s server environment, using `.env.example` as a template. `.env` is ignored by Git. On Cloudflare, configure these under Worker Settings → Variables and Secrets; store `SUPABASE_ANON_KEY` as an encrypted secret. Never put a service-role key or password in the website environment or source code.
5. The prepared `lineage-data.json` has been uploaded to the private `lineage-archive` bucket at that exact path. The page fetches and renders it only through an authenticated server route; the records do not appear in public HTML, source, or client bundles.
6. Confirm that the only Auth account allowed to sign in is the dedicated archive user, keep Supabase Auth’s password protections and rate limits enabled, and verify signed-out requests cannot list or download the bucket. Set or rotate the shared password in Supabase Auth, never in source code.

The website uses Supabase Auth sessions and Storage row-level security rather than a client-side password comparison. The private bucket policy is what protects the archive files. Do not make this bucket public or add a broad `SELECT` policy. This shared-password arrangement cannot revoke access for one individual; rotate the password for everyone when it needs to change.

## Current limits

- The password page and authenticated lineage-data endpoint are implemented. The private bucket now contains the archive parsed from the official chapter PDF (65 class entries and 260 member entries), superseding the earlier archive export.
- Archive routes run server-side through the selected Astro adapter. Vercel remains available with `npm run build`; Cloudflare Workers builds use `npm run build:cloudflare` and runtime bindings from `cloudflare:workers`.
- The website has no upload or delete controls. Archive updates are made directly in the private Supabase bucket.
- Sign-up must remain disabled in the Supabase project. The project URL and publishable key are server environment values here; the password and any service-role secret stay in Supabase and never enter this repository.
- Keep the prepared `lineage-data.json` outside the repository; only the private Supabase bucket should contain the records.
