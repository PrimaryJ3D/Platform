import {useEffect,useMemo,useRef,useState} from "react";
import type {CSSProperties,ReactNode} from "react";

type HeroLink={label:string;href:string};
type HeroProof={value:string;label:string};
type HeroPhoto={src:string;webp:string;width:number;height:number;position:string;opacity:number};
type HeroSignalProps={
 logo:string;
 logoAlt:string;
 eyebrow:ReactNode;
 headlineMain:string;
 headlineAccent:string;
 headlineEnd?:string;
 subline:string;
 primaryCta:HeroLink;
 secondaryCta:HeroLink;
 extraLink?:HeroLink;
 footnote?:ReactNode;
 proof:HeroProof[];
 accentColor:string;
 headlineFont:"display"|"sans";
 italicAccent:boolean;
 photo:HeroPhoto;
 scrim:string;
};

function signalPath(index:number){
 const y0=40+index*(820/33);
 const y1=60+((index*7)%34)*(780/33);
 const points:string[]=[];
 for(let x=-40;x<=1480;x+=32){
  const base=y0+(y1-y0)*(.5+.5*Math.tanh((x-1010)/180));
  const pull=Math.exp(-Math.pow((x-1010)/170,2));
  const y=base+(430-base)*pull*.93;
  points.push(`${x===-40?"M":"L"}${x},${y.toFixed(2)}`);
 }
 return points.join(" ");
}

/** Photographic hero with a quiet generated signal-line layer between the photograph and the scrim. */
export function HeroSignal(props:HeroSignalProps){
 const {eyebrow,headlineMain,headlineAccent,headlineEnd,subline,primaryCta,secondaryCta,extraLink,footnote,proof,accentColor,headlineFont,italicAccent,photo,scrim}=props;
 const hero=useRef<HTMLElement>(null);
 const [visible,setVisible]=useState(true);
 const [compact,setCompact]=useState(false);
 const paths=useMemo(()=>Array.from({length:34},(_,index)=>signalPath(index)),[]);
 useEffect(()=>{
  const media=window.matchMedia("(max-width: 767px)");
  const update=()=>setCompact(media.matches);
  update();
  media.addEventListener("change",update);
  const node=hero.current;
  const observer=node?new IntersectionObserver(([entry])=>setVisible(entry?.isIntersecting??true),{threshold:.01}):null;
  if(node&&observer)observer.observe(node);
  return()=>{media.removeEventListener("change",update);observer?.disconnect();};
 },[]);
 const lineCount=compact?18:34;
 const style={"--signal-accent":accentColor,"--hero-scrim":scrim} as CSSProperties;
 return <section ref={hero} className={`signal-hero photo-hero ${visible?"is-visible":"is-paused"} ${headlineFont==="display"?"signal-display":"signal-sans"}`} style={style}>
  <picture className="hero-photo"><source type="image/webp" srcSet={photo.webp}/><img src={photo.src} alt="" width={photo.width} height={photo.height} fetchPriority="high" loading="eager" decoding="async" style={{objectPosition:photo.position,opacity:photo.opacity}}/></picture>
  <svg className="signal-field" viewBox="0 0 1440 900" preserveAspectRatio="xMaxYMid slice" aria-hidden="true" focusable="false">
   {paths.slice(0,lineCount).map((path,index)=><path key={index} d={path} fill="none" stroke={index%6===0?accentColor:"#b5ddfe"} strokeOpacity={index%6===0?.85:.22+((index*5)%10)*.02} strokeWidth={index%6===0?1.6:1}/>)}
  </svg>
  <div className="signal-overlay" aria-hidden="true"/>
  <div className="signal-content">
   <div className="signal-copy">
    <p className="signal-eyebrow"><span className="signal-eyebrow-text">{eyebrow}</span></p>
    <h1>{headlineMain}{italicAccent?<em>{headlineAccent}</em>:<span className="signal-headline-accent">{headlineAccent}</span>}{headlineEnd}</h1>
    <p className="signal-subline">{subline}</p>
    <div className="signal-actions"><a className="signal-primary" href={primaryCta.href}>{primaryCta.label}</a><a className="signal-secondary" href={secondaryCta.href}>{secondaryCta.label}</a>{extraLink&&<a className="signal-extra" href={extraLink.href}>{extraLink.label}</a>}</div>
    {footnote&&<p className="signal-footnote">{footnote}</p>}
   </div>
   <div className="signal-proof">{proof.map((item,index)=><div className="signal-proof-item" key={index}><strong>{item.value}</strong><span>{item.label}</span></div>)}</div>
  </div>
 </section>;
}
