// Public by design: IndexNow verifies ownership by fetching /<key>.txt from the site root.
export const INDEXNOW_KEY='71b3f7ad41aa67dedcc70d15a6023c5e';
export const INDEXNOW_HOST='j3d.ai';
export async function submitIndexNow(urlList:string[]){
 const response=await fetch('https://api.indexnow.org/IndexNow',{method:'POST',headers:{'Content-Type':'application/json; charset=utf-8'},body:JSON.stringify({host:INDEXNOW_HOST,key:INDEXNOW_KEY,keyLocation:`https://${INDEXNOW_HOST}/${INDEXNOW_KEY}.txt`,urlList})});
 const body=await response.text();
 if(response.ok)console.log('IndexNow submission accepted',{status:response.status,count:urlList.length});
 else console.error('IndexNow submission failed',{status:response.status,body});
 return {ok:response.ok,status:response.status,body};
}
