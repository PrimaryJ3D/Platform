import {createServerFn} from '@tanstack/react-start';
import {createClient} from '@supabase/supabase-js';
import {z} from 'zod';
import type {Database} from '@/integrations/supabase/types';
import type {PublicContent} from './public-content.types';
import {assetPair} from './uploaded-assets';
export const getPublicContent=createServerFn({method:'GET'}).handler(async():Promise<PublicContent>=>{
 const key=process.env['SUPABASE_PUBLISHABLE_KEY'];const url=process.env['SUPABASE_URL'];
 if(!key||!url)throw new Error('Public content is unavailable.');
 const client=createClient<Database>(url,key,{auth:{persistSession:false},global:{fetch:(input,init)=>{
  const headers=new Headers(init?.headers);if(key.startsWith('sb_')&&headers.get('Authorization')===`Bearer ${key}`)headers.delete('Authorization');headers.set('apikey',key);return fetch(input,{...init,headers});
 }}});
 const [s,o,a]=await Promise.all([
  client.from('speakers').select('id,name,title,organisation,biography,photo,photo_webp,alt_text,edition,visibility,sort_order').eq('visibility','public').order('sort_order').order('name'),
  client.from('organisations').select('id,name,edition,sector,visibility,logo,logo_webp,alt_text,sort_order').eq('visibility','public').order('sort_order').order('name'),
  client.from('sessions').select('id,day_label,event_date,theme,invitation,sessions,sort_order').eq('visibility','public').order('sort_order')
 ]);
 if(s.error||o.error||a.error)throw new Error('Public content could not be loaded. Please try again.');
 const sessionSchema=z.array(z.object({time:z.string(),title:z.string()}));
 return {speakers:(s.data??[]).map(row=>{const image=assetPair('speakers/'+row.photo);return {...row,photo:image.url||row.photo,photoWebp:image.webp||row.photo_webp,altText:row.alt_text};}),
  organisations:(o.data??[]).map(row=>{const image=assetPair('logos/'+row.logo);return {...row,group:row.sector,logo:image.url||row.logo,logoWebp:image.webp||row.logo_webp,altText:row.alt_text};}),
  days:(a.data??[]).map(row=>({...row,day:row.day_label,date:row.event_date,sessions:sessionSchema.parse(row.sessions)}))};
});
