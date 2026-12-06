# React and connected-content pass

## Completed
- All 12 public page routes and the certificate forwarder now render native React. Shared named components preserve the current page DOM, CSS, copy and order, except the explicitly requested asset replacements, full-width forms and founder biography update.
- The old HTML page partials and render-page.ts have been retired. The archival src/j3d-site.html is untouched.
- Existing permanent redirects, sitemap paths, canonical and social metadata, JSON-LD, security headers and forwarding pages remain in place.
- Speakers (24), Organisations (46) and Sessions (five daily agenda rows) are seeded in typed database tables. Public reads are limited to approved rows. The Room, partners and daily agenda read from these tables, not the JSON fixtures. JSON fixtures are retained only for regression tests.
- Uploaded original portraits and logos are stored as asset pointers, with WebP variants. Speaker WebP files are 300px square for 150px display. Logos remain contained on white tiles.
- Contact forms are full width. Subject choices are read from Airtable; Status is set to the first choice on creation.
- Contact, guide and newsletter writes are wired to the supplied existing table IDs. No Brevo connection is available, so newsletter writes target 9_Newsletter.
- The PDF is in private storage. The own-domain guide endpoint requires an expiring, server-issued permission tied to a saved request. Direct access without submission returns 403.
- Kevin Varend's biography now says he has worked across 60+ countries.

## Forms held pending decisions
- A prepared database-backed limiter allows five submissions per hashed IP per ten minutes. Website activation remains off until the owner answers the approval question.
- No email sender is configured. Website activation remains off until email is configured or the owner approves saving with an explicit email-unavailable warning.
- No email copies or team notifications were sent. No successful browser form submission or authorized PDF download is claimed.

## Tests
- Ten HTTP redirect/sitemap regressions passed.
- Eighteen data, form validation and destination rule tests passed.
- Live anonymous database reads confirmed all current names, titles, biographies, groups, dates and sessions match the seed exactly; private permission and anti-spam rows were not exposed.
- All 13 content/forwarder routes have source-editing markers and route metadata. All 17 internal links/anchors resolve.
- Public pages checked at 390px, 768px and 1440px: no overflow, broken images or page errors. Mobile menu and keyboard agenda passed. Forwarder HTML was checked separately after restoring automatic forwarding.
- Contact and guide browser test submissions returned the intentional unavailable state. Invalid input returned 422; cross-origin submissions returned 403; unauthorized PDF access returned 403.
- Two separate Airtable integration records were created and read back, one contact and one guide. Both were deleted; a filtered list confirmed none remain. These were direct integration checks, not successful end-to-end browser submissions.
- Visual editor readiness is improved: native text, images and sections carry source-editing markers. Actual selection and saved edits within Lovable's visual editor could not be exercised from the app browser and are not claimed as verified. Database-driven text must be edited as database rows.

## Asset exceptions
The uploaded logos/press/the-new-york-times-logo.png and logos/room/the-new-york-times-logo.png are the T symbol, not the requested full wordmark. The existing full wordmark is retained; a high-resolution full wordmark is still needed.

The following real supplied logos are below a crisp 2x target at the current tile size. They are shown as supplied, not replaced by invented marks:
- logos/room/bunq-logo.png (187 x 78)
- logos/room/jindal-global-university-logo.png (216 x 70)
- logos/room/g42-logo.png (153 x 90)
- logos/room/unternehmertum-logo.png (159 x 92)
- logos/room/animoca-brands-logo.png (174 x 100)
- logos/room/unops-logo.png (246 x 39)
- logos/room/un-global-compact-logo.png (228 x 68)
- logos/room/newsweek-logo.png (242 x 63)
- logos/room/eccc-logo.png (236 x 78)
- logos/room/silo-ai-logo.png (166 x 43)
- logos/room/skeleton-technologies-logo.png (189 x 36)
- logos/press/european-brain-council-logo.png (225 x 225 canvas; visible mark about 181 x 105)

Dieter Schwarz Foundation is intentionally omitted. No speaker portrait or 2027 partner logo is missing from this upload. The original substitute event photographs remain because the archive contains no replacement event photography.

Nothing published or deployed.
