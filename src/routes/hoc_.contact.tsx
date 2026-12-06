import {contactOptionsQuery} from "@/lib/form-options.queries";
import {ContactTopic} from "@/components/contact-topic";
import {createFileRoute} from "@tanstack/react-router";
import {pageHead} from "@/lib/public-pages";
import {ContactForm} from "@/components/public-content";
export const Route = createFileRoute("/hoc_/contact")({head: () => pageHead("/hoc/contact"), loader: ({context})=>context.queryClient.ensureQueryData(contactOptionsQuery), errorComponent:()=> <p>The contact form could not be loaded. Please email hello@j3d.ai.</p>, component: HocContactPage});
function HocContactPage() {
return <>
<section className="page-intro"><div className="container"><p className="eyebrow">House of Collaboration and J3D.AI</p><h1>Start a conversation.</h1><p className="lede">Tell us what you are working on and how we can help.</p></div></section>


<section className="section surface"><div className="container"><div className="contact-full-layout"><div><div className="section-heading"><p className="eyebrow">Contact · House of Collaboration</p><h2>Tell us what you need.</h2></div><ContactForm className="form" data-form-kind="contact" action="/api/public/enquiry" method="post"><input type="hidden" name="kind" value="contact" /><input type="hidden" name="source" value="/hoc/contact" /><div className="honeypot" aria-hidden="true"><label>Website<input name="website" autoComplete="off" tabIndex={-1} /></label></div><div className="form-grid"><label>Full Name<input name="name" autoComplete="name" maxLength={100} required /></label><label>Email<input type="email" name="email" autoComplete="email" maxLength={254} required /></label></div><label>Organisation<input name="organisation" autoComplete="organization" maxLength={160} /></label><ContactTopic /><label>Message<textarea name="message" minLength={10} maxLength={4000} required></textarea></label><label className="consent"><input type="checkbox" name="consent" value="yes" required /><span>I agree that J3D.AI may use my details to respond to this request. Read the <a href="/legal/privacy" className="text-link">privacy policy</a>.</span></label><button type="submit" className="button button-primary">Send message</button><p className="form-status" role="status" aria-live="polite"></p></ContactForm></div><div className="contact-details"><p className="eyebrow">Our team</p><h2 className="two-tone">One conversation.<span className="tone-2">Four cities.</span></h2><a href="mailto:davos@j3d.ai" className="text-link">davos@j3d.ai - House of Collaboration</a><a href="mailto:hello@j3d.ai" className="text-link">hello@j3d.ai - J3D.AI</a><div className="cities"><span>Tallinn</span><span>Munich</span><span>Mumbai</span><span>Dubai</span></div><p className="location-line">House of Collaboration<br />17-21 January 2027<br />Talstrasse 52, 7270 Davos<br />Four minutes on foot from the Congress Centre.</p><div className="actions"><a href="https://calendly.com/j3d-ai/hoc" className="button button-outline" target="_blank" rel="noopener noreferrer">Book a partnership call with our team</a></div></div></div></div></section>


</>;
}
