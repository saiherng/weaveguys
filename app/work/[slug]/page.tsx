import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Artwork } from '@/components/artwork';
import { Headline } from '@/components/headline';
import { Page } from '@/components/page';
import { pageMetadata } from '@/lib/metadata';
import { projects } from '@/lib/projects';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props) {
  const { slug } = await params, p = projects.find((x) => x.slug === slug);
  return p ? pageMetadata(`${p.name}, a demo project`, p.summary, `/work/${slug}/`) : {};
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params, i = projects.findIndex((x) => x.slug === slug);
  if (i < 0) notFound();
  const p = projects[i], next = projects[(i + 1) % projects.length];
  const facts = [['Industry', p.industry], ['Services', p.services], ['Technology', p.technologies.join(', ')], ['Client', 'None. Invented by the studio']];

  return (
    <Page>
      <div className="cs">
        <section className="top sm" data-pose="project">
          <div className="w">
            <p style={{ marginBottom: 22 }}><span className="demo m">Demo project</span></p>
            <Headline as="h1" size={1} lines={[p.name]} />
            <p className="lead">{p.summary}</p>
            <dl className="facts">{facts.map(([k, v]) => <div key={k}><dt className="m">{k}</dt><dd>{v}</dd></div>)}</dl>
          </div>
        </section>
        <div className="art" data-mask style={{ position: 'relative', zIndex: 3 }}><Artwork name={p.art} id={p.slug} label={`Artwork showing the ${p.name} interface`} /></div>
        <section data-pose="off">
          <div className="w">
            <div className="two"><div><h2 className="h">Objective</h2><p className="lead">{p.objective}</p></div><div><h2 className="h">Challenge</h2><p className="lead">{p.challenge}</p></div></div>
            <p className="say" style={{ fontSize: 'clamp(28px,3.9vw,68px)', lineHeight: 1.06, letterSpacing: '-.035em', maxWidth: '20em', margin: 'clamp(72px,9vw,150px) 0' }}>{p.solution}</p>
            <div className="crops">{p.details.map((v, n) => <div data-mask key={v}><Artwork name={p.art} id={`${p.slug}-${n}`} viewBox={v} /></div>)}</div>
            <div className="two" style={{ marginTop: 72 }}>
              <div><h2 className="h">Outcome</h2><p className="mut">Not measured, because this project was never released. A client case study would report results here, with their source and dates.</p></div>
              <div><h2 className="h">Something similar in mind?</h2><p><Link className="lk" href="/contact/">Start a project</Link></p></div>
            </div>
          </div>
        </section>
        <section data-pose="off" style={{ paddingTop: 0 }}><div className="w"><p className="mut">Next project</p><Link className="nx d" href={`/work/${next.slug}/`}>{next.name}</Link></div></section>
      </div>
    </Page>
  );
}
