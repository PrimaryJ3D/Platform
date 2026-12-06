import {createFileRoute} from '@tanstack/react-router';
import {GUIDE_FILENAME} from '@/lib/form-config';
export const Route=createFileRoute('/guide/$')({server:{handlers:{GET:async({request})=>{
 const url=new URL(request.url);
 const headers={'Cache-Control':'private, no-store','X-Content-Type-Options':'nosniff','X-Robots-Tag':'noindex, nofollow','Referrer-Policy':'no-referrer'};
 if(url.pathname!=='/guide/'+GUIDE_FILENAME)return new Response('Not found',{status:404,headers});
 const token=(request.headers.get('Cookie')??'').split(';').map(c=>c.trim()).find(c=>c.startsWith('hoc_guide='))?.slice('hoc_guide='.length)||url.searchParams.get('t')||'';
 const {downloadGuide}=await import('@/lib/guide-access.server');
 try{const file=await downloadGuide(token);if(!file)return new Response('Please submit the field guide form before downloading this PDF.',{status:403,headers});
  return new Response(file,{headers:{...headers,'Content-Type':'application/pdf','Content-Disposition':`attachment; filename="${GUIDE_FILENAME}"`}});
 }catch(error){console.error('Guide download failed',error);return new Response('The download is unavailable. Please try again.',{status:503,headers});}
}}}});
