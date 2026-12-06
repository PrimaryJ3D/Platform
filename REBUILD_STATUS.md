# Public rebuild - 6 December 2026

Not published or deployed. Paused at the owner's phase 6 credential stop point.
The legacy src/j3d-site.html and the existing /verify route are unchanged.

## Phase 1 - Routes and architecture
Implemented twelve public route partials under src/pages, served through the existing renderer and splat route. Existing permanent redirects, query preservation, host rules and index.html handling were retained. Added the requested HoC aliases. Retired public pages forward to the new structure. Metadata fields include title, description, canonical, OG type/image and JSON-LD type. The sitemap was synchronised with the route migration so the saved redirect regression suite remains valid.

## Phase 2 - Shared design system
Implemented the requested palette, typography, 1180px width and 20px radius in a shared stylesheet. Added separate brand headers, sticky HoC navigation, mobile menu, shared four-column footer, visible keyboard focus and reduced-motion support. Real existing SVG brand artwork is reused. WCAG AA certification and real OS/device coverage have not been completed.

## Phase 3 - HoC landing
Implemented the ordered hero, details strip, 2026 numbers, six-logo selection, formats, featured-in band, field-guide form and closing invitation. Hero uses a real existing 2026 panel photo as a temporary substitute: no identifiable ministerial reception source is available in the repository. Missing featured-in logos show organisation names rather than fabricated marks. The field-guide delivery remains disconnected.

## Phase 4 - HoC subpages and media
Implemented Join, The Room, Partners, Why the House and Contact, plus the press room and its full accreditation policy. Exact supplied speaker cards are separated into confirmed and previous groups; confirmed names are sorted by last name. Partner categories distinguish the 2027 partners from the 2026 public-sector room. Forms and application links are present. No prices or CHF text appear in served pages. /press retains immediate location.replace forwarding and a fallback, now sourced from its partial.

The published-100 section is assembled from organisations and speaker names already in the legacy source, not a separately authenticated 2026 published list. Owner approval or an authoritative 100-entry file is needed before treating it as the official longlist. Four session-impression positions currently reuse two photos because four distinct source images are unavailable.

## Phase 5 - J3D.AI landing
Implemented a single landing page with a different existing 2026 photo, proof numbers, three-service table, approach, HoC band, organisation slider, ten attributed testimonial excerpts, featured-in band, three involvement options, contact form and newsletter form. The required company paragraph is preserved verbatim. No separate team, case-study, report or whitepaper sections are served.

## Phase 6 - Forms and links - paused
Apply, media accreditation and hotel badge remain plain Airtable hyperlinks. Only the specified Calendly URL is used in served pages. Own-brand contact, field-guide and newsletter forms post to /api/public/enquiry. Server validation, strict unknown-field rejection, explicit consent, same-origin checks, size limits and honeypot handling are implemented. Visible error states are tested. The endpoint deliberately returns 503 for legitimate submissions until the complete delivery path exists: it never claims to have saved or emailed data.

Required to continue:
- Create or grant access to an Airtable connection at https://lovable.dev/connectors/airtable/connect?workspace=wGgTXpXoni5I5RTqls5Q . No accessible Airtable connection currently exists.
- The connector supplies server-only AIRTABLE_API_KEY and LOVABLE_API_KEY. Do not paste private keys into chat or code.
- Confirm the accessible base, expected to be app1PFygdKIVq22Sc, and give the table ID for a proposed Website Enquiries table. Required fields: Kind (contact / field-guide / newsletter), Name, Email, Organisation, Message, Consent, Source URL, Submitted At, Notification Status. Existing equivalent fields can be mapped instead.
- Confirm the notification inbox, and provide an email delivery connection or service. The brief names davos@j3d.ai and hello@j3d.ai but does not choose the team notification inbox or delivery provider.
- Supply the Davos field-guide PDF or download destination.
- Approve a rate-limit approach. Lovable has no standard backend rate-limit primitive. An in-memory per-worker limit is only best-effort and does not coordinate across instances; a durable external limiter is required for enforceable limits. Neither has been implemented without approval.
- Real successful submission, Airtable readback and team notification cannot be tested before the above is configured.

## Phase 7 - SEO and AEO - pending
Not started after the phase 6 stop point. Basic unique page metadata exists from phase 1, and the sitemap matches the new canonical route list. Detailed Organization/Event/FAQ/Person/Organization/Breadcrumb JSON-LD, unique per-page share images, the new llms.txt, full AI-crawler review, full asset-name migration and Lighthouse work are outstanding. The existing robots.txt and llms.txt remain unchanged.

