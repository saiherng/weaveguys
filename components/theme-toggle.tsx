'use client';

import { useEffect, useState } from 'react';
import { flushSync } from 'react-dom';
import { prefersCalm } from '@/lib/events';

export function ThemeToggle() {
  const [dark, setDark] = useState(false);
  useEffect(() => setDark(document.documentElement.dataset.mode === 'dark'), []);

  const toggle = () => {
    const next = !dark, root = document.documentElement;
    const flip = () => {
      if (next) root.dataset.mode = 'dark'; else delete root.dataset.mode;
      flushSync(() => setDark(next));
    };
    if (document.startViewTransition && !prefersCalm()) document.startViewTransition(flip); else flip();
    try { localStorage.setItem('wg-mode', next ? 'dark' : 'light'); } catch { /* private window: the choice just isn't kept */ }
  };

  return (
    <button id="mode" type="button" aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'} onClick={toggle}>
      <svg className="moon" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z" /></svg>
      <svg className="sun" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4.2" /><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4" /></svg>
    </button>
  );
}
