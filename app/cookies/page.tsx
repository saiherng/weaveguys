import { LegalPage } from '@/components/legal-page';
import { pageMetadata } from '@/lib/metadata';

export const metadata = pageMetadata('Cookie policy', 'What this website stores in your browser.', '/cookies/');

const sections: [string, React.ReactNode][] = [
  ['What this site uses today', 'No advertising or analytics cookies. Your browser remembers your light or dark choice, and keeps you signed in if you have an account. Stripe sets its own cookies on its payment pages.'],
  ['If that changes', 'Any analytics tool will be listed here with its purpose and duration, and where the law requires it you will be asked first.'],
  ['Your browser', 'You can clear or block stored data in your browser settings. You will be signed out, and everything except your account will still work.'],
];

export default function Cookies() {
  return <LegalPage title="Cookie policy" sections={sections} />;
}
