import type { ReactNode } from 'react';
import { STAGES, usd, type Charge, type ClientProject } from '@/lib/account';

const day = (d: string) => new Date(d).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });

function statusText(c: Charge) {
  switch (c.status) {
    case 'due': return c.kind === 'monthly' ? 'Not started' : 'Waiting for payment';
    case 'paid': return c.paid_at ? `Paid ${day(c.paid_at)}` : 'Paid';
    case 'active': return 'Active, renews monthly';
    case 'past_due': return 'Last payment failed';
    case 'canceled': return 'Canceled';
    case 'refunded': return 'Refunded';
    default: return '';
  }
}

/** One project: its stage, its charges and, for the studio, the editing forms passed as children. */
export function ProjectPanel({ project: p, action, children }: { project: ClientProject; action: (c: Charge) => ReactNode; children?: ReactNode }) {
  const at = STAGES.indexOf(p.stage), charges = p.charges.filter((c) => c.status !== 'removed');
  return (
    <article className="pr">
      <header>
        <h2>{p.name}</h2>
        {p.site_url?.startsWith('https://') && <a className="lk" href={p.site_url} rel="noopener">Visit site</a>}
      </header>
      <ol className="sg" aria-label="Project stage">
        {STAGES.map((s, i) => <li key={s} className={i <= at ? 'y' : undefined} aria-current={i === at ? 'step' : undefined}>{s}</li>)}
      </ol>
      {charges.length ? (
        <ul className="ch">
          {charges.map((c) => (
            <li key={c.id}>
              <div><b>{c.label}</b><span>{statusText(c)}</span></div>
              <div className="am">{usd(c.amount_cents)}{c.kind === 'monthly' && <span>a month</span>}</div>
              <div className="ac">{action(c)}</div>
            </li>
          ))}
        </ul>
      ) : <p className="mut">No charges yet.</p>}
      {children}
    </article>
  );
}
