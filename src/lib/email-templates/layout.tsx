import * as React from 'react'
import {Body,Container,Head,Hr,Html,Img,Link,Preview,Section,Text} from '@react-email/components'
export const SITE_URL='https://j3d.ai'
export const brand={ink:'#1c1b33',navy:'#2a2947',pink:'#ee70c1',lilac:'#f4f1fa',muted:'#5f5d78',serif:"'Cormorant Garamond', Georgia, 'Times New Roman', serif",sans:"'Helvetica Neue', Arial, sans-serif"}
export function HocEmail({preview,children}:{preview:string;children:React.ReactNode}){
 return <Html lang="en" dir="ltr"><Head/><Preview>{preview}</Preview>
  <Body style={{backgroundColor:'#ffffff',margin:0,padding:'24px 0',fontFamily:brand.sans}}>
   <Container style={{maxWidth:'600px',margin:'0 auto',border:`1px solid ${brand.lilac}`}}>
    <Section style={{backgroundColor:brand.ink,padding:'28px 36px',borderBottom:`3px solid ${brand.pink}`}}>
     <Img src={`${SITE_URL}/email/hoc-logo.png`} width="180" height="35" alt="House of Collaboration" style={{display:'block'}}/>
    </Section>
    <Section style={{padding:'36px 36px 12px'}}>{children}</Section>
    <Section style={{backgroundColor:brand.navy,padding:'28px 36px'}}>
     <Text style={{color:'#ffffff',fontFamily:brand.serif,fontSize:'22px',lineHeight:'1.2',margin:'0 0 8px'}}>House of Collaboration</Text>
     <Text style={{color:'#c9c6dc',fontSize:'13px',lineHeight:'1.6',margin:0}}>17-21 January 2027 - Talstrasse 52, 7270 Davos<br/>A J3D.AI platform - Tallinn, Munich, Mumbai, Dubai</Text>
     <Hr style={{borderColor:'#4a4868',margin:'18px 0'}}/>
     <Text style={{color:'#c9c6dc',fontSize:'12px',margin:0}}><Link href={`${SITE_URL}/hoc`} style={{color:'#ffffff'}}>j3d.ai/hoc</Link> - <Link href="mailto:davos@j3d.ai" style={{color:'#ffffff'}}>davos@j3d.ai</Link> - <Link href={`${SITE_URL}/legal/privacy`} style={{color:'#ffffff'}}>Privacy</Link></Text>
    </Section>
   </Container>
  </Body></Html>
}
export const h1={fontFamily:brand.serif,fontSize:'34px',lineHeight:'1.05',fontWeight:500,color:brand.ink,margin:'0 0 20px'}
export const p={fontSize:'15px',lineHeight:'1.65',color:'#2b2a3f',margin:'0 0 16px'}
export const small={fontSize:'13px',lineHeight:'1.6',color:brand.muted,margin:'0 0 16px'}
export const button={display:'inline-block',backgroundColor:brand.pink,color:brand.ink,borderRadius:'999px',padding:'14px 26px',fontSize:'14px',fontWeight:600,textDecoration:'none'}
