import Link from 'next/link';
import { Headline } from '@/components/headline';
import { Page } from '@/components/page';
import { Swatch } from '@/components/swatch';
import { pageMetadata } from '@/lib/metadata';
import { services } from '@/lib/services';

export const metadata = pageMetadata('Web design and development services', 'Custom website design, web development, e-commerce, web applications, hosting support, and SEO and performance work.', '/services/');

const List = ({ title, items }: { title: string; items: string[] }) => <div><h3>{title}</h3><ul>{items.map((x) => <li key={x}>{x}</li>)}</ul></div>;

export default function Services() {
  return (
    <Page>
      <section className="top sm" data-pose="services">
        <div className="w"><Headline as="h1" size={1} lines={['Services.']} /><p className="lead">Take one on its own, or combine several into one project. Each is priced from its scope before work starts.</p></div>
      </section>
      {services.map((s, i) => (
        <section className="sd" id={s.slug} data-pose="off" key={s.slug}>
          <div className="w sdg">
            <div><Headline size={3} lines={[s.title]} /><div className="art"><Swatch pattern={i} columns={32} rows={12} darkRow={5} /></div></div>
            <div>
              <p className="lead">{s.overview}</p>
              <div className="kv"><List title="What it covers" items={s.covers} /><List title="What you receive" items={s.receives} /></div>
              <Link className="btn b" href={`/contact/?service=${encodeURIComponent(s.formOption)}`}>{s.cta}</Link>
            </div>
          </div>
        </section>
      ))}
    </Page>
  );
}
