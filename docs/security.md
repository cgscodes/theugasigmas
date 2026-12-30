# Security Requirements

- Keep lineage records and credentials out of public Git, Figma, preview deployments, static files, client bundles, and public CMS endpoints.
- Validate access server-side; use secure expiring `HttpOnly` session cookies and provider-side rate limiting. Keep the shared password in Supabase Auth, not in this repository or hosting environment.
- Do not publicly cache protected responses. Exclude protected routes from public sitemaps and search indexing; do not treat `robots.txt` as access control.
- Permit authorized officers to rotate credentials without source changes. Require a stronger production secret before launch.
- Shared-password access cannot be revoked for one person without rotation for everyone.
- Existing public lineage copies may persist in search caches or third-party archives; securing the new site cannot remove them.

Use placeholders in design and tests. Credential setup and record migration are deferred to restricted project setup. The archive scaffold uses one dedicated Supabase Auth account behind the password-only form and a private Storage bucket with an account-specific read policy. Production hosting must support the Astro Node server adapter; the site has not been deployed.
