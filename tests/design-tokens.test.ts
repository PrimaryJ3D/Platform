import {describe,expect,it} from 'vitest';
import {readFileSync} from 'node:fs';
import tokens from '../src/lib/design-tokens.json';
const css=readFileSync(new URL('../src/public-site.css',import.meta.url),'utf8');
const kebab=(k:string)=>k.replace(/([A-Z0-9]+)/g,m=>'-'+m.toLowerCase());
describe('design tokens',()=>{
 it('every token colour is declared in the stylesheet token block',()=>{for(const [k,v] of Object.entries(tokens.color))expect(css).toContain(`--t-${kebab(k)}:${v};`);});
 it('uses no hex colour outside the token list, except form error and success states',()=>{
  const allowed=new Set([...Object.values(tokens.color),'#a22248','#20634d','#9be3c4','#ffb3c7','#000','#f7e6f5'].map(c=>c.toLowerCase()));
  const used=[...css.matchAll(/#[0-9a-f]{6}\b/gi)].map(m=>m[0].toLowerCase());
  expect(used.filter(c=>!allowed.has(c))).toEqual([]);
 });
});
