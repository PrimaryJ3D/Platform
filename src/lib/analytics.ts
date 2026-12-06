import {onConsentChange,readChoice} from './consent';
export const GA_ID='G-W18JEVSYFS';
export const APPLY_FORM_MARKER='pagKpwlgJmumn1Uwq';
export const CALENDLY_MARKER='calendly.com/j3d-ai/hoc';
type Gtag=(...args:unknown[])=>void;
function gtag(...args:unknown[]){(window as unknown as {gtag?:Gtag}).gtag?.(...args);}
let loaded=false;
export function analyticsGranted(){return typeof window!=='undefined'&&readChoice('analytics')==='granted';}
function loadGa(){
 if(loaded||!analyticsGranted())return;loaded=true;
 gtag('consent','update',{analytics_storage:'granted'});
 gtag('js',new Date());gtag('config',GA_ID);
 const s=document.createElement('script');s.async=true;s.src=`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;document.head.appendChild(s);
}
/** Sends a conversion event only when the visitor granted analytics. */
export function track(name:'guide_download'|'contact_submit'|'newsletter_signup'|'apply_click'|'calendly_click',params:Record<string,string>={}){
 if(!analyticsGranted())return;loadGa();gtag('event',name,params);
}
export function linkEvent(href:string){return href.includes(APPLY_FORM_MARKER)?'apply_click' as const:href.includes(CALENDLY_MARKER)?'calendly_click' as const:null;}
export function initAnalytics(){
 loadGa();
 const stop=onConsentChange(()=>{if(analyticsGranted())loadGa();else gtag('consent','update',{analytics_storage:'denied'});});
 const onClick=(e:MouseEvent)=>{const a=(e.target as Element|null)?.closest?.('a[href]');if(!(a instanceof HTMLAnchorElement))return;const ev=linkEvent(a.href);if(ev)track(ev,{link_url:a.href});};
 document.addEventListener('click',onClick,true);
 return ()=>{stop();document.removeEventListener('click',onClick,true);};
}
