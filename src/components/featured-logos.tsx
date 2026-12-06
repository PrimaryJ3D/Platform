import {FeaturedIn,LogoGrid} from '@/components/public-content';
import wapo from '@/assets/uploaded/logos/room/the-washington-post-logo.png.asset.json';
import wapoWebp from '@/assets/uploaded/logos/room/the-washington-post-logo.webp.asset.json';
import cgtn from '@/assets/uploaded/logos/press/cgtn-logo.png.asset.json';
import cgtnWebp from '@/assets/uploaded/logos/press/cgtn-logo.webp.asset.json';
type Logo={alt:string;src:string;webp:string};
const A='/__l5e/assets-v1/';
const PRESS:Logo[]=[
 {alt:'The New York Times full wordmark',src:A+'6c2a4382-c678-4e5d-a0df-77c6f6e89a2d/the-new-york-times-logo.png',webp:A+'18347554-128d-48c2-9924-a2a61646b359/the-new-york-times-logo.webp'},
 {alt:'The Washington Post logo',src:wapo.url,webp:wapoWebp.url},
 {alt:'Xinhua logo',src:A+'bd8aa960-817c-4e89-b2fe-e82915633cd4/xinhua-logo.jpg',webp:A+'f6e838ff-c9fb-4fe9-855f-f8b84ec21e75/xinhua-logo.webp'},
 {alt:'Blick logo',src:A+'8b651ad4-e08e-4c39-a1d3-0c648ec2a4a5/blick-logo.png',webp:A+'edae340d-5454-4876-80fc-0f43eb58a0ad/blick-logo.webp'},
 {alt:'World Health Organization logo',src:A+'93ea8d1a-9f14-46f4-8924-62ed8c43441c/who-logo.jpg',webp:A+'20b205de-5576-477d-afb6-17114d7cd5f1/who-logo.webp'},
 {alt:'European Brain Council logo',src:A+'efb5a99c-bac2-43a4-b477-ef8ec62bcb60/european-brain-council-logo.png',webp:A+'0a5508a2-f9ee-4428-a20a-a623dd69f82c/european-brain-council-logo.webp'},
 {alt:'Ministry of Foreign Affairs of Estonia logo',src:A+'be3f64ec-1154-477e-930a-417125dab598/mfa-estonia-logo.png',webp:A+'947c41cb-6b92-432a-929c-74255dd08d1b/mfa-estonia-logo.webp'},
 {alt:'ESMT Berlin logo',src:A+'243a4fef-d968-4e5c-b190-a8015d612a97/esmt-berlin-logo.png',webp:A+'1850f386-646e-41f7-9e9d-799ed76d4a8c/esmt-berlin-logo.webp'},
 {alt:'CGTN logo',src:cgtn.url,webp:cgtnWebp.url},
];
/** The shared "Featured in" press row: one self-scrolling marquee used on every page that shows it. */
export function FeaturedLogos({className,withCgtn=true}:{className?:string;withCgtn?:boolean}){
 const logos=withCgtn?PRESS:PRESS.filter(l=>l.alt!=='CGTN logo');
 return <FeaturedIn className={className??'section'}><div className="container"><p className="eyebrow">Featured in</p><LogoGrid marquee marqueeLabel="Featured in">{logos.map(l=><div className="logo-tile" key={l.alt}><picture><source type="image/webp" srcSet={l.webp}/><img src={l.src} alt={l.alt} width={300} height={150} loading="lazy" decoding="async"/></picture></div>)}</LogoGrid></div></FeaturedIn>;
}
