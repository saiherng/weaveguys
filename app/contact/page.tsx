import { ContactEmail } from '@/components/contact-email';
import { Headline } from '@/components/headline';
import { InquiryForm } from '@/components/inquiry-form';
import { Page } from '@/components/page';
import { faq } from '@/lib/faq';
import { pageMetadata } from '@/lib/metadata';

export const metadata = pageMetadata('Start a project', 'Tell Weaveguys about your website, store or web application. Rough notes are fine.', '/contact/');

export default function Contact() {
  return (
    <Page>
      <section className="top sm" data-pose="contact"><div className="w"><Headline as="h1" size={1} lines={['Start a', 'project.']} /><p className="lead">Rough notes are fine. It takes about a minute.</p></div></section>
      <section className="sd" data-pose="off" style={{ border: 0, paddingTop: 32 }}>
        <div className="w cg">
          <div><InquiryForm /></div>
          <aside>
            <div><h2 className="h">What happens next</h2><p>We read your notes, come back with questions, and suggest a first conversation. A proposal follows only if we both want one.</p></div>
            <div><h2 className="h">Email</h2><ContactEmail /></div>
          </aside>
        </div>
      </section>
      <section id="faq" data-pose="off">
        <div className="w">
          <Headline size={2} lines={['Good questions.']} style={{ marginBottom: 48 }} />
          <div>{faq.map((f) => <details name="faq" key={f.question}><summary>{f.question}</summary><p>{f.answer}</p></details>)}</div>
        </div>
      </section>
    </Page>
  );
}
