import {CONTACT_TABLE,GUIDE_TABLE,NEWSLETTER_TABLE,FORM_LIMITS_APPROVED,GUIDE_PATH} from './form-config';
import {createAirtableRecord,readContactOptions} from './airtable.server';
import type {z} from 'zod';
import {enquirySchema} from './enquiry-schema';
export const SAVE_WITHOUT_EMAIL_APPROVED=true;
import {teamInbox,CONTACT_TOPICS} from './form-rules';
type Send={template:string;to:string;data:Record<string,string>;key:string;replyTo?:string};
/** Never throws: email failures are logged so the saved lead and success state are unaffected. */
export async function sendQuietly(sends:Send[]){
 const {sendTemplateEmail}=await import('./email-templates/send-email');
 await Promise.all(sends.map(async s=>{
  try{const r=await sendTemplateEmail(s.template,s.to,{templateData:s.data,idempotencyKey:s.key,...(s.replyTo?{replyTo:s.replyTo}:{})});
   if(!r.sent)console.warn('Form email skipped: recipient suppressed.',{template:s.template});
  }catch(error){console.error('Form email failed; the record is saved.',{template:s.template,error:error instanceof Error?error.message:String(error)});}
 }));
}
export async function submitEnquiry(data:z.infer<typeof enquirySchema>,request:Request){
 if(!FORM_LIMITS_APPROVED) return {ok:false,status:503,message:'This form is awaiting approval of its anti-spam limit. Your details have not been submitted. Please email '+teamInbox(data.source,data.topic)+'.'};
 if(!SAVE_WITHOUT_EMAIL_APPROVED) return {ok:false,status:503,message:'Email delivery is not configured yet. Your details have not been submitted. Please email '+teamInbox(data.source,data.topic)+'.'};
 const {consumeFormLimit}=await import('./form-limit.server');
 if(!await consumeFormLimit(request,data.kind))return {ok:false,status:429,message:'Thank you for your interest. This form allows five submissions per hour. Please try again in an hour.'};
 if(data.kind==='contact'){
  if(!(CONTACT_TOPICS as readonly string[]).includes(data.topic))return {ok:false,status:422,message:'Please select one of the available subjects.'};
  const {status}=await readContactOptions();
  const id=await createAirtableRecord(CONTACT_TABLE,{'Full Name':data.name,Organisation:data.organisation,Email:data.email,'What can we help with?':data.topic,Message:data.message,Status:status});
  await sendQuietly([
   {template:'contact-acknowledgement',to:data.email,data:{name:data.name,topic:data.topic},key:`contact-ack-${id}`},
   {template:'contact-team-alert',to:'davos@j3d.ai',data:{name:data.name,email:data.email,organisation:data.organisation,topic:data.topic,message:data.message,source:data.source,recordId:id},key:`contact-alert-${id}`,replyTo:data.email},
  ]);
  return {ok:true,status:200,message:'Thank you. Your message was received and our team will be in touch soon.'};
 }
 if(data.kind==='field-guide'){
  const id=await createAirtableRecord(GUIDE_TABLE,{'First name':data.name,Organisation:data.organisation,'Work email':data.email,'Downloaded at':new Date().toISOString(),'Source page':data.source,'GDPR consent':true});
  const {createGuideAccess}=await import('./guide-access.server');const token=await createGuideAccess(id);
  const link=`${new URL(request.url).origin}${GUIDE_PATH}?t=${token}`;
  await sendQuietly([{template:'guide-link',to:data.email,data:{name:data.name,link},key:`guide-link-${id}`}]);
  return {ok:true,status:200,message:'Thank you. Download your field guide below. We have also sent a link to your inbox.',token};
 }
 const id=await createAirtableRecord(NEWSLETTER_TABLE,{Email:data.email,'Signed up at':new Date().toISOString(),'Source page':data.source});
 await sendQuietly([{template:'newsletter-confirmation',to:data.email,data:{},key:`newsletter-${id}`}]);
 return {ok:true,status:200,message:'Thank you for signing up.'};
}
