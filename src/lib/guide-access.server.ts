import {GUIDE_FILENAME} from './form-config';
export async function hashToken(token:string):Promise<string>{
 const digest=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(token));return Array.from(new Uint8Array(digest),b=>b.toString(16).padStart(2,'0')).join('');
}
export async function createGuideAccess(recordId:string){
 const {supabaseAdmin}=await import('@/integrations/supabase/client.server');
 const token=crypto.randomUUID()+crypto.randomUUID();const tokenHash=await hashToken(token);
 const {error}=await supabaseAdmin.from('guide_access_tokens').insert({token_hash:tokenHash,airtable_record_id:recordId,expires_at:new Date(Date.now()+7*24*60*60*1000).toISOString()});
 if(error)throw new Error('The request was saved, but download access could not be created. Please email davos@j3d.ai.');
 return token;
}
export async function downloadGuide(token:string){
 if(!/^[a-f0-9-]{72}$/.test(token))return null;
 const {supabaseAdmin}=await import('@/integrations/supabase/client.server');
 const {data,error}=await supabaseAdmin.from('guide_access_tokens').select('expires_at').eq('token_hash',await hashToken(token)).maybeSingle();
 if(error||!data||new Date(data.expires_at).getTime()<=Date.now())return null;
 const file=await supabaseAdmin.storage.from('davos-guide-private').download(GUIDE_FILENAME);
 if(file.error)throw new Error('The field guide download is unavailable.');
 return file.data;
}
