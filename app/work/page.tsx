import { Headline } from '@/components/headline';
import { Page } from '@/components/page';
import { ProjectCard } from '@/components/project-card';
import { pageMetadata } from '@/lib/metadata';
import { projects } from '@/lib/projects';

export const metadata = pageMetadata('Demo projects', 'Demo websites, stores and web applications that show how Weaveguys approaches design and development.', '/work/');

export default function Work() {
  return (
    <Page>
      <section className="top sm" data-pose="work">
        <div className="w"><Headline as="h1" size={1} lines={['Work.']} /><p className="lead">Every project here is a demo, made to show our approach. None is a client, and no results are claimed.</p></div>
      </section>
      <section data-pose="off" style={{ paddingTop: 32 }}><div className="w"><div className="pj">{projects.map((p) => <ProjectCard key={p.slug} project={p} />)}</div></div></section>
    </Page>
  );
}
