import {useSuspenseQuery} from '@tanstack/react-query';
import {contactOptionsQuery} from '@/lib/form-options.queries';
export function ContactTopic(){const {data}=useSuspenseQuery(contactOptionsQuery);return <label>What can we help with?<select name="topic" defaultValue="" required><option value="" disabled>Select a subject</option>{data.topics.map(topic=><option key={topic} value={topic}>{topic}</option>)}</select></label>;}
