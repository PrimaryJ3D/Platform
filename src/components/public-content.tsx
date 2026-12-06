import {Children, isValidElement, useState, useRef} from 'react';
import type {HTMLAttributes,FormHTMLAttributes} from 'react';
import type {Speaker,Organisation,AgendaDay} from '@/lib/public-content.types';
import {Button} from '@/components/ui/button';
function ArrowLeft(){return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m12 19-7-7 7-7M19 12H5"/></svg>;}
function ArrowRight(){return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m12 5 7 7-7 7M5 12h14"/></svg>;}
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
 if(marquee)return <HorizontalScroller {...props} data-logo-count={count} className={`logo-grid logo-marquee ${props.className??''}`} label={marqueeLabel??'Logos'}><div className="marquee-track"><div className="marquee-group">{items}</div><div className="marquee-group" aria-hidden="true">{items}</div></div></HorizontalScroller>;
 return <div {...props} data-logo-count={count} className={props.className??'logo-grid'}>{items}</div>;
}
export function HorizontalScroller({children,className,label,...props}:HTMLAttributes<HTMLDivElement>&{label:string}){
 const track=useRef<HTMLDivElement>(null);
 const scroll=(direction:number)=>{const node=track.current;if(!node)return;node.scrollBy({left:direction*node.clientWidth*.8,behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});};
 return <div className="horizontal-scroller"><div className="scroll-controls"><Button variant="ghost" size="icon" className="scroll-arrow" aria-label={`Scroll ${label} left`} title="Scroll left" onClick={()=>scroll(-1)}><ArrowLeft/></Button><Button variant="ghost" size="icon" className="scroll-arrow" aria-label={`Scroll ${label} right`} title="Scroll right" onClick={()=>scroll(1)}><ArrowRight/></Button></div><div {...props} ref={track} className={className} role="region" aria-label={label} tabIndex={0} onKeyDown={event=>{if(event.key==='ArrowRight'||event.key==='ArrowLeft'){event.preventDefault();scroll(event.key==='ArrowRight'?1:-1);}}}>{children}</div></div>;
}
export function PersonCard({speaker:s}:{speaker:Speaker}){return <article className="person">{s.photo?<picture>{s.photoWebp&&<source type="image/webp" srcSet={s.photoWebp}/>}<img src={s.photo} alt={s.altText} className="person-photo" width={300} height={300} loading="lazy" decoding="async"/></picture>:<div className="person-placeholder" role="img" aria-label={`Portrait unavailable for ${s.name}`}>{s.name.replace(/^(H\.E\.|Prof\. Dr|Dr)\s*/, '').split(' ').map(p=>p[0]??'').slice(0,2).join('')}</div>}<h3>{s.name}</h3><p>{s.title}<br/>{s.organisation}</p><p className="person-biography">{s.biography}</p></article>;}
export function PersonGrid({speakers}:{speakers:Speaker[]}){return <div className="people-grid">{speakers.map(s=><PersonCard key={s.id} speaker={s}/>)}</div>;}
export function RoomOrganisations({organisations}:{organisations:Organisation[]}){return <>{['Corporates and technology','Governments','Media, academia and institutions','UN, EU and multilateral'].map(group=><div key={group}><h3>{group}</h3><LogoGrid organisations={organisations.filter(o=>o.edition==='2026'&&o.group===group)}/></div>)}</>;}
export function DayAccordion({days}:{days:AgendaDay[]}){return <>{days.map(day=><details key={day.id}><summary><small>{day.day}</small>{day.theme}</summary><ul className="session-list">{day.sessions.map((s,i)=><li key={i}><time>{s.time}</time><span>{s.title}</span></li>)}</ul><p>{day.invitation}</p></details>)}</>;}
export function ContactForm({children,...props}:FormHTMLAttributes<HTMLFormElement>&{'data-form-kind'?:string}){
 const [status,setStatus]=useState(''),[error,setError]=useState(false),[pending,setPending]=useState(false),[download,setDownload]=useState('');
 return <form {...props} aria-busy={pending} onSubmit={async e=>{
  e.preventDefault();const form=e.currentTarget;if(pending||!form.reportValidity())return;
  setPending(true);setError(false);setStatus('Sending...');setDownload('');
  try{const data=Object.fromEntries(new FormData(form));const response=await fetch(typeof props.action==='string'?props.action:'/api/public/enquiry',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)});const result=await response.json() as {ok:boolean;message:string;download?:string};
   if(!response.ok||!result.ok)throw new Error(result.message);setError(false);setStatus(result.message);setDownload(result.download??'');form.reset();
  }catch(err){setError(true);setStatus(err instanceof Error?err.message:'Your message could not be sent. Please try again.');}finally{setPending(false);}
 }}>{Children.toArray(children).filter(child=>!(isValidElement<{className?:string}>(child)&&child.props.className==='form-status'))}<p className={`form-status${status?(pending?' pending':error?' error':' success'):''}`} role="status" aria-live="polite">{status}</p>{download&&<a href={download} className="button button-primary" download>Download the field guide</a>}</form>;
}
