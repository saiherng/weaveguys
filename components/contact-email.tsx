import { site } from '@/lib/site';

export const ContactEmail = () => <p>{site.email ? <a href={`mailto:${site.email}`}>{site.email}</a> : 'Address to be added'}</p>;
