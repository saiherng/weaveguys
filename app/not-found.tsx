import Link from 'next/link';
import { Headline } from '@/components/headline';
import { Page } from '@/components/page';

export const metadata = { title: 'Page not found' };

export default function NotFound() {
  return (
    <Page>
      <section className="top" data-pose="work">
        <div className="w"><Headline as="h1" size={1} lines={['A loose', 'thread.']} /><p className="lead">This page doesn’t exist, or it has moved.</p><p className="cta"><Link className="btn a" href="/">Go to the home page</Link></p></div>
      </section>
    </Page>
  );
}
