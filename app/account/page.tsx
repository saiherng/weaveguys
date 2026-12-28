import type { Metadata } from 'next';
import { Account } from '@/components/account/account';
import { Page } from '@/components/page';
import { pageMetadata } from '@/lib/metadata';

export const metadata: Metadata = {
  ...pageMetadata('Your account', 'Sign in to follow your project, pay for work and manage hosting.', '/account/'),
  robots: { index: false },
};

export default function AccountPage() {
  return <Page><Account /></Page>;
}
