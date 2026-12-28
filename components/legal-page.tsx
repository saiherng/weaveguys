import type { ReactNode } from 'react';
import { Headline } from './headline';
import { Page } from './page';

export function LegalPage({ title, sections }: { title: string; sections: [string, ReactNode][] }) {
  return (
    <Page>
      <section className="top sm" data-pose="legal"><div className="w"><Headline as="h1" size={2} lines={[title]} /></div></section>
      <section className="sd">
        <div className="w lg">
          <p className="note">Draft wording for Weaveguys. Have it reviewed for your location and business before launch, and add the date it takes effect.</p>
          {sections.map(([heading, body]) => <div key={heading}><h2>{heading}</h2><p>{body}</p></div>)}
        </div>
      </section>
    </Page>
  );
}
