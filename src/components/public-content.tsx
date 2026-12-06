import {Children, isValidElement, useEffect, useRef, useState} from 'react';
import type {HTMLAttributes,FormHTMLAttributes} from 'react';
import {track} from '@/lib/analytics';
import type {Speaker,Organisation,AgendaDay} from '@/lib/public-content.types';
export function Hero(props:HTMLAttributes<HTMLElement>){return <section {...props}/>;}
export function CtaBand(props:HTMLAttributes<HTMLElement>){return <section {...props}/>;}
export function FeaturedIn(props:HTMLAttributes<HTMLElement>){return <section {...props} className={`${props.className??''} featured-in`}/>;}
export function GuideBlock(props:HTMLAttributes<HTMLElement>){return <section {...props}/>;}
export function StatStrip(props:HTMLAttributes<HTMLDivElement>){return <div {...props}/>;}
export function OptionCard(props:HTMLAttributes<HTMLElement>){return <article {...props}/>;}
function OrganisationLogo({organisation:o}:{organisation:Organisation}){
 const [loaded,setLoaded]=useState(false),[failed,setFailed]=useState(false);
 return <div className="logo-tile" key={o.logo}>
  {o.logo&&!failed&&<picture className={loaded?'logo-loaded':'logo-loading'}>{o.logoWebp&&<source type="image/webp" srcSet={o.logoWebp}/>}<img ref={image=>{if(image?.complete){if(image.naturalWidth>0)setLoaded(true);else setFailed(true);}}} src={o.logo} alt={o.altText||`${o.name} logo`} width={300} height={300} loading="lazy" decoding="async" onLoad={()=>setLoaded(true)} onError={()=>setFailed(true)}/></picture>}
  {(!loaded||failed||!o.logo)&&<span className="logo-fallback">{o.name}</span>}
 </div>;
}
export function LogoGrid({organisations,marquee,marqueeLabel,children,...props}:HTMLAttributes<HTMLDivElement>&{organisations?:Organisation[];marquee?:boolean;marqueeLabel?:string}){
 const items=organisations?.map(o=><OrganisationLogo key={o.id} organisation={o}/>)??children;
 const count=organisations?.length??Children.count(children);
 if(marquee)return <Marquee className={`logo-marquee ${props.className??''}`} label={marqueeLabel??'Logos'} data-logo-count={count}>{items}</Marquee>;
 return <div {...props} data-logo-count={count} className={props.className??'logo-grid'}>{items}</div>;
}
/**
 * The one self-scrolling row used for every logo row and testimonial row on the site.
 * Only the track's transform animates; the duplicate group is an aria-hidden, inert clone;
 * the animation runs only while the row is on screen, pauses on hover and focus, and is static for reduced motion.
 */
