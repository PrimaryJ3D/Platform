import * as React from 'react'
import {Heading,Text} from '@react-email/components'
import type {TemplateEntry} from './registry'
import {HocEmail,h1,p} from './layout'
const Email=()=><HocEmail preview="You are on the House of Collaboration list">
 <Heading style={h1}>You are on the list.</Heading>
 <Text style={p}>Thank you for signing up. We will write when there is something worth your time, such as programme news and invitations for House of Collaboration 2027 in Davos.</Text>
 <Text style={p}>Warm regards,<br/>The House of Collaboration team</Text>
</HocEmail>
export const template={component:Email,subject:'Thank you for signing up',displayName:'Newsletter confirmation',previewData:{}} satisfies TemplateEntry
