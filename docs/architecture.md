# Proposed Architecture

Tentative, not approved: Astro with strict TypeScript, CSS design tokens, and minimal client JavaScript. Use React only if an interaction justifies it. Prefer static or server-rendered public content. Assess a lightweight CMS only after editorial workflows and officer needs are confirmed.

Keep the lineage archive separate from public content and static assets. A Cloudflare Pages + Worker + private object storage setup is a candidate, not a commitment. Cloudflare's Workers pricing currently lists a free allowance of 100,000 requests per day and a paid Standard plan with 10 million requests included monthly; requests to static assets are listed as free. R2 lists free egress and usage-based storage/operations, with standard storage price changes scheduled for 2027. These limits and prices should be rechecked at provider selection and expected media traffic should be estimated. Sources: [Workers pricing](https://developers.cloudflare.com/workers/platform/pricing/), [R2 pricing](https://developers.cloudflare.com/r2/pricing/), [R2 pricing change](https://developers.cloudflare.com/changelog/post/2026-12-08-r2-pricing-update/).

Compare a static host plus managed server-side function/storage against equivalent providers using domain costs, bandwidth, build limits, server-side authentication, private object access, backups, officer access, and exit path. Keep public media compression and delivery independent enough to move providers. No host or CMS is approved and no dependencies have been installed.

## Quality assurance proposal

Proposed checks (not installed): Astro Check and TypeScript strict checking; ESLint and Prettier; Knip for unused code/dependencies; Playwright for desktop/tablet/mobile and protected-route checks; axe-core plus manual keyboard review; Lighthouse CI for performance/accessibility; broken-link checking and dependency security scanning. Add automated checks incrementally after the implementation stack and workflows are approved. Require review and manual deployment approval on the protected main branch.
