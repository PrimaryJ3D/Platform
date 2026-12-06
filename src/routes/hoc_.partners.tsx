import {createFileRoute} from "@tanstack/react-router";
import {pageHead} from "@/lib/public-pages";
import {CtaBand,LogoGrid,RoomOrganisations} from "@/components/public-content";
import {publicContentQuery} from "@/lib/public-content.queries";
import {useSuspenseQuery} from "@tanstack/react-query";
export const Route = createFileRoute("/hoc_/partners")({head: () => pageHead("/hoc/partners"), component: HocPartnersPage, loader: ({context}) => context.queryClient.ensureQueryData(publicContentQuery), errorComponent: () => <p>Content could not be loaded. Please try again.</p>});
function HocPartnersPage() {
const {data} = useSuspenseQuery(publicContentQuery);
return <>
<section className="page-intro"><div className="container"><p className="eyebrow">Partners and the room</p><h1>In good company.</h1><p className="lede">Shared ambition. Different capabilities. A platform for partnerships that last.</p></div></section>


<section className="section"><div className="container"><div className="section-heading"><p className="eyebrow">Partnership · Davos 2027</p><h2>Partners for 2027</h2></div><LogoGrid organisations={data.organisations.filter((o) => o.edition === "2027")} /></div></section>


<section className="section surface"><div className="container"><p className="eyebrow">The room · Davos 2026</p><h2>Who was in the room in 2026</h2><p className="lede">A selection of the organisations and governments in the room in January 2026.</p><div className="partner-groups"><RoomOrganisations organisations={data.organisations} /></div></div></section>


<section className="section navy"><div className="container"><p className="eyebrow">What partners get</p><h2>Access that becomes outcomes.</h2><div className="outcomes"><div className="outcome"><h3>Government and policy access</h3></div><div className="outcome"><h3>Private capital introductions</h3></div><div className="outcome"><h3>Cross-border deal flow</h3></div><div className="outcome"><h3>A closed high-trust room</h3></div><div className="outcome"><h3>Stage and platform visibility</h3></div><div className="outcome"><h3>Year-round intelligence</h3></div></div></div></section>


<CtaBand className="section closing light-gradient"><div className="container"><p className="eyebrow">Partnership</p><h2>Bring your ambition to the House.</h2><div className="actions"><a className="button button-primary" href="https://calendly.com/j3d-ai/hoc" rel="noopener noreferrer" target="_blank">Book a partnership call with our team</a></div></div></CtaBand>


</>;
}
