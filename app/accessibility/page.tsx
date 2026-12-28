import Link from 'next/link';
import { LegalPage } from '@/components/legal-page';
import { pageMetadata } from '@/lib/metadata';

export const metadata = pageMetadata('Accessibility statement', 'How the Weaveguys website supports accessibility.', '/accessibility/');

const sections: [string, React.ReactNode][] = [
  ['What we aim for', 'We design toward the Web Content Accessibility Guidelines (WCAG) 2.2, level AA. This site has not had an independent audit.'],
  ['What is in place', 'Keyboard access throughout, visible focus, labeled form fields with written errors, and text that does not depend on the 3D artwork.'],
  ['Motion', 'If your device is set to reduce motion, the sculpture holds still, page transitions are off and text appears at once.'],
  ['Tell us about a problem', <>If something blocks you, use the <Link className="lk" href="/contact/">contact page</Link> and say which page you were on.</>],
];

export default function Accessibility() {
  return <LegalPage title="Accessibility statement" sections={sections} />;
}
