import {queryOptions} from '@tanstack/react-query';
import {getContactOptions} from './form-options.functions';
export const contactOptionsQuery=queryOptions({queryKey:['contact-options'],queryFn:()=>getContactOptions(),staleTime:60000});
