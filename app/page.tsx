import type { Metadata } from 'next';
import Link from 'next/link';
import { Headline } from '@/components/headline';
import { HeroTitle } from '@/components/hero-title';
import { Page } from '@/components/page';
import { ProjectCard } from '@/components/project-card';
import { ServiceList } from '@/components/service-list';
import { pageMetadata } from '@/lib/metadata';
import { projects } from '@/lib/projects';

const title = 'Weaveguys, web design and development studio';
export const metadata: Metadata = {
  ...pageMetadata(title, 'Weaveguys is an independent web design and development studio creating custom websites, online stores and web applications for ambitious businesses.', '/'),
  title: { absolute: title },
};

const steps = [
  ['Discover', 'We learn what the site has to do and write down the scope and price.'],
  ['Design', 'You see structure first, then full designs for phone and desktop.'],
  ['Develop', 'We build on a private preview link, so you can watch it take shape.'],
  ['Launch & Evolve', 'The site goes live. We host and look after it if you want us to.'],
];

export default function Home() {
  return (
    <Page>
      <section className="hero" data-pose="hero">
        <div className="w">
          <HeroTitle />
          <div className="foot">
            <div>
              <p className="lead">Weaveguys is an independent web design and development studio creating thoughtful, high-performing digital experiences for ambitious businesses.</p>
              <div className="cta"><Link className="btn a" href="/contact/">Start a Project</Link><Link className="btn b" href="/work/">Explore Our Work</Link></div>
            </div>
          </div>
        </div>
      </section>

      <section data-pose="cloth">
        <div className="w">
          <Headline size={2} lines={['What we bring', 'to the table.']} style={{ marginBottom: 'clamp(40px,5vw,80px)' }} />
          <ServiceList />
        </div>
      </section>

      <section data-pose="off">
        <div className="w">
          <div className="hd"><Headline size={2} lines={['Selected work.']} /><p>Demo projects, invented to show how we think. Client work will take their place.</p></div>
          <div className="pj">{projects.slice(0, 2).map((p) => <ProjectCard key={p.slug} project={p} />)}</div>
          <p style={{ marginTop: 64 }}><Link className="btn b" href="/work/">See all {projects.length} projects</Link></p>
        </div>
      </section>

      <section data-pose="off" id="process" style={{ paddingTop: 0 }}>
        <div className="w">
          <Headline size={2} lines={['From first idea', 'to final pixel.']} style={{ marginBottom: 'clamp(40px,6vw,96px)' }} />
          <div className="stw">
            <ol className="st">
              {steps.map(([name, text], i) => <li key={name}><span className="n" aria-hidden="true">{i + 1}</span><h3>{name}</h3><p>{text}</p></li>)}
            </ol>
            <svg viewBox="0 0 1000 100" preserveAspectRatio="none" aria-hidden="true" data-thread><path d="M0 60 C80 20 170 30 250 55 S420 80 500 50 S680 15 750 48 S920 80 1000 40" /></svg>
          </div>
        </div>
      </section>

      <section className="lt" id="hosting" data-pose="off">
        <div className="w host">
          <Headline size={2} lines={['We build it.', 'We can host it too.']} />
          <div>
            <p className="lead">Every client gets an account: follow your project, pay for the work, and manage monthly hosting in one place.</p>
            <p className="cta"><Link className="btn k" href="/account/">Create an account</Link></p>
          </div>
        </div>
      </section>

      <section className="end" data-pose="end">
        <div className="w">
          <Headline size={1} lines={['Have something', 'good in mind?', 'Let’s build it.']} accentLast />
          <p className="lead">Whether you need a brand-new website, a digital product, or a better online experience, we’d love to hear about it.</p>
          <Link className="btn a" href="/contact/">Let’s Talk About Your Project</Link>
        </div>
      </section>
    </Page>
  );
}
