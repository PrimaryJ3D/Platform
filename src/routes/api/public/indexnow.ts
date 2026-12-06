import {createFileRoute} from '@tanstack/react-router';
import {z} from 'zod';
import {BASE_URL,KNOWN_PATHS} from '@/lib/public-pages';
import {INDEXNOW_KEY,submitIndexNow} from '@/lib/indexnow';
const headers={'Cache-Control':'no-store','X-Content-Type-Options':'nosniff'};
const body=z.object({urls:z.array(z.string().max(300)).max(200).optional()}).strict();
// Called after publish. Only this site's known pages can be submitted, and calls are rate limited.
export const Route=createFileRoute('/api/public/indexnow')({server:{handlers:{POST:async({request})=>{
 let raw:unknown={};try{const t=await request.text();raw=t?JSON.parse(t):{};}catch{return Response.json({ok:false,message:'Invalid JSON.'},{status:400,headers});}
 const parsed=body.safeParse(raw);if(!parsed.success)return Response.json({ok:false,message:'Invalid request.'},{status:422,headers});
 const paths=(parsed.data.urls??[...KNOWN_PATHS]).map(u=>u.startsWith(BASE_URL)?u.slice(BASE_URL.length)||'/':u);
 if(paths.some(p=>!KNOWN_PATHS.has(p)))return Response.json({ok:false,message:'Only published j3d.ai pages can be submitted.'},{status:422,headers});
 const {consumeFormLimit}=await import('@/lib/form-limit.server');
 if(!await consumeFormLimit(request,'indexnow'))return Response.json({ok:false,message:'Too many submissions. Try again in an hour.'},{status:429,headers});
 const result=await submitIndexNow(paths.map(p=>BASE_URL+p));
 return Response.json({ok:result.ok,status:result.status,submitted:paths.length,key:INDEXNOW_KEY,response:result.body},{status:result.ok?200:502,headers});
},GET:async()=>Response.json({ok:false,message:'Use POST.'},{status:405,headers:{...headers,Allow:'POST'}})}}});
