import {createServerFn} from '@tanstack/react-start';
export const getContactOptions=createServerFn({method:'GET'}).handler(async()=>{
 const {readContactOptions}=await import('./airtable.server');
 const {topics}=await readContactOptions();return {topics};
});