export function Marquee({children,className,label,...props}:HTMLAttributes<HTMLDivElement>&{label:string;'data-logo-count'?:number}){
 const ref=useRef<HTMLDivElement>(null);const [running,setRunning]=useState(false);
 useEffect(()=>{const node=ref.current;if(!node)return;const observer=new IntersectionObserver(([entry])=>setRunning(entry?.isIntersecting??false),{rootMargin:'80px 0px'});observer.observe(node);return()=>observer.disconnect();},[]);
 return <div {...props} ref={ref} className={`marquee${running?' is-running':''} ${className??''}`} role="region" aria-label={label} tabIndex={0}><div className="marquee-track"><div className="marquee-group">{children}</div><div className="marquee-group" aria-hidden="true" inert>{children}</div></div></div>;
}
function personName(name:string){const cut=name.lastIndexOf(' ');return cut<0?name:<>{name.slice(0,cut+1)}<em>{name.slice(cut+1)}</em></>;}
export function PersonCard({speaker:s}:{speaker:Speaker}){return <article className="person">{s.photo?<picture>{s.photoWebp&&<source type="image/webp" srcSet={s.photoWebp}/>}<img src={s.photo} alt={s.altText} className="person-photo" width={300} height={300} loading="lazy" decoding="async"/></picture>:<div className="person-placeholder" role="img" aria-label={`Portrait unavailable for ${s.name}`}>{s.name.replace(/^(H\.E\.|Prof\. Dr|Dr)\s*/, '').split(' ').map(p=>p[0]??'').slice(0,2).join('')}</div>}<h3>{personName(s.name)}</h3><p>{s.title}<br/>{s.organisation}</p><p className="person-biography">{s.biography}</p></article>;}
export function PersonGrid({speakers}:{speakers:Speaker[]}){return <div className="people-grid">{speakers.map(s=><PersonCard key={s.id} speaker={s}/>)}</div>;}
export function FactBar({facts,label}:{facts:{label:string;value:string}[];label:string}){return <section className="fact-bar" aria-label={label}><div className="container fact-bar-grid">{facts.map(f=><div className="fact-item" key={f.label}><span>{f.label}</span><strong>{f.value}</strong></div>)}</div></section>;}
export function StatBlocks({stats}:{stats:{value:string;label:string;sub?:string}[]}){return <div className="stat-blocks">{stats.map(s=><div className="stat-block" key={s.label}><strong>{s.value}</strong><span>{s.label}</span>{s.sub&&<small>{s.sub}</small>}</div>)}</div>;}
const ROOM_GROUPS:[string,string][]=[['Corporates and technology','Corporates & tech'],['Governments','Governments'],['Media, academia and institutions','Media, academia & think tanks'],['UN, EU and multilateral','UN, EU & multilateral']];
/** One card with the four labelled 2026 groups; each logo gets its own cell, governments show the country name under the flag. */
export function GroupedLogoCard({organisations}:{organisations:Organisation[]}){return <figure className="grouped-logos"><div className="grouped-logos-card">{ROOM_GROUPS.map(([group,label])=><div className={`logo-group${group==='Governments'?' flag-group':''}`} key={group}><h3>{label}</h3><div className="logo-group-grid">{organisations.filter(o=>o.edition==='2026'&&o.group===group).map(o=><div className="logo-group-cell" key={o.id}><OrganisationLogo organisation={o}/>{group==='Governments'&&<span className="flag-name">{o.name}</span>}</div>)}</div></div>)}</div><figcaption>Organisations that joined the House in January 2026</figcaption></figure>;}
export function RoomOrganisations({organisations}:{organisations:Organisation[]}){return <GroupedLogoCard organisations={organisations}/>;}
export function DayAccordion({days}:{days:AgendaDay[]}){return <>{days.map(day=><details key={day.id}><summary><small>{day.day}</small>{day.theme}</summary><ul className="session-list">{day.sessions.map((s,i)=><li key={i}><time>{s.time}</time><span>{s.title}</span></li>)}</ul><p>{day.invitation}</p></details>)}</>;}
export function ContactForm({children,...props}:FormHTMLAttributes<HTMLFormElement>&{'data-form-kind'?:string}){
 const [status,setStatus]=useState(''),[error,setError]=useState(false),[pending,setPending]=useState(false),[download,setDownload]=useState('');
 return <form {...props} aria-busy={pending} onSubmit={async e=>{
  e.preventDefault();const form=e.currentTarget;if(pending||!form.reportValidity())return;
  setPending(true);setError(false);setStatus('Sending...');setDownload('');
  try{const data=Object.fromEntries(new FormData(form));const response=await fetch(typeof props.action==='string'?props.action:'/api/public/enquiry',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)});const result=await response.json() as {ok:boolean;message:string;download?:string};
   if(!response.ok||!result.ok)throw new Error(result.message);const kind=String(data['kind']??'');if(kind==='contact')track('contact_submit',{form_source:String(data['source']??'')});if(kind==='newsletter')track('newsletter_signup',{form_source:String(data['source']??'')});setError(false);setStatus(result.message);setDownload(result.download??'');form.reset();
  }catch(err){setError(true);setStatus(err instanceof Error?err.message:'Your message could not be sent. Please try again.');}finally{setPending(false);}
 }}>{Children.toArray(children).filter(child=>!(isValidElement<{className?:string}>(child)&&child.props.className==='form-status'))}<p className={`form-status${status?(pending?' pending':error?' error':' success'):''}`} role="status" aria-live="polite">{status}</p>{download&&<a href={download} className="button button-primary" download onClick={e=>{e.preventDefault();void downloadGuide(download);}}>Download the field guide</a>}</form>;
}

async function downloadGuide(href:string){
 try{const response=await fetch(href,{credentials:'same-origin'});if(!response.ok)throw new Error('not served');
  const url=URL.createObjectURL(await response.blob());const name=href.split('/').pop()??'field-guide.pdf';
  track('guide_download',{guide_name:name});
  const a=document.createElement('a');a.href=url;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),30000);
 }catch{window.location.href=href;}
}
