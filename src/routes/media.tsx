import {createFileRoute} from "@tanstack/react-router";
import {pageHead} from "@/lib/public-pages";
import yipPhoto from "@/assets/founders/yip-thy-diep-ta-j3d-ai-ceo-960.jpg.asset.json";
import yipWebp from "@/assets/founders/yip-thy-diep-ta-j3d-ai-ceo-960.webp.asset.json";
import kevinPhoto from "@/assets/founders/kevin-varend-j3d-ai-managing-director-960.jpg.asset.json";
import kevinWebp from "@/assets/founders/kevin-varend-j3d-ai-managing-director-960.webp.asset.json";
import {OptionCard} from "@/components/public-content";
import {FeaturedLogos} from "@/components/featured-logos";
export const Route = createFileRoute("/media")({head: () => pageHead("/media"), component: MediaPage});
function MediaPage() {
return <>
<section className="page-intro"><div className="container"><p className="eyebrow">J3D.AI and House of Collaboration</p><h1>The press room.</h1><p className="lede">Press enquiries, founder profiles and media accreditation for House of Collaboration 2027.</p></div></section>


<section className="section surface"><div className="container"><div className="cards"><OptionCard className="card"><h2>Press enquiries</h2><p>Interviews, commentary and media requests.</p><div className="actions"><a href="mailto:press@j3d.ai" className="button button-primary">press@j3d.ai</a></div></OptionCard><OptionCard className="card"><h2>Media kit</h2><p>Request brand logos, event photography and fact sheets.</p><div className="actions"><a href="mailto:press@j3d.ai?subject=Media%20kit%20request" className="button button-outline">Request media kit</a></div></OptionCard><OptionCard className="card"><h2>Speaker bureau</h2><p>Keynotes, panels and commentary from our team.</p><div className="actions"><a href="https://calendly.com/j3d-ai/hoc" className="button button-outline" target="_blank" rel="noopener noreferrer">Speaking enquiry</a></div></OptionCard></div></div></section>


<section className="section" id="media-accreditation"><div className="container"><p className="eyebrow">Press · Accreditation</p><h2>Media Accreditation - House of Collaboration 2027</h2><p className="lede">House of Collaboration 2027, 17 to 21 January 2027, Talstrasse 52, 7270 Davos. Accreditation is free, personal and granted per day in writing.</p><div className="actions"><a href="https://airtable.com/app1PFygdKIVq22Sc/pagn7SumhphcO9Lyv/form" className="button button-primary" target="_blank" rel="noopener noreferrer">Apply for media accreditation</a></div><div className="policy-grid"><div><h3>Access</h3><ul><li>Media access runs 10:00 to 15:30 daily.</li><li>Access is only possible with a valid HoC 2027 media badge, worn visibly at all times. The badge is personal and cannot be transferred.</li><li>Badges are collected at the registration desk on your first day, against photo ID. No badge, no access. Lost badges must be reported to the registration desk immediately.</li><li>Your accreditation confirmation lists the days and sessions you may attend.</li></ul></div><div><h3>On the record</h3><ul><li>Sessions are recorded and are on record by default.</li><li>On-stage speakers may be quoted.</li><li>Delegates are never named or quoted without their consent.</li><li>Closed formats, including dinners, breakfasts, convenings and roundtables, are off limits unless the host invites media in writing.</li></ul></div><div><h3>Recording and interviews</h3><ul><li>No recording of the audience or of side conversations.</li><li>Camera and production crew only as approved in advance.</li><li>No livestream without written approval.</li><li>Interview requests go through press@j3d.ai .</li></ul></div><div><h3>Publication</h3><ul><li>Embargoes are respected.</li><li>Please send a courtesy copy of published links to press@j3d.ai .</li><li>Accreditation may be revoked for breach of these guidelines.</li></ul></div></div><p className="section-note">Media and press enquiries: <a href="mailto:press@j3d.ai" className="text-link">press@j3d.ai</a></p></div></section>


<section className="section surface"><div className="container"><div className="section-heading"><p className="eyebrow">Press · The founders</p><h2>Founder press profiles</h2></div><div className="hosts"><article className="host"><picture className="founder-photo"><source srcSet={yipWebp.url} type="image/webp" /><img alt="Yip Thy Diep Ta, Co-Founder and CEO of J3D.AI" decoding="async" width={480} height={480} src={yipPhoto.url} loading="lazy" /></picture><h3>Yip Thy Diep Ta</h3><p>Co-Founder and CEO</p><p>Former McKinsey &amp; Company consultant and Rocket Internet operator. INSEAD MBA. Founder of DLT Talents. Co-founder of J3D.AI and House of Collaboration.</p><p><a href="https://www.linkedin.com/in/beautifulbrains/" className="text-link" target="_blank" rel="noopener noreferrer">LinkedIn</a></p></article><article className="host"><picture className="founder-photo"><source srcSet={kevinWebp.url} type="image/webp" /><img alt="Kevin Varend, Co-Founder and Managing Director of J3D.AI" decoding="async" width={480} height={480} src={kevinPhoto.url} loading="lazy" /></picture><h3>Kevin Varend</h3><p>Co-Founder and Managing Director</p><p>Co-founder of J3D.AI and House of Collaboration and founding member of the Estonian Leap Programme. Vice Chair, Europe India Centre for Business &amp; Industry. UC Berkeley and Maastricht University.</p><p><a href="https://www.linkedin.com/in/kevinvarend/" className="text-link" target="_blank" rel="noopener noreferrer">LinkedIn</a></p></article></div></div></section>


<FeaturedLogos/>


</>;
}
