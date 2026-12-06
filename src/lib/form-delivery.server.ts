import {CONTACT_TABLE,GUIDE_TABLE,NEWSLETTER_TABLE,FORM_LIMITS_APPROVED} from './form-config';
import {createAirtableRecord,readContactOptions} from './airtable.server';
import type {z} from 'zod';
import {enquirySchema} from './enquiry-schema';
export const SAVE_WITHOUT_EMAIL_APPROVED=true;
import {teamInbox} from './form-rules';
export async function submitEnquiry(data:z.infer<typeof enquirySchema>,request:Request){
 if(!FORM_LIMITS_APPROVED) return {ok:false,status:503,message:'This form is awaiting approval of its anti-spam limit. Your details have not been submitted. Please email '+teamInbox(data.source,data.topic)+'.'};
 if(!SAVE_WITHOUT_EMAIL_APPROVED) return {ok:false,status:503,message:'Email delivery is not configured yet. Your details have not been submitted. Please email '+teamInbox(data.source,data.topic)+'.'};
 // Only enable this path after a durable rate-limit strategy is approved and implemented.
 const {consumeFormLimit}=await import('./form-limit.server');
 if(!await consumeFormLimit(request,data.kind))return {ok:false,status:429,message:'Thank you for your interest. This form allows five submissions per hour. Please try again in an hour.'};
 let id:string;
 if(data.kind==='contact'){
  const {topics,status}=await readContactOptions();
  if(!topics.includes(data.topic))return {ok:false,status:422,message:'Please select one of the available subjects.'};
  id=await createAirtableRecord(CONTACT_TABLE,{'Full Name':data.name,Organisation:data.organisation,Email:data.email,'What can we help with?':data.topic,Message:data.message,Status:status});
 }else if(data.kind==='field-guide'){
  id=await createAirtableRecord(GUIDE_TABLE,{'First name':data.name,Organisation:data.organisation,'Work email':data.email,'Downloaded at':new Date().toISOString(),'Source page':data.source,'GDPR consent':true});
 }else{
  id=await createAirtableRecord(NEWSLETTER_TABLE,{Email:data.email,'Signed up at':new Date().toISOString(),'Source page':data.source});
 }
 console.warn('Missed form notification: no email sender configured.',{kind:data.kind,inbox:teamInbox(data.source,data.topic),recordId:id});
 if(data.kind==='field-guide'){
  const {createGuideAccess}=await import('./guide-access.server');const token=await createGuideAccess(id);
  return {ok:true,status:200,message:'Your request was saved. Download your field guide below. Email delivery and team notifications are not configured, so no email copy has been sent.',token};
 }
 return {ok:true,status:200,message:data.kind==='newsletter'?'Your newsletter sign-up was saved. Email delivery is not configured yet.':'Your message was saved. Email notifications are not configured; please also email '+teamInbox(data.source,data.topic)+'.'};
}
