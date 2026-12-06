import {hashToken} from './guide-access.server';
export async function consumeFormLimit(request:Request,kind:'contact'|'field-guide'|'newsletter'|'indexnow'){
 const salt=process.env['LOVABLE_API_KEY'];if(!salt)return false;
 // Cloudflare supplies this header at the edge; never trust a client-supplied forwarding chain.
 const ip=request.headers.get('cf-connecting-ip')??(new URL(request.url).hostname==='localhost'?'preview-loopback':'');
 if(!ip)return false;
 const {supabaseAdmin}=await import('@/integrations/supabase/client.server');
 const {data,error}=await supabaseAdmin.rpc('consume_form_limit',{_key_hash:await hashToken(salt+':'+kind+':'+ip)});
 if(error){console.error('Form anti-spam check failed',error);return false;}return data===true;
}
