import {useEffect,useMemo,useRef,useState} from "react";
import type {CSSProperties,ReactNode} from "react";

type HeroLink={label:string;href:string};
type HeroProof={value:string;label:string};
type HeroSignalProps={
 logo:string;
 logoAlt:string;
 eyebrow:ReactNode;
 headlineMain:string;
 headlineAccent:string;
 subline:string;
 primaryCta:HeroLink;
 secondaryCta:HeroLink;
 proof:[HeroProof,HeroProof,HeroProof];
 accentColor:string;
 headlineFont:"display"|"sans";
 italicAccent:boolean;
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

export function HeroSignal(props:HeroSignalProps){
 const {eyebrow,headlineMain,headlineAccent,subline,primaryCta,secondaryCta,proof,accentColor,headlineFont,italicAccent}=props;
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
 const style={"--signal-accent":accentColor} as CSSProperties;
 return <section ref={hero} className={`signal-hero ${visible?"is-visible":"is-paused"} ${headlineFont==="display"?"signal-display":"signal-sans"}`} style={style}>
  <svg className="signal-field" viewBox="0 0 1440 900" preserveAspectRatio="xMaxYMid slice" aria-hidden="true" focusable="false">
   {paths.slice(0,lineCount).map((path,index)=><g key={index}>
    <path className="signal-line" d={path} fill="none" stroke={index%6===0?accentColor:"#b5ddfe"} strokeOpacity={index%6===0?.85:.22+((index*5)%10)*.02} strokeWidth={index%6===0?1.6:1}/>
    {index%3===0&&<path className="signal-light" d={path} fill="none" stroke="#fff" strokeOpacity=".9" strokeWidth="1.6" strokeLinecap="round" strokeDasharray="2 1700" style={{animationDuration:`${6+(index%6)}s`,animationDelay:`${-(index%5)}s`}}/>}
   </g>)}
   <circle className="signal-dot" cx="1010" cy="430" r="10" fill={italicAccent?"#fff":accentColor}/>
   <circle className="signal-ring" cx="1010" cy="430" r="10" fill="none" stroke={italicAccent?"#fff":accentColor}/>
  </svg>
  <div className="signal-overlay" aria-hidden="true"/>
  <div className="signal-content">
   <div className="signal-copy">
    <div className="signal-eyebrow"><span className="signal-eyebrow-bar" aria-hidden="true"/><span className="signal-eyebrow-text">{eyebrow}</span></div>
    <h1>{headlineMain}{" "}{italicAccent?<em>{headlineAccent}</em>:<span className="signal-headline-accent">{headlineAccent}</span>}</h1>
    <p className="signal-subline">{subline}</p>
    <div className="signal-actions"><a className="signal-primary" href={primaryCta.href}>{primaryCta.label}</a><a className="signal-secondary" href={secondaryCta.href}>{secondaryCta.label}<svg width="22" height="10" viewBox="0 0 22 10" aria-hidden="true"><path d="M0 5h20M16 1l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.8"/></svg></a></div>
   </div>
   <div className="signal-proof">{proof.map((item,index)=><div className="signal-proof-item" key={index}><strong>{item.value}</strong><span>{item.label}</span></div>)}</div>
  </div>
 </section>;
}
