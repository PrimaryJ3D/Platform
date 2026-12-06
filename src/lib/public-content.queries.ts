import {queryOptions} from '@tanstack/react-query';
import {getPublicContent} from './public-content.functions';
export const publicContentQuery=queryOptions({queryKey:['public-site-content'],queryFn:()=>getPublicContent(),staleTime:60000});
