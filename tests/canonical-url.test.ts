import {describe,expect,it} from 'vitest';
import {REDIRECTS,canonicalLocation} from '../src/lib/public-pages';
describe('redirect table',()=>{
 it('has no chains: no target is itself a redirect source',()=>{
  const chained=Object.entries(REDIRECTS).filter(([,target])=>target in REDIRECTS);
  expect(chained).toEqual([]);
 });
 it('sends the legacy cancellation addresses to the cancellation policy',()=>{
  for(const path of ['/cancellation','/cancellation-policy','/cancellations'])expect(REDIRECTS[path]).toBe('/legal/cancellation');
 });
});
describe('one-hop canonical URLs',()=>{
 const cases:[string,string][]=[
  ['https://www.j3d.ai/hoc/the-room','https://j3d.ai/hoc/the-room'],
  ['https://www.j3d.ai/','https://j3d.ai/'],
  ['http://j3d.ai/hoc','https://j3d.ai/hoc'],
  ['http://www.j3d.ai/media?x=1','https://j3d.ai/media?x=1'],
  ['https://j3d.ai/hoc/','https://j3d.ai/hoc'],
  ['https://j3d.ai/HOC/The-Room','https://j3d.ai/hoc/the-room'],
  ['https://j3d.ai//hoc///partners','https://j3d.ai/hoc/partners'],
  ['https://j3d.ai/index.html','https://j3d.ai/'],
  ['https://j3d.ai/hoc/index.html','https://j3d.ai/hoc'],
  ['http://www.j3d.ai//HOC/Join/?ref=a','https://j3d.ai/hoc/join?ref=a'],
  ['https://www.j3d.ai/Privacy/','https://j3d.ai/legal/privacy'],
  ['https://j3d.ai/cancellation','https://j3d.ai/legal/cancellation'],
 ];
 for(const [from,to] of cases)it(`${from} -> ${to}`,()=>{expect(canonicalLocation(from)).toBe(to);});
 it('treats a forwarded http request as http',()=>{expect(canonicalLocation('https://j3d.ai/hoc','http')).toBe('https://j3d.ai/hoc');});
 it('leaves canonical addresses alone',()=>{for(const u of ['https://j3d.ai/','https://j3d.ai/hoc','https://j3d.ai/legal/cancellation?x=1'])expect(canonicalLocation(u)).toBeNull();});
 it('never rewrites assets, APIs or the guide',()=>{for(const u of ['https://j3d.ai/assets/Index-AbC.js','https://j3d.ai/api/public/enquiry','https://j3d.ai/guide/file.pdf','https://j3d.ai/favicon.ico'])expect(canonicalLocation(u)).toBeNull();});
 it('keeps preview hosts on their own origin',()=>{expect(canonicalLocation('http://localhost:8080/HOC/')).toBe('/hoc');});
});
