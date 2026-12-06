- Apply host-wide redirects in the server entry before route dispatch so they cover pages, endpoints, and unknown paths alike.
- Run the Python HTTP regression checks in tests/test_redirects.py against the preview when changing redirects or sitemap behavior; they verify actual response statuses without adding runtime dependencies.
- Render public pages as native JSX in leaf route components with shared named components; keep src/j3d-site.html untouched as an archival source. Native React preserves source-aware editing and SSR.
- Share public-site CSS and React navigation, footer and controls; this preserves one design system for both brands.
- Keep the public enquiry endpoint fail-closed until Airtable delivery, team notifications and an approved rate-limit strategy are configured; never report unsaved submissions as successful.
- Render approved public speakers, organisations and session days from typed database tables through the public content query; anonymous SELECT policies exclude private intake, and row edits do not require page code changes.
- Treat the HoC 2027 mail merge as the master record for speaker and speaking-delegate intake; publish only approved exports into the all-edition speaker standard so private intake never leaks into website or deck data.

- Keep the guide PDF in private storage and serve it only through the own-domain endpoint after a saved request grants an expiring hashed token; public asset pointers must never expose the gated PDF.
- Keep form rate-limit and email-degradation activation flags off until the owner approves them; Airtable write success must never be reported as email delivery.
