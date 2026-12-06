import {createFileRoute} from "@tanstack/react-router";
import {pageHead} from "@/lib/public-pages";
import {DayAccordion,PersonGrid,RoomOrganisations} from "@/components/public-content";
import {publicContentQuery} from "@/lib/public-content.queries";
import {useSuspenseQuery} from "@tanstack/react-query";
export const Route = createFileRoute("/hoc_/the-room")({head: () => pageHead("/hoc/the-room"), component: HocTheRoomPage, loader: ({context}) => context.queryClient.ensureQueryData(publicContentQuery), errorComponent: () => <p>Content could not be loaded. Please try again.</p>});
function HocTheRoomPage() {
const {data} = useSuspenseQuery(publicContentQuery);
return <>
<section className="page-intro"><div className="container"><p className="eyebrow">Previous and upcoming speakers</p><h1>Who you will be sitting with.</h1><p className="lede">Ministers, founders, scientists and investors. A selection of the people who make the House a room for lasting partnerships. The rest of the room stays private.</p></div></section>


<section className="section surface"><div className="container"><PersonGrid speakers={data.speakers} /><p className="section-note">Organisations and governments in the room are on the <a href="/hoc/partners" className="text-link">partners page</a>.</p></div></section>


</>;
}
