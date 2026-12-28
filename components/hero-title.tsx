'use client';

import { useLayoutEffect, useRef } from 'react';

const LINES = ['We weave ideas', 'into digital', 'experiences.'];

/** The three lines are pulled to one width with the typeface's width axis, like thread beaten to an edge. The middle one passes under the ribbon. */
export function HeroTitle() {
  const ref = useRef<HTMLHeadingElement>(null);

  useLayoutEffect(() => {
    const h1 = ref.current!, lines = [...h1.querySelectorAll<HTMLElement>('.ln')], box = h1.parentElement!;
    const fit = () => {
      if (innerWidth <= 760) { lines.forEach((l) => { l.style.fontStretch = ''; }); return; }
      const widest = lines.map((l) => { l.style.fontStretch = '125%'; return l.offsetWidth; });
      const goal = Math.min(box.clientWidth - 2 * parseFloat(getComputedStyle(box).paddingLeft), ...widest);
      lines.forEach((l) => {
        let low = 75, high = 125;
        for (let i = 0; i < 8; i++) {
          const mid = (low + high) / 2;
          l.style.fontStretch = `${mid}%`;
          if (l.offsetWidth > goal) high = mid; else low = mid;
        }
        l.style.fontStretch = `${low}%`;
      });
    };
    fit();
    document.fonts?.ready.then(fit);
    addEventListener('resize', fit);
    return () => removeEventListener('resize', fit);
  }, []);

  return (
    <h1 className="d" ref={ref} aria-label={LINES.join(' ')}>
      {LINES.map((l, i) => <span key={l} className={i === 1 ? 'ln under' : 'ln'}>{l} </span>)}
    </h1>
  );
}
