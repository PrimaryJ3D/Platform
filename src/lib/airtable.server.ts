import {z} from 'zod';
import {AIRTABLE_BASE,CONTACT_TABLE} from './form-config';
export async function airtableRequest(path:string,method='GET',body?:unknown):Promise<unknown>{
 const key=process.env['AIRTABLE_API_KEY'],lovable=process.env['LOVABLE_API_KEY'];
 if(!key||!lovable)throw new Error('Airtable is not configured.');
 const response=await fetch('https://connector-gateway.lovable.dev/airtable'+path,{method,headers:{Authorization:`Bearer ${lovable}`,'X-Connection-Api-Key':key,'Content-Type':'application/json'},...(body===undefined?{}:{body:JSON.stringify(body)})});
 if(!response.ok){const error=await response.text();console.error(`Airtable request failed [${response.status}]: ${error}`);throw new Error(`Airtable request failed [${response.status}]: ${error}`);}
 return response.json();
}
const fieldSchema=z.object({name:z.string(),options:z.object({choices:z.array(z.object({name:z.string()})).optional()}).optional()});
const schema=z.object({tables:z.array(z.object({id:z.string(),fields:z.array(fieldSchema)}))});
/** Reads the first Status choice for new contact enquiries; subjects come from CONTACT_TOPICS. */
export async function readContactOptions(){
 const data=schema.parse(await airtableRequest(`/v0/meta/bases/${AIRTABLE_BASE}/tables`));
 const fields=data.tables.find(t=>t.id===CONTACT_TABLE)?.fields;
 const topics=fields?.find(f=>f.name==='What can we help with?')?.options?.choices?.map(c=>c.name)??[];
 const status=fields?.find(f=>f.name==='Status')?.options?.choices?.[0]?.name;
 if(!status)throw new Error('Contact form status choices are unavailable.');
 return {topics,status};
}
/** typecast lets Airtable add a select option, such as a new contact subject, the first time it is used. */
export async function createAirtableRecord(table:string,fields:Record<string,string|boolean>){
 const result=z.object({records:z.array(z.object({id:z.string()}))}).parse(await airtableRequest(`/v0/${AIRTABLE_BASE}/${table}`,'POST',{records:[{fields}],typecast:true}));
 const record=result.records[0];if(!record)throw new Error('Airtable did not save the record.');return record.id;
}
