type Pointer={url:string};
const pointers=import.meta.glob<Pointer>('../assets/uploaded/**/*.asset.json',{eager:true,import:'default'});
export function assetPair(path:string):{url:string;webp:string}{
 const base='../assets/uploaded/'+path;
 const original=pointers[base+'.asset.json'];
 const webp=pointers[base.replace(/\.(png|jpg)$/i,'.webp')+'.asset.json'];
 return {url:original?.url??'',webp:webp?.url??''};
}
