import {describe,expect,it} from 'vitest';
import {PAGES} from '../src/lib/public-pages';
describe('brand-specific share images',()=>{
 it('uses the J3D.AI image on the homepage and legal pages',()=>{
  for(const path of ['/','/legal/imprint','/legal/privacy','/legal/terms','/legal/cancellation'])expect(PAGES[path]?.image).toBe('https://j3d.ai/og-j3d-ai.jpg');
 });
 it('keeps the Davos image on every House of Collaboration page',()=>{
  const hoc=Object.entries(PAGES).filter(([path])=>path==='/hoc'||path.startsWith('/hoc/'));
  expect(hoc).toHaveLength(6);
  for(const [,page] of hoc)expect(page.image).toBe('https://j3d.ai/og-j3d.jpg');
 });
});
