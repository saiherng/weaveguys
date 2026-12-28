'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { send } from '@/lib/events';
import { services } from '@/lib/services';
import { Swatch } from './swatch';

/** The six services on the home page. Opening one re-threads the ribbon with that service's weave. */
export function ServiceList() {
  const [open, setOpen] = useState<number | null>(0);

  useEffect(() => {
    const t = setTimeout(() => ScrollTrigger.refresh(), 700); // after the row has finished opening
    return () => clearTimeout(t);
  }, [open]);

  const toggle = (i: number) => {
    const next = open === i ? null : i;
    setOpen(next);
    if (next !== null) send('pattern', next);
  };

  return (
    <ul className="svc">
      {services.map((s, i) => (
        <li key={s.slug} className={open === i ? 'on' : undefined}>
          <button type="button" aria-expanded={open === i} aria-controls={`service-${s.slug}`} onClick={() => toggle(i)}>
            <span className="m">0{i + 1}</span>
            <h3>{s.title}</h3>
            <Swatch pattern={i} columns={16} rows={8} darkRow={3} />
          </button>
          <div className="x" id={`service-${s.slug}`}>
            <div>
              <p>{s.summary}</p>
              <ul>{s.covers.map((c) => <li key={c}>{c}</li>)}</ul>
              <Link className="lk" href={`/services/#${s.slug}`}>More about {s.short ?? s.title}</Link>
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}
