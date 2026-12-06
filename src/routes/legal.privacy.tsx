import {createFileRoute} from "@tanstack/react-router";
import {pageHead} from "@/lib/public-pages";
export const Route = createFileRoute("/legal/privacy")({head: () => pageHead("/legal/privacy"), component: LegalPrivacyPage});
function LegalPrivacyPage() {
return <>
<section className="page-intro"><div className="container"><p className="eyebrow">J3D.AI - Legal</p><h1>Privacy</h1></div></section>


<section className="section"><div className="container"><div className="legal">
<h2>Who we are</h2>
<p>J3D.AI Labs OU, registry code 16727690, Vindi 9-41, 11315 Tallinn, Estonia. We are the controller of the personal data described below. This policy does not cover our employees, job applicants or freelancers, whose data we handle under separate arrangements.</p>
<p>Contact us about your personal data at <a href="mailto:primary@j3d.ai">primary@j3d.ai</a>.</p>
<h2>What we process, why, and for how long</h2>
<div><table><thead><tr><th>What we do</th><th>Data</th><th>Legal basis</th><th>How long we keep it</th></tr></thead><tbody><tr><td>Run and secure our website</td><td>IP address, browser and device data, access logs</td><td>Legitimate interest - operating a secure site</td><td>30 days</td></tr><tr><td>Measure website use</td><td>Cookie identifiers, pages viewed, approximate location</td><td>Your consent</td><td>14 months</td></tr><tr><td>Reply to your enquiries</td><td>Name, contact details, your message</td><td>Legitimate interest, or performance of a contract if you are a client or supplier</td><td>12 months after the matter closes</td></tr><tr><td>Deliver our advisory, scoring and convening services</td><td>Contact details, correspondence, engagement and billing records</td><td>Performance of a contract; legal obligation for accounting records</td><td>7 years for accounting records; 3 years for the rest</td></tr><tr><td>Contact people in relevant professional roles about our services</td><td>Name, job title, employer, business email and phone, professional profile</td><td>Legitimate interest - business-to-business communication (Recital 47 GDPR)</td><td>24 months from last interaction, or immediately if you object</td></tr><tr><td>Send our newsletter and event invitations</td><td>Name, email, organisation</td><td>Your consent</td><td>Until you unsubscribe</td></tr><tr><td>Run events</td><td>Registration details, attendance; dietary or access needs if you give them</td><td>Performance of a contract; consent for optional information and for inclusion on participant lists</td><td>12 months after the event</td></tr><tr><td>Defend legal claims and meet legal obligations</td><td>Whatever is relevant</td><td>Legitimate interest; legal obligation</td><td>Until the limitation period ends</td></tr></tbody></table></div>
<p>You never have to give us personal data. Where a form field is marked required, we cannot deliver that service without it. We do not make automated decisions about individuals.</p>
<h2>Data we don't get from you</h2>
<p>For business development, we sometimes obtain your name, job title, employer and business contact details from commercial business contact data providers, from public company websites and registers, and from partners who name you as a contact.</p>
<p>You can object at any time and we will stop contacting you, with no reason needed. We keep a record of your objection so we don't contact you again.</p>
<h2>Who else sees your data</h2>
<p>Providers who process data on our instructions under written agreements: website hosting and domain services, cloud productivity and storage, customer relationship management and marketing communications, business contact data, event registration and scheduling, web analytics, and freelancers engaged by us.</p>
<p>Also: our own staff on a need-to-know basis; payment providers, banks, accountants and professional advisers, acting as controllers for their own purposes; event sponsors and other participants only if you opt in; public authorities where the law requires it.</p>
<h2>Data outside the EEA</h2>
<p>Some providers are in the United States or the United Kingdom, and some of our freelancers are outside the EEA. Where a country is not covered by a European Commission adequacy decision, we transfer data under Standard Contractual Clauses supported by a transfer impact assessment. Write to us at <a href="mailto:primary@j3d.ai">primary@j3d.ai</a> for a copy of the safeguards in place.</p>
<h2>Your rights</h2>
<p>You can ask us for a copy of your data, or to correct it, delete it, restrict how we use it, or send it to another organisation. You can object to processing based on legitimate interest, and you can always object to direct marketing. Where we rely on consent, you can withdraw it at any time without affecting what we did before. Email <a href="mailto:primary@j3d.ai">primary@j3d.ai</a>.</p>
<p>You can complain to the Estonian Data Protection Inspectorate (Andmekaitse Inspektsioon, <a href="https://www.aki.ee/en/contacts" rel="noopener" target="_blank">www.aki.ee/en/contacts</a>) or the authority in your own country.</p>
<h2>Cookies</h2>
<p>We count visits without identifying you. Google Analytics cookies are set only after you accept analytics in the cookie banner, and you can change that choice at any time through Cookie settings in the footer. We do not use advertising cookies. Forms use your details only for the purpose you consent to. Third-party services linked from the site have their own cookie policies.</p>
</div></div></section>


</>;
}
