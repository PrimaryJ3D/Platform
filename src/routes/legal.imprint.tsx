import {createFileRoute} from "@tanstack/react-router";
import {pageHead} from "@/lib/public-pages";
export const Route = createFileRoute("/legal/imprint")({head: () => pageHead("/legal/imprint"), component: LegalImprintPage});
function LegalImprintPage() {
return <>
<section className="page-intro"><div className="container"><p className="eyebrow">J3D.AI - Legal</p><h1>Imprint</h1></div></section>


<section className="section"><div className="container"><div className="legal">
<p>Published in accordance with the Estonian Commercial Code, the Estonian Information Society Services Act, and Article 5 of Directive 2000/31/EC on electronic commerce.</p>
<h2>Company</h2>
<p><strong>J3D.AI Labs OU</strong><br />Legal form: Osaühing (private limited company), Republic of Estonia<br />Registered office: Vindi 9-41, 11315 Tallinn, Estonia<br />Estonian Commercial Register code: 16727690<br />Registrar: Tartu County Court Registration Department (Tartu Maakohtu registriosakond)</p>
<h2>VAT</h2>
<p>Estonian VAT identification number: <strong>EE102611818</strong></p>
<p>We hold a separate Swiss VAT registration, CHE-293.776.247 MWST, used solely for event services physically supplied in Switzerland (the House of Collaboration in Davos), which are subject to Swiss VAT at 8.1%. All other services are invoiced from Estonia under our Estonian VAT number.</p>
<h2>Management board</h2>
<p>Yip Thy-Diep Ta - Co-founder and Chief Executive Officer<br />Kevin Varend - Co-founder and Managing Director</p>
<p>Each member of the management board may represent the company individually.</p>
<h2>Contact</h2>
<p>General: <a href="mailto:primary@j3d.ai">primary@j3d.ai</a><br />Press: <a href="mailto:press@j3d.ai">press@j3d.ai</a><br />Events: <a href="mailto:davos@j3d.ai">davos@j3d.ai</a></p>
<p>We reply to email enquiries within two business days.</p>
<h2>Supervisory authorities</h2>
<p>Tax: Estonian Tax and Customs Board (Maksu- ja Tolliamet), <a href="https://www.emta.ee" rel="noopener" target="_blank">emta.ee</a><br />Personal data: Estonian Data Protection Inspectorate (Andmekaitse Inspektsioon), <a href="https://www.aki.ee" rel="noopener" target="_blank">aki.ee</a></p>
<h2>Brands</h2>
<p>J3D.AI Labs OU is the registered company. House of Collaboration, Estonian Leap, Deep Tech Castle and VAY Score AI Readiness Scoring are programme and product names operated by J3D.AI Labs OU and are used as unregistered brand names.</p>
<h2>Liability for content</h2>
<p>We prepare the content of this website with care, but we give no warranty as to its accuracy, completeness or currency. Nothing on this site is legal, tax, financial or investment advice.</p>
<h2>Liability for links</h2>
<p>This site links to third-party websites whose content we do not control. Responsibility for that content rests with its provider or operator. We found no unlawful content at the time of linking and will remove any link promptly once we are made aware of an infringement.</p>
<h2>Copyright</h2>
<p>Content created by J3D.AI Labs OU on this site is protected by Estonian and EU copyright law. Reproduction, adaptation, distribution or commercial use beyond what copyright law permits requires our written consent.</p>
<h2>Resolving a concern</h2>
<p>We would rather sort a problem out directly. Write to <a href="mailto:primary@j3d.ai">primary@j3d.ai</a> and we will respond. We do not take part in proceedings before a consumer arbitration board. Consumers in Estonia may also contact the Consumer Disputes Committee at the Consumer Protection and Technical Regulatory Authority (Tarbijakaitse ja Tehnilise Järelevalve Amet), <a href="https://www.ttja.ee" rel="noopener" target="_blank">ttja.ee</a>.</p>
</div></div></section>


</>;
}
