'use client';

import { useEffect, useRef } from 'react';
import { listen, prefersCalm } from '@/lib/events';
import { currentPose } from '@/lib/poses';
import type { Ribbon } from '@/lib/ribbon';

/** The 3D ribbon behind every page. It lives in the root layout, so it survives navigation. */
export function RibbonCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!, calm = prefersCalm(), root = document.documentElement;
    const aim = { x: 0, y: 0 }, pointer = { x: 0, y: 0 };
    let ribbon: Ribbon | null = null, gone = false, raf = 0, last = 0, time = calm ? 2 : 0, grow = calm ? 3 : 0;
    let frames = 0, slow = 0, lowRes = false, drawn = '';
    let from = 1, to = 1, blend = 1;

    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      if (!ribbon || document.hidden) return;
      const gap = now - last, dt = Math.min(0.05, gap / 1000);
      last = now;
      const p = currentPose(document.querySelectorAll<HTMLElement>('main [data-pose]'));
      canvas.style.opacity = String(p?.opacity ?? 0);
      if (!p || p.opacity < 0.01) { drawn = ''; return; }
      const dark = root.dataset.mode === 'dark';
      if (calm) {
        // Still picture: draw again only when something visible has changed.
        const key = JSON.stringify([p, dark, to, canvas.width, canvas.height]);
        if (key === drawn) return;
        drawn = key;
      } else {
        // Drop the resolution once if this device cannot keep up.
        if (!lowRes && ++frames > 20 && frames < 140 && gap > 34 && ++slow > 45) { lowRes = true; ribbon.resize(true); }
        time += dt;
        if (grow < 3) grow += dt * 0.85;
        if (blend < 1) blend = Math.min(1, blend + dt * 1.6);
        pointer.x += (aim.x - pointer.x) * 0.05;
        pointer.y += (aim.y - pointer.y) * 0.05;
        const scrolled = scrollY / innerHeight;
        p.ry += Math.sin(now / 5200) * 0.1 + scrolled * 0.09;
        if (p.first) p.y += scrolled * 0.35;
      }
      ribbon.draw({ pose: p, pointer, time, grow, dark, patternFrom: from, patternTo: to, patternMix: blend * blend * (3 - 2 * blend) });
    };

    import('@/lib/ribbon').then(({ createRibbon }) => {
      if (gone) return;
      ribbon = createRibbon(canvas);
      ribbon.resize();
      raf = requestAnimationFrame(tick);
    }).catch(() => { canvas.style.display = 'none'; }); // No WebGL: the pages read fine without it.

    const resize = () => { ribbon?.resize(lowRes); drawn = ''; };
    const move = (e: PointerEvent) => { aim.x = (e.clientX / innerWidth) * 2 - 1; aim.y = (e.clientY / innerHeight) * 2 - 1; };
    addEventListener('resize', resize);
    if (!calm && matchMedia('(hover: hover) and (pointer: fine)').matches) addEventListener('pointermove', move, { passive: true });
    const off = [
      listen('pattern', (k) => { if (k === to) return; if (blend > 0.5) from = to; to = k; blend = calm ? 1 : 0; }),
      listen('entrance', () => { if (!calm) grow = Math.min(grow, 0.1); }),
    ];
    return () => {
      gone = true;
      cancelAnimationFrame(raf);
      removeEventListener('resize', resize);
      removeEventListener('pointermove', move);
      off.forEach((f) => f());
      ribbon?.dispose();
    };
  }, []);

  return <canvas id="gl" ref={ref} aria-hidden="true" />;
}
