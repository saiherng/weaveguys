'use client';

import { useLayoutEffect, useRef, type ReactNode } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { prefersCalm, send } from '@/lib/events';

let navigated = false;

/**
 * Wraps every page and runs its scroll motion:
 *   <Headline>   words rise into place
 *   data-mask    opens as it scrolls into view
 *   data-thread  the line in the process section draws itself
 * Without JavaScript, or with reduced motion, everything is simply visible.
 */
export function Page({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const page = ref.current!;
    if (navigated) page.classList.add('arrive');
    navigated = true;
    if (page.querySelector('.hero')) send('entrance', undefined);
    if (prefersCalm()) return;

    gsap.registerPlugin(ScrollTrigger);
    const all = <T extends Element>(s: string) => [...page.querySelectorAll<T>(s)];
    const ctx = gsap.context(() => {
      all<HTMLElement>('[data-headline]').forEach((h) => {
        const visible = h.getBoundingClientRect().top < innerHeight * 0.9;
        gsap.from(h.querySelectorAll('.wm > span'), { yPercent: 118, rotate: 3, duration: 1.15, ease: 'power4.out', stagger: 0.055, delay: visible ? 0.15 : 0, scrollTrigger: visible ? undefined : { trigger: h, start: 'top 88%' } });
      });
      all('[data-mask]').forEach((m) => {
        gsap.fromTo(m, { clipPath: 'inset(22% 9% 22% 9%)' }, { clipPath: 'inset(0% 0% 0% 0%)', ease: 'none', scrollTrigger: { trigger: m, start: 'top 98%', end: 'top 45%', scrub: 0.5 } });
      });
      all('[data-thread]').forEach((t) => {
        gsap.fromTo(t, { clipPath: 'inset(-20% 100% -20% 0%)' }, { clipPath: 'inset(-20% 0% -20% 0%)', ease: 'none', scrollTrigger: { trigger: t, start: 'top 85%', end: 'top 25%', scrub: 0.6 } });
      });
      const lines = all('.hero .ln');
      if (lines.length) {
        gsap.from(lines, { clipPath: 'inset(0% 100% 0% 0%)', duration: 1.3, ease: 'power3.inOut', stagger: 0.1, clearProps: 'clipPath' });
        if (innerWidth > 760) lines.forEach((l, i) => {
          gsap.to(l, { x: () => (i % 2 ? -1 : 1) * innerWidth * 0.09, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 0.4 } });
        });
      }
    }, page);
    document.fonts?.ready.then(() => ScrollTrigger.refresh());
    return () => ctx.revert();
  }, []);

  return <div ref={ref}>{children}</div>;
}
