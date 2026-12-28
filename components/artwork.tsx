import { drawScene, type ArtName } from '@/lib/artwork';

type Props = { name: ArtName; id: string; viewBox?: string; align?: 'xMinYMid' | 'xMidYMid' | 'xMaxYMid'; label?: string };

export function Artwork({ name, id, viewBox = '0 0 1600 1000', align = 'xMidYMid', label }: Props) {
  // The markup is our own, from lib/artwork.ts. Never pass user content here.
  return (
    <svg viewBox={viewBox} preserveAspectRatio={`${align} slice`} {...(label ? { role: 'img', 'aria-label': label } : { 'aria-hidden': true })} dangerouslySetInnerHTML={{ __html: drawScene(name, id) }} />
  );
}
