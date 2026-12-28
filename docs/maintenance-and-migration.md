# Content Maintenance and Migration Plan

## Public content workflow

Future officer editors need to update leadership welcomes, public bios, events, news, verified impact, gallery media, membership guidance, and contact details. Keep this content separate from the lineage archive. Select a lightweight CMS only after confirming officer access, approval needs, media storage, export format, and recurring cost. Compare a managed CMS with a Git-backed editor; a Git-backed tool may preserve portability but can add account and pull-request friction for nontechnical officers.

The chapter should own the domain, source repository, CMS organization, and media accounts. Define at least two officer administrators, document role transitions, remove departed officers, rotate credentials, and keep a recovery contact controlled by the chapter. Use draft/review/publish states for content with a named chapter approver.

## Migration sequence (not executed)

1. Obtain and preserve a complete Wix export and original media in restricted chapter storage.
2. Inventory page URLs, titles, descriptions, image/video URLs, and outbound integrations; verify content owners and rights.
3. Map old URLs to approved new URLs and prepare redirects. Record existing SEO metadata and social preview information.
4. Verify domain ownership and transfer eligibility without changing DNS; keep Wix active as rollback source.
5. Migrate public content and approved media. Move lineage separately into protected storage, then verify authorization and public-response isolation.
6. Test redirects, metadata, broken links, accessible pages, responsive layouts, security, and backups in a preview with no real lineage records.
7. After explicit launch approval, schedule DNS cutover, monitor, and use the documented rollback path if critical issues appear.
8. Cancel Wix only after the new site and all archive preservation checks are accepted.

## Limitations

Previously public lineage data may remain in caches or third-party archives. A new site's protections cannot guarantee removal of copies elsewhere. Domain transfer, DNS, and Wix cancellation are outside Phase 1.
