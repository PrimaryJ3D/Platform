import {createFileRoute} from "@tanstack/react-router";
import {pageHead} from "@/lib/public-pages";
import {DayAccordion,OptionCard,PersonGrid,RoomOrganisations} from "@/components/public-content";
import {publicContentQuery} from "@/lib/public-content.queries";
import {useSuspenseQuery} from "@tanstack/react-query";
export const Route = createFileRoute("/hoc_/join")({head: () => pageHead("/hoc/join"), component: HocJoinPage, loader: ({context}) => context.queryClient.ensureQueryData(publicContentQuery), errorComponent: () => <p>Content could not be loaded. Please try again.</p>});
function HocJoinPage() {
const {data} = useSuspenseQuery(publicContentQuery);
return <>
<section className="page-intro"><div className="container"><p className="eyebrow">Join the House</p><h1>Three ways in.</h1><p className="lede">Access is by application. A curated room begins with the right people.</p></div></section>


<section className="section"><div className="container"><div className="cards"><OptionCard className="card"><p className="number-label">01</p><h2>Delegate</h2><p>Day or week access to a curated room, with matchmaking and conversations that matter.</p><div className="actions"><a href="https://airtable.com/app1PFygdKIVq22Sc/pagKpwlgJmumn1Uwq/form" className="button button-primary" target="_blank" rel="noopener noreferrer">Apply as a delegate</a></div></OptionCard><OptionCard className="card"><p className="number-label">02</p><h2>Residency</h2><p>Make the House your base for the Davos week. Apply for a residency and a place in the community.</p><div className="actions"><a href="https://airtable.com/app1PFygdKIVq22Sc/pagKpwlgJmumn1Uwq/form" className="button button-primary" target="_blank" rel="noopener noreferrer">Apply for a residency</a></div></OptionCard><OptionCard className="card"><p className="number-label">03</p><h2>Partnership</h2><p>Bring a session, a delegation, a reception or a dinner. Build the week around a shared outcome.</p><div className="actions"><a href="/hoc/partners" className="button button-outline">Explore partnership</a></div></OptionCard></div></div></section>


<section className="section surface" id="agenda"><div className="container"><p className="eyebrow">17-21 January 2027</p><h2>The week, day by day</h2><p className="lede">Five summit days, with networking between sessions and partner-hosted gatherings by invitation.</p><p className="section-note"><a href="https://lu.ma/davos27" className="text-link" target="_blank" rel="noopener noreferrer">Times and registration on Luma</a></p><div className="accordion"><DayAccordion days={data.days} /></div></div></section>


<section className="section navy"><div className="container"><p className="eyebrow">How it works</p><h2>A considered invitation.</h2><div className="steps"><div><p className="number-label">01</p><h3>Apply</h3><p>Tell us who you are, what you are working on and why the House is the right room.</p></div><div><p className="number-label">02</p><h3>We review</h3><p>Our team reviews each application for fit and the conversations you can contribute to.</p></div><div><p className="number-label">03</p><h3>We brief you</h3><p>If invited, you receive a personal briefing and the details you need for the week.</p></div></div><div className="actions"><a href="https://airtable.com/app1PFygdKIVq22Sc/pagKpwlgJmumn1Uwq/form" className="button button-primary" target="_blank" rel="noopener noreferrer">Apply</a></div><p className="section-note">Journalists: <a href="/press" className="text-link">apply for media accreditation</a>.</p><p className="location-line">Talstrasse 52, 7270 Davos - four minutes on foot from the Congress Centre.</p></div></section>


</>;
}
