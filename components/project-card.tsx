import Link from 'next/link';
import type { Project } from '@/lib/projects';
import { Artwork } from './artwork';

export function ProjectCard({ project: p }: { project: Project }) {
  const href = `/work/${p.slug}/`;
  return (
    <article>
      <Link className="pv" href={href} aria-label={`View ${p.name}, a demo project`} data-mask>
        <Artwork name={p.art} id={`card-${p.slug}`} align={p.art === 'field' ? 'xMaxYMid' : 'xMinYMid'} />
      </Link>
      <h3><Link href={href}>{p.name}</Link></h3>
      <p className="mut">{p.summary}</p>
      <div className="row m">
        <span><span className="demo">Demo project</span>&ensp;{p.industry}</span>
        <span>{p.services}</span>
      </div>
      <p className="m" style={{ marginTop: 8 }}>{p.technologies.join(', ')}</p>
    </article>
  );
}
