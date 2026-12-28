'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { listen } from '@/lib/events';
import { ThemeToggle } from './theme-toggle';

export function SiteHeader() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [signedIn, setSignedIn] = useState(false);
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => setOpen(false), [path]);
  useEffect(() => listen('signed-in', setSignedIn), []);
  useEffect(() => {
    const scroll = () => document.documentElement.classList.toggle('scrolled', scrollY > 40);
    scroll();
    addEventListener('scroll', scroll, { passive: true });
    return () => removeEventListener('scroll', scroll);
  }, []);
  useEffect(() => {
    if (!open) return;
    const wide = matchMedia('(min-width: 961px)'), close = () => setOpen(false);
    const key = (e: KeyboardEvent) => { if (e.key === 'Escape') { close(); button.current?.focus(); } };
    document.documentElement.style.overflow = 'hidden';
    addEventListener('keydown', key);
    wide.addEventListener('change', close);
    return () => {
      document.documentElement.style.overflow = '';
      removeEventListener('keydown', key);
      wide.removeEventListener('change', close);
    };
  }, [open]);

  const links = [['/services/', 'Services'], ['/work/', 'Work'], ['/account/', signedIn ? 'Account' : 'Sign in']];
  const item = ([href, text]: string[]) => (
    <Link key={href} href={href} aria-current={(href === '/' ? path === '/' : path.startsWith(href)) ? 'page' : undefined} onClick={() => setOpen(false)}>{text}</Link>
  );

  return (
    <>
      <header className="nav">
        <div className="bar">
          <Link className="logo" href="/" aria-label="Weaveguys, home">
            <svg viewBox="0 0 32 21" fill="none" strokeWidth="3.6" aria-hidden="true">
              <path d="M2 1l7.5 18L17 1" stroke="currentColor" />
              <path d="M12 5.6L13.6 1.6M15.4 6.2L22.5 19L30 1" stroke="#FF6B1A" />
            </svg>
            Weaveguys
          </Link>
          <nav aria-label="Main">{links.map(item)}</nav>
          <Link className="btn a" href="/contact/">Start a Project</Link>
          <ThemeToggle />
          <button id="mb" type="button" ref={button} aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>{open ? 'Close' : 'Menu'}</button>
        </div>
      </header>
      <div id="menu" className={open ? 'open' : undefined}>
        <nav className="d" aria-label="Mobile">{[['/', 'Home'], ...links].map(item)}</nav>
        <Link className="btn a" href="/contact/" onClick={() => setOpen(false)}>Start a Project</Link>
      </div>
    </>
  );
}
