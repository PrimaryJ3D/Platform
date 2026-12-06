import {createFileRoute} from "@tanstack/react-router";
import {pageHead} from "@/lib/public-pages";
import yipPhoto from "@/assets/founders/yip-thy-diep-ta-j3d-ai-ceo-960.jpg.asset.json";
import yipWebp from "@/assets/founders/yip-thy-diep-ta-j3d-ai-ceo-960.webp.asset.json";
import kevinPhoto from "@/assets/founders/kevin-varend-j3d-ai-managing-director-960.jpg.asset.json";
import kevinWebp from "@/assets/founders/kevin-varend-j3d-ai-managing-director-960.webp.asset.json";
import {CtaBand,OptionCard,StatStrip} from "@/components/public-content";
export const Route = createFileRoute("/hoc_/why")({head: () => pageHead("/hoc/why"), component: HocWhyPage});
function HocWhyPage() {
return <>
<section className="page-intro"><div className="container"><p className="eyebrow">Why the House</p><h1>Collaboration should create more value than competition.</h1></div></section>
<section className="section"><div className="container"><div className="section-heading"><p className="eyebrow">The hosts</p><h2>The people behind the House.</h2></div><div className="hosts"><OptionCard className="host card"><picture className="founder-photo"><source srcSet={yipWebp.url} type="image/webp" /><img alt="Yip Thy Diep Ta, Co-Founder and CEO of J3D.AI" decoding="async" width={480} height={480} src={yipPhoto.url} /></picture><h3>Yip Thy Diep Ta</h3><p>Co-Founder and CEO</p><p>Former McKinsey and Rocket Internet. INSEAD MBA, founder of DLT Talents, TEDx MIT speaker and Guinness World Record holder.</p><p><a className="text-link" href="https://www.linkedin.com/in/beautifulbrains/" rel="noopener noreferrer" target="_blank">LinkedIn</a></p></OptionCard><OptionCard className="host card"><picture className="founder-photo"><source srcSet={kevinWebp.url} type="image/webp" /><img alt="Kevin Varend, Co-Founder and Managing Director of J3D.AI" decoding="async" width={480} height={480} src={kevinPhoto.url} /></picture><h3>Kevin Varend</h3><p>Co-Founder and Managing Director</p><p>Founding member of the Estonian Leap Programme. Vice Chair, Europe India Centre for Business and Industry. UC Berkeley, has worked across 60+ countries.</p><p><a className="text-link" href="https://www.linkedin.com/in/kevinvarend/" rel="noopener noreferrer" target="_blank">LinkedIn</a></p></OptionCard></div></div></section>


<section className="section surface"><div className="container"><div className="story"><p className="eyebrow">The thesis · Public-private partnership</p><h2>Why public-private partnership</h2><p>Governments set direction. Companies build capabilities. Investors make scale possible. Lasting progress needs all three in the same conversation, working towards a shared outcome.</p></div><div className="story"><h2>What we changed</h2><p>We built an execution platform rather than another conference. Summit sessions create a common agenda. Roundtables focus the questions. Receptions and dinners make room for trust.</p></div><div className="story"><h2>Antifragility and the room we curate</h2><p>A diverse, high-trust room is stronger because its members bring different perspectives. Cybernetic foresight, emotional wisdom and technology mastery turn uncertainty into the capacity to act.</p></div><div className="story"><h2>How a week becomes outcomes</h2><p>Preparation starts before Davos. The room is curated around the people, capabilities and opportunities that belong together. Conversations during the week become relationships, introductions and work that continues afterwards.</p></div></div></section>





<section className="section navy"><div className="container"><p className="eyebrow">The 2026 edition</p><StatStrip className="stats"><div className="stat"><strong>850+</strong><span>delegates</span></div><div className="stat"><strong>70+</strong><span>countries</span></div><div className="stat"><strong>120+</strong><span>speakers</span></div><div className="stat"><strong>25+</strong><span>partners</span></div><div className="stat"><strong>100M+</strong><span>media impressions</span></div></StatStrip></div></section>


<CtaBand className="section closing light-gradient"><div className="container"><p className="eyebrow">House of Collaboration 2027</p><h2 className="two-tone">Join us in Davos,<span className="tone-2">17-21 January 2027.</span></h2><div className="actions"><a className="button button-primary" href="/hoc/join">Join</a><a className="button button-outline" href="/hoc/partners">Explore partnership</a></div></div></CtaBand>


</>;
}
