# Website and deck data standard

## Ownership and delivery

The Speakers table is the website and deck standard across editions. For 2027, speakers and delegates who speak each arrive through their own form. The HoC 2027 mail merge remains the master record. Website and deck exports must use approved public records, not unrestricted mail-merge data.

No Airtable connection is available to this project yet. The local datasets below feed the preview only; they are not connected to Airtable and do not modify the master record.

## Speakers

Required Airtable fields: Name, Title, Organisation, Photo (attachment), Alt Text, Biography, Edition (multiple editions), Visibility (public/private).

`src/lib/room-data.json` records these fields, with an optional WebP photo alternative. Public rendering respects Visibility, retains the supplied display order and never displays Edition. An empty Edition array for previous speakers means the actual edition is unknown, not inferred. Missing photos remain visibly unavailable rather than using a fabricated likeness. The existing portraits are 480px sources displayed at 150px; request clean, face-centred originals of at least 300px square for missing portraits.

## Organisations

Required Airtable fields: Name, Logo, Alt Text, Edition, Group, Visibility. `src/lib/organisations-data.json` feeds the 2027 partners and 2026 room separately. Missing logos use organisation names until approved artwork arrives.

## Sessions

Required Airtable fields: Date, Day, Theme, Start Time, End Time, Session Title, Invitation Note, Visibility. `src/lib/sessions-data.json` feeds the five daily accordion rows, in chronological order. All rows start closed; the native disclosure controls support keyboard access.

## Submission destinations

Known base from the supplied application links: `app1PFygdKIVq22Sc`. This has not been verified through the Airtable API.

Required target tables, with actual `tbl...` IDs still to be supplied or discovered after connection:
- Contact: Name, Email, Organisation, Message, Consent, Submitted At, Source URL, Notification Status.
- Field Guide: Name, Email, Organisation, Consent, Submitted At, Source URL, Notification Status.
- Newsletter: Email, Consent, Submitted At, Source URL, Notification Status.

The Contact, Field Guide and Newsletter forms are first-party HTML, without an iframe or Airtable branding, and POST to `/api/public/enquiry`. Apply and media accreditation remain direct links to the existing Airtable forms. No success or delivery is claimed while configuration is absent.

Required secrets: connector-managed `AIRTABLE_API_KEY`; existing `LOVABLE_API_KEY` is already configured. After linking, use the exact secret name returned by the connector if it differs. The key needs record-write access to the three submission tables and schema/read access if table discovery and public-data sync are required.

Also required before accepting submissions: field-guide PDF/download destination, chosen team notification inbox and delivery service, and an approved rate-limit strategy. Do not silently replace Airtable with another storage destination. A stored backup could preserve leads if Airtable delivery fails, but must be approved separately.