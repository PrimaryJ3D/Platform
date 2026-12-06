import {describe,expect,it} from 'vitest';
import {linkEvent} from '../src/lib/analytics';
describe('conversion link events',()=>{
 it('maps the Airtable application form to apply_click',()=>{expect(linkEvent('https://airtable.com/app1PFygdKIVq22Sc/pagKpwlgJmumn1Uwq/form')).toBe('apply_click');});
 it('maps the Calendly link to calendly_click',()=>{expect(linkEvent('https://calendly.com/j3d-ai/hoc')).toBe('calendly_click');});
 it('ignores the media accreditation form',()=>{expect(linkEvent('https://airtable.com/app1PFygdKIVq22Sc/pagn7SumhphcO9Lyv/form')).toBeNull();});
});
