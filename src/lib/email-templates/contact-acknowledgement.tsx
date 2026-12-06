import * as React from 'react'
import {Heading,Text} from '@react-email/components'
import type {TemplateEntry} from './registry'
import {HocEmail,h1,p,small} from './layout'
const Email=({name,topic}:{name?:string;topic?:string})=><HocEmail preview="We have your message">
 <Heading style={h1}>Thank you for getting in touch.</Heading>
 <Text style={p}>{name?`Hi ${name},`:'Hi,'}</Text>
 <Text style={p}>We have your message{topic?` about ${topic}`:''} and someone from our team will come back to you soon, usually within two working days.</Text>
 <Text style={small}>If anything changes in the meantime, simply reply to this email.</Text>
 <Text style={p}>Warm regards,<br/>The House of Collaboration team</Text>
</HocEmail>
export const template={component:Email,subject:'We have your message',displayName:'Contact acknowledgement',previewData:{name:'Jane',topic:'Partnership'}} satisfies TemplateEntry
