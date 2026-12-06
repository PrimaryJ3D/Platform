import {describe,it,expect} from 'vitest';
import {teamInbox,CONTACT_TOPICS} from '../src/lib/form-rules';
import {AIRTABLE_BASE,CONTACT_TABLE,GUIDE_TABLE,NEWSLETTER_TABLE,GUIDE_PATH,FORM_LIMIT,FORM_WINDOW_SECONDS,FORM_LIMITS_APPROVED} from '../src/lib/form-config';
describe('requested form destinations',()=>{
 it('offers exactly the four approved contact subjects in order',()=>{expect([...CONTACT_TOPICS]).toEqual(['AI Readiness','House of Collaboration','Advisory','Other']);});
 it('uses the supplied contact table',()=>{expect([AIRTABLE_BASE,CONTACT_TABLE]).toEqual(['app1PFygdKIVq22Sc','tblUfmfNKEstccJFL']);});
 it('uses the supplied guide table',()=>{expect(GUIDE_TABLE).toBe('tblhJsQyMYlCu20BE');});
 it('uses the supplied newsletter table when Brevo is absent',()=>{expect(NEWSLETTER_TABLE).toBe('tblldxUvTbVh6C86Q');});
 it('serves the requested own-domain guide path',()=>{expect(GUIDE_PATH).toBe('/guide/how-to-master-davos-house-of-collaboration-field-guide-2027.pdf');});
 it('routes House enquiries to the House team',()=>{expect(teamInbox('/hoc/contact','Other')).toBe('davos@j3d.ai');expect(teamInbox('/','House of Collaboration')).toBe('davos@j3d.ai');});
 it('routes J3D.AI enquiries to the company team',()=>{expect(teamInbox('/','Advisory')).toBe('hello@j3d.ai');});
 it('activates the approved five submissions per hour policy',()=>{expect(FORM_LIMITS_APPROVED).toBe(true);expect(FORM_LIMIT).toBe(5);expect(FORM_WINDOW_SECONDS).toBe(3600);});
});
