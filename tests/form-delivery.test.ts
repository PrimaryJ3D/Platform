import {beforeEach,describe,expect,it,vi} from 'vitest';
import {enquirySchema} from '../src/lib/enquiry-schema';
const mocks=vi.hoisted(()=>({limit:vi.fn(),create:vi.fn(),options:vi.fn(),access:vi.fn()}));
vi.mock('../src/lib/form-limit.server',()=>({consumeFormLimit:mocks.limit}));
vi.mock('../src/lib/airtable.server',()=>({createAirtableRecord:mocks.create,readContactOptions:mocks.options}));
vi.mock('../src/lib/guide-access.server',()=>({createGuideAccess:mocks.access}));
import {submitEnquiry,SAVE_WITHOUT_EMAIL_APPROVED} from '../src/lib/form-delivery.server';
const request=new Request('http://localhost:8080/api/public/enquiry');
beforeEach(()=>{vi.clearAllMocks();mocks.limit.mockResolvedValue(true);mocks.create.mockResolvedValue('record-test');mocks.options.mockResolvedValue({topics:['Other'],status:'New'});mocks.access.mockResolvedValue('guide-token');});
describe('approved lead saving policy',()=>{
 it('rejects an over-limit submission without writing a lead',async()=>{
  mocks.limit.mockResolvedValue(false);
  const result=await submitEnquiry(enquirySchema.parse({kind:'contact',name:'Test',email:'test@example.com',topic:'Other',message:'Test enquiry message',consent:'yes'}),request);
  expect(result.status).toBe(429);expect(result.ok).toBe(false);expect(mocks.create).not.toHaveBeenCalled();expect(mocks.limit).toHaveBeenCalledWith(request,'contact');
 });
 it('saves contact enquiries successfully without email and logs the missed notification',async()=>{
  const warning=vi.spyOn(console,'warn').mockImplementation(()=>{});
  const result=await submitEnquiry(enquirySchema.parse({kind:'contact',name:'Test',email:'test@example.com',topic:'Other',message:'Test enquiry message',consent:'yes',source:'/hoc/contact'}),request);
  expect(SAVE_WITHOUT_EMAIL_APPROVED).toBe(true);expect(result.ok).toBe(true);expect(mocks.create).toHaveBeenCalledOnce();expect(warning).toHaveBeenCalledWith(expect.any(String),expect.objectContaining({inbox:'davos@j3d.ai',recordId:'record-test'}));warning.mockRestore();
 });
 it('saves the guide request before granting a direct download without email',async()=>{
  const warning=vi.spyOn(console,'warn').mockImplementation(()=>{});
  const result=await submitEnquiry(enquirySchema.parse({kind:'field-guide',name:'Test',email:'test@example.com',consent:'yes',source:'/hoc'}),request);
  expect(result).toMatchObject({ok:true,status:200,token:'guide-token'});expect(mocks.access).toHaveBeenCalledWith('record-test');
  const writeOrder=mocks.create.mock.invocationCallOrder[0],grantOrder=mocks.access.mock.invocationCallOrder[0];
  expect(writeOrder).toBeDefined();expect(grantOrder).toBeDefined();if(writeOrder===undefined||grantOrder===undefined)throw new Error('Missing save or grant call');expect(writeOrder).toBeLessThan(grantOrder);warning.mockRestore();
 });
});