import {createServerFn} from '@tanstack/react-start';
import {CONTACT_TOPICS} from './form-rules';
export const getContactOptions=createServerFn({method:'GET'}).handler(async()=>({topics:[...CONTACT_TOPICS]}));
