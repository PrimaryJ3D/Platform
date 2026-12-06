import * as React from 'react'
import {Heading,Text} from '@react-email/components'
import type {TemplateEntry} from './registry'
import {HocEmail,h1,p,small} from './layout'
type Props={name?:string;email?:string;organisation?:string;topic?:string;message?:string;source?:string;recordId?:string}
const Row=({label,value}:{label:string;value?:string})=><Text style={p}><strong>{label}:</strong> {value||'-'}</Text>
const Email=(d:Props)=><HocEmail preview={`New enquiry from ${d.name??'the website'}`}>
 <Heading style={h1}>New contact enquiry.</Heading>
 <Row label="Name" value={d.name}/><Row label="Email" value={d.email}/><Row label="Organisation" value={d.organisation}/><Row label="Subject" value={d.topic}/><Row label="Page" value={d.source}/>
 <Text style={{...p,whiteSpace:'pre-wrap',borderLeft:'3px solid #ee70c1',paddingLeft:'14px'}}>{d.message||'-'}</Text>
 <Text style={small}>Saved in Airtable as {d.recordId||'-'}. Reply directly to reach the sender.</Text>
</HocEmail>
export const template={component:Email,subject:(d:Record<string,unknown>)=>`New enquiry: ${String(d['topic']??'Website contact')}`,displayName:'Contact team alert',to:'davos@j3d.ai',previewData:{name:'Jane Doe',email:'jane@example.com',organisation:'Example AG',topic:'Partnership',message:'We would like to talk about a partnership.',source:'/hoc/contact',recordId:'rec123'}} satisfies TemplateEntry
