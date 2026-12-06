import {useEffect,useRef,useState} from 'react';
import {useLocation} from '@tanstack/react-router';
import {needsAnswer,readChoice,saveChoices} from '@/lib/consent';
import {initAnalytics} from '@/lib/analytics';
const POLICY='/legal/privacy';
export function CookieBanner(){
 const path=useLocation().pathname;
 const [open,setOpen]=useState(false),[settings,setSettings]=useState(false),[analytics,setAnalytics]=useState(false),[gpc,setGpc]=useState(false);
 const ref=useRef<HTMLDivElement>(null);
 useEffect(()=>initAnalytics(),[]);
 useEffect(()=>{
  setGpc((navigator as unknown as {globalPrivacyControl?:boolean}).globalPrivacyControl===true);
  void needsAnswer(['analytics']).then(n=>{if(n)setOpen(true);});
  const onClick=(e:MouseEvent)=>{const a=(e.target as Element|null)?.closest?.('a[href="#cookie-settings"]');if(!a)return;e.preventDefault();setAnalytics(readChoice('analytics')==='granted');setSettings(true);setOpen(true);};
  document.addEventListener('click',onClick);return ()=>document.removeEventListener('click',onClick);
 },[]);
 const modal=open&&path!==POLICY;
 useEffect(()=>{
  const main=document.getElementById('main'),header=document.querySelector('.site-header'),footer=document.querySelector('.site-footer');
  const others=[main,header,footer].filter((x):x is HTMLElement=>x instanceof HTMLElement);
  if(modal){others.forEach(o=>o.inert=true);document.documentElement.style.overflow='hidden';ref.current?.querySelector<HTMLElement>('button')?.focus();}
  document.body.style.paddingBottom=open&&!modal?`${ref.current?.offsetHeight??0}px`:'';
  return ()=>{others.forEach(o=>o.inert=false);document.documentElement.style.overflow='';document.body.style.paddingBottom='';};
 },[modal,open,settings]);
 if(!open)return null;
 const done=(choice:'granted'|'denied')=>{saveChoices({analytics:choice});setOpen(false);setSettings(false);};
 const onKey=(e:React.KeyboardEvent)=>{if(e.key==='Escape'&&modal){e.preventDefault();return;}if(e.key!=='Tab'||!modal||!ref.current)return;const f=[...ref.current.querySelectorAll<HTMLElement>('button,a,input:not([disabled])')];const first=f[0],last=f[f.length-1];if(!first||!last)return;if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus();}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus();}};
 return <div className={modal?'cookie-backdrop':'cookie-dock'}><div ref={ref} className="cookie-banner" role="dialog" aria-modal={modal?true:undefined} aria-labelledby="cookie-title" onKeyDown={onKey}>
  <h2 id="cookie-title">{settings?'Cookie settings':'Your privacy'}</h2>
  {!settings?<><p>We count visits without identifying you. If you accept, we also use analytics cookies to measure page views and actions such as form submissions and link clicks. This helps us improve the site. Read the <a href={POLICY} className="text-link">privacy policy</a>.</p>
   <div className="cookie-actions"><button type="button" className="button button-outline" onClick={()=>done('denied')}>Reject all</button><button type="button" className="button button-outline" onClick={()=>done('granted')}>Accept all</button></div>
   <button type="button" className="cookie-link" onClick={()=>{setAnalytics(readChoice('analytics')==='granted');setSettings(true);}}>Cookie settings</button></>
  :<><div className="cookie-row"><div><strong>Necessary</strong><p>Keeps the site secure and working. Always on.</p></div><span>Always on</span></div>
   <label className="cookie-row"><div><strong>Analytics, provided by Google and Lovable</strong><p>We count visits without identifying you. With this on, we also measure page views and actions.</p>{gpc&&<p>Your browser's privacy signal applies, so analytics stays off.</p>}</div><input type="checkbox" role="switch" checked={analytics&&!gpc} disabled={gpc} onChange={e=>setAnalytics(e.target.checked)}/></label>
   <div className="cookie-actions"><button type="button" className="button button-outline" onClick={()=>done(analytics?'granted':'denied')}>Save choices</button></div></>}
 </div></div>;
}
