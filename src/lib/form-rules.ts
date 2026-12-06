/** The four contact subjects, in this order, identical on J3D.AI and House of Collaboration. */
export const CONTACT_TOPICS=['AI Readiness','House of Collaboration','Advisory','Other'] as const;
export function teamInbox(source:string,topic:string){return source.startsWith('/hoc')||topic==='House of Collaboration'?'davos@j3d.ai':'hello@j3d.ai';}
