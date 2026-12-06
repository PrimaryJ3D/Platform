import * as React from 'react'
import {Button,Heading,Section,Text} from '@react-email/components'
import type {TemplateEntry} from './registry'
import {HocEmail,button,h1,p,small} from './layout'
const Email=({name,link}:{name?:string;link?:string})=><HocEmail preview="Your House of Collaboration field guide">
 <Heading style={h1}>Your field guide is here.</Heading>
 <Text style={p}>{name?`Hi ${name},`:'Hi,'}</Text>
 <Text style={p}>Thank you for asking for How to Master Davos. It is our practical guide to the week, written to help you plan your time and make the conversations count.</Text>
 <Section style={{margin:'8px 0 24px'}}><Button href={link??'https://j3d.ai/hoc'} style={button}>Download the field guide</Button></Section>
 <Text style={small}>This link stays open for seven days. If it has expired, just reply to this email and we will send you a fresh copy.</Text>
 <Text style={p}>Warm regards,<br/>The House of Collaboration team</Text>
</HocEmail>
export const template={component:Email,subject:'Your House of Collaboration field guide',displayName:'Field guide link',previewData:{name:'Jane',link:'https://j3d.ai/guide/how-to-master-davos-house-of-collaboration-field-guide-2027.pdf?t=preview'}} satisfies TemplateEntry
