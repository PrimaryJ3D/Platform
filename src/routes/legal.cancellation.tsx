import {createFileRoute} from "@tanstack/react-router";
import {pageHead} from "@/lib/public-pages";
export const Route = createFileRoute("/legal/cancellation")({head: () => pageHead("/legal/cancellation"), component: LegalCancellationPage});
function LegalCancellationPage() {
return <>
<section className="page-intro"><div className="container"><p className="eyebrow">J3D.AI - Legal</p><h1>Cancellation Policy</h1><p className="lede">Event Cancellation Policy · J3D.AI Labs OÜ · Version 1.0</p><p className="section-note">Last updated: 1 September 2026</p></div></section>


<section className="section"><div className="container"><div className="legal">
<p>Applies to all events organised by J3D.AI Labs OÜ (registry code 16727690, Vindi 9-41, 11315 Tallinn, Estonia), including the J3D.AI House of Collaboration. "Participant" means the person or organisation named on the booking.</p>
<h2>1. Cancellation by the Participant</h2>
<p>All bookings are final. Fees are non-refundable in whole or in part, irrespective of the date of cancellation or of non-attendance. This reflects the nature of the residency: places are limited and costs are committed to suppliers on confirmation of booking.</p>
<p>Where a booking is paid in instalments, the full balance remains payable notwithstanding cancellation or non-attendance.</p>
<h2>2. Substitution</h2>
<p>The pass is personal to the named Participant. Substitution is not a right and is possible only with the Organiser's prior written consent, which may be withheld. Any substitute is subject to the same qualification review as an original applicant. No fee applies where consent is granted.</p>
<h2>3. Cancellation or postponement by J3D.AI Labs OÜ</h2>
<p>J3D.AI Labs OÜ may cancel or postpone an event up to 30 days before the start date, in particular where the venue becomes unavailable or in cases of force majeure.</p>
<p>In the event of cancellation, the Participant receives, at the Organiser's election, either a credit valid for the next edition or a refund of fees paid less any sums already irrecoverably committed to third-party suppliers, in particular accommodation. The Organiser will use reasonable efforts to recover such sums.</p>
<p>Where an event is postponed, passes remain valid for the new dates. A Participant who cannot attend the new date may, within 14 days of being notified, request a credit valid for the next edition or a refund of fees paid less any sums already irrecoverably committed to third-party suppliers.</p>
<h2>4. Force majeure</h2>
<p>Force majeure includes epidemic or pandemic and related public-health measures, war, civil unrest, terrorism, government action, travel restrictions, strikes, natural disaster, and failure of critical infrastructure. Where an event cannot proceed for such reasons, Section 3 applies and neither party is liable for consequential loss.</p>
<h2>5. Programme, speaker and venue changes</h2>
<p>J3D.AI Labs OÜ reserves the right to amend the programme, substitute speakers, and change session times, formats or the venue at short notice, provided the overall value of the event to the Participant remains equivalent. Participants will be informed of material changes to date or location in good time. Such changes do not give rise to a right of cancellation or refund.</p>
<h2>6. Travel, accommodation and ancillary costs</h2>
<p>Participants are responsible for their own travel, visa and insurance arrangements. J3D.AI Labs OÜ does not reimburse travel, accommodation booked independently, or other costs incurred in connection with a cancelled, postponed or amended event. Participants are advised to hold appropriate event-cancellation insurance.</p>
<h2>7. Visa and travel documents</h2>
<p>Participants are responsible for obtaining any visa or travel documents required. The Organiser provides an invitation letter on request but gives no warranty as to the outcome or timing of any visa decision. Where a Participant is unable to attend because a visa is refused or is not issued in time, Sections 1 and 2 apply and no refund is due.</p>
<h2>8. Limitation of liability</h2>
<p>The total liability of J3D.AI Labs OÜ arising from cancellation, postponement or amendment is limited to the fees actually received from the Participant for that event. This limitation does not apply to liability for intent or gross negligence, for injury to life, body or health, or to any liability that cannot be limited under applicable mandatory law.</p>
<h2>9. Right of withdrawal (consumers)</h2>
<p>Under §53(4) of the Estonian Law of Obligations Act, implementing Article 16(l) of Directive 2011/83/EU, the 14-day right of withdrawal does not apply to contracts for leisure services provided on a specific date or during a specific period. Bookings are therefore subject to Sections 1-2 above.</p>
<h2>10. Refund processing</h2>
<p>Approved refunds are issued to the original payment method within 30 days of confirmation, in the currency of the original transaction. Exchange-rate movements and payment-provider fees are borne by the Participant.</p>
<h2>11. Governing law</h2>
<p>This policy is governed by Estonian law. The courts of Tallinn have exclusive jurisdiction, save that consumers retain the protections of the mandatory law of their country of residence. Where this policy conflicts with the <a href="/legal/terms">Terms &amp; Conditions</a> of sale, the Terms &amp; Conditions prevail.</p>
</div></div></section>


</>;
}
