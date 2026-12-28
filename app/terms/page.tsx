import { LegalPage } from '@/components/legal-page';
import { pageMetadata } from '@/lib/metadata';

export const metadata = pageMetadata('Terms and conditions', 'Terms for using the Weaveguys website and client accounts.', '/terms/');

const sections: [string, React.ReactNode][] = [
  ['This website', 'The site is provided for general information. We try to keep it accurate but do not guarantee that it is complete.'],
  ['Project work', 'Client projects are governed by the signed proposal and agreement for that project, not by this page.'],
  ['Accounts and payments', 'One-off charges are for agreed project work. Hosting renews every month until you cancel it in your account. Refund terms, taxes and what happens to a site after hosting ends need to be confirmed by Weaveguys.'],
  ['Demo projects', 'Halden, Fieldnote, Northlight and Tidewater are invented for demonstration. They are not clients, and any resemblance to real businesses is unintended.'],
  ['Ownership', 'The design, text, code and artwork on this site belong to Weaveguys unless noted. Ownership of client work is set out in each agreement.'],
  ['Governing law', 'The applicable law and location need to be confirmed by Weaveguys.'],
];

export default function Terms() {
  return <LegalPage title="Terms and conditions" sections={sections} />;
}
