import Link from 'next/link';
import { LegalPage } from '@/components/legal-page';
import { pageMetadata } from '@/lib/metadata';

export const metadata = pageMetadata('Privacy policy', 'What Weaveguys collects, why, and who handles it.', '/privacy/');

const sections: [string, React.ReactNode][] = [
  ['What we collect', 'The details you type into the project form: name, email, the services and budget you choose, and your project notes.'],
  ['If you create an account', 'Google gives us your name, email address and profile picture link when you sign in. We never see your Google password. We also keep your projects, charges and payment status.'],
  ['Why we collect it', 'To run your account, and to reply to your inquiry and prepare a proposal. We do not sell your details or add you to a mailing list.'],
  ['How long we keep it', 'A retention period needs to be set by Weaveguys before launch.'],
  ['Who else sees it', 'Supabase stores accounts and handles sign-in. Stripe takes payments and holds card details, which never reach us. The form and email providers will be named here once chosen.'],
  ['Your choices', <>You can ask to see, correct or delete your details through the <Link className="lk" href="/contact/">contact page</Link>. Depending on where you live, you may have further legal rights.</>],
];

export default function Privacy() {
  return <LegalPage title="Privacy policy" sections={sections} />;
}
