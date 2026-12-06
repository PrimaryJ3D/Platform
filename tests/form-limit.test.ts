import {afterEach,describe,expect,it,vi} from 'vitest';
const mocks=vi.hoisted(()=>({rpc:vi.fn(),hash:vi.fn()}));
vi.mock('../src/lib/guide-access.server',()=>({hashToken:mocks.hash}));
vi.mock('@/integrations/supabase/client.server',()=>({supabaseAdmin:{rpc:mocks.rpc}}));
import {consumeFormLimit} from '../src/lib/form-limit.server';
afterEach(()=>{vi.unstubAllEnvs();vi.clearAllMocks();});
describe('independent per-form IP limits',()=>{
 it('uses separate keys for contact, guide and newsletter at the same IP',async()=>{
  vi.stubEnv('LOVABLE_API_KEY','test-salt');mocks.hash.mockImplementation(async (value:string)=>value);mocks.rpc.mockResolvedValue({data:true,error:null});
  const request=new Request('https://j3d.ai/api/public/enquiry',{headers:{'cf-connecting-ip':'192.0.2.1'}});
  for(const kind of ['contact','field-guide','newsletter'] as const)expect(await consumeFormLimit(request,kind)).toBe(true);
  expect(mocks.hash.mock.calls.map(call=>call[0])).toEqual(['test-salt:contact:192.0.2.1','test-salt:field-guide:192.0.2.1','test-salt:newsletter:192.0.2.1']);
 });
 it('does not trust forwarding headers when the edge IP is absent',async()=>{
  vi.stubEnv('LOVABLE_API_KEY','test-salt');
  expect(await consumeFormLimit(new Request('https://j3d.ai/api/public/enquiry',{headers:{'x-forwarded-for':'192.0.2.1'}}),'contact')).toBe(false);expect(mocks.rpc).not.toHaveBeenCalled();
 });
});