## Phase 8 - Final reviews - pending
Not started as a complete phase after the stop point. Interim regression checks were run to protect completed work:
- 9 Python redirect tests passed, including all requested new HoC aliases with uppercase paths, trailing slash and query-string preservation, retained host handling, sitemap canonical-200 entries and real unknown-path 404 responses.
- 7 validation tests passed, including consent, invalid email, message bound, no password, no payment data and newsletter handling.
- Chromium checks exercised the 11 non-redirect content pages at 390, 768 and 1440px; all served 200 and one h1, with no page JavaScript errors or broken decoded images. Mobile navigation worked.
- A real contact-form submission showed the intended disconnected error; it did not write or email data.
- Privacy table overflow on 390px was found and corrected in shared CSS, then rechecked.

Remaining: complete security/SEO review, exhaustive link and anchor audit, native iOS/Android/Windows/macOS testing, browser coverage and mobile Lighthouse measurements. No score above 90 is claimed.

## Required media uploads
- High-resolution 2026 ministerial reception photograph for the HoC hero.
- Four distinct 2026 session-impression photos. Existing hero substitutes are only 779x380 and 828x540, so higher-resolution event originals are recommended.
- Portraits: Shashwat Goenka, Anna Sophie Herken, Dr Mario Nava, H.E. Paulius Petrauskas, Dr Michiel Scheffer, H.E. Sviatlana Tsikhanouskaya, Khaled Al Huraimel, Paul Polman, H.E. Le Anh Tuan.
- 2027 logos: AIT Austrian Institute of Technology, European Centre for AI Excellence, Ecole des Ponts, Egon Zehnder, High Technology Park of the Kyrgyz Republic, Netlight, ReTech Center, Zumtobel Group.
- Other missing marks: Xinhua, World Health Organization, European Brain Council, Ministry of Foreign Affairs of Estonia, Ministry of Economic Affairs and Communications, e-Residency, ITL, ESMT Berlin, CGTN, Dieter Schwarz Foundation, Allianz, Deloitte, Palo Alto Networks, Swisscom, Horasis.
- The Washington Post short mark. The existing room sheet contains only its full wordmark, which is temporarily reused.

## Reference access
The Claude reference link was fetched and opened in Chromium, but its content was blocked by security verification. Layout follows the written brief and existing brand artwork; no Global Conversations structure or naming was copied.

## Requested delta - 6 December 2026

This section supersedes the earlier rebuild details where changed. Nothing was published or deployed.

- Footer reduced to House of Collaboration, J3D.AI and Media. All retired badge mentions and links removed from served pages. The archival source remains untouched.
- The Room uses one grid of 24 speakers in the specified order, with biographies and 150px circular portraits from existing 480px sources. Nine portraits remain missing and show initials. Removed speaker years, status markers, edition splits and the published-100 chips. The full supplied biographies wrap naturally rather than being cut off to force two lines.
- Partners now has ten government flags, ten media/academia/institution entries including e-Residency and ITL, and eight multilateral entries. Removed the Estonian public-sector group. Added the supplied selection introduction.
- Hosts moved directly below the Why page intro in two cards with circular portraits. Added the supplied credentials. Kevin's numerical country count was omitted to follow the no-person-statistics rule.
- Join has the closed, keyboard-accessible day-by-day agenda, all supplied sessions and invitation notes, and Luma registration. The HoC hero links directly to the agenda.
- Structured local Speakers, Organisations and Sessions data now feed the relevant pages. AIRTABLE_DATA_STANDARD.md documents the website/deck standard, publication rules and 2027 mail-merge ownership. Actual Airtable tables, speaker/delegate form connections and master-record sync remain unconfigured without access.
- First-party contact, field-guide and newsletter forms remain without Airtable branding or iframes. They still fail closed, with no successful write or notification claimed. No accessible Airtable connection exists. AIRTABLE_API_KEY and actual target table IDs are required; LOVABLE_API_KEY is already configured. Expected base from supplied links: app1PFygdKIVq22Sc, not yet API-verified.
- All 13 requested retired addresses return 301 to the specified destinations. Existing redirects retained, except the explicitly requested correction of /residency to /hoc/join.
- Ten HTTP regression tests and twelve data/validation tests passed. Crawl of twelve sitemap pages plus /verify and every linked same-origin page found no 404, empty content or dead anchor. Deliberately unknown paths still correctly return 404.
- Chromium checks at 390px, 768px and 1440px found no overflow, broken images or page errors. Agenda keyboard opening and real disconnected-form error verified. Latest preview checks passed.

Missing media still required for the current served site: nine speaker portraits; eight 2027 partner logos; e-Residency, ITL, Xinhua, World Health Organization, European Brain Council, Ministry of Foreign Affairs of Estonia, ESMT Berlin, CGTN, Dieter Schwarz Foundation, Allianz, Deloitte, Palo Alto Networks, Swisscom and Horasis logos; Washington Post short mark; ministerial reception hero original; and four distinct session-impression originals. Ministry of Economic Affairs and Communications artwork is no longer required by this delta because its card was removed.
