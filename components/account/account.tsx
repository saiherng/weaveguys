'use client';

import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { SAMPLE, billing, loadAccount, signIn, signOut, supabase, usd, type AccountData, type Charge } from '@/lib/account';
import { send } from '@/lib/events';
import { accountsOpen } from '@/lib/site';
import { ProjectPanel } from './project-panel';
import { StudioView, type Run } from './studio-view';

type Note = { text: string; bad?: boolean } | null;
const LOAD_FAILED = { text: 'Your account didn’t load. Check your connection and refresh the page.', bad: true };

/** Nothing here decides who may see or pay what. The database rules and server functions do. */
export function Account() {
  const [data, setData] = useState<AccountData | null>(null);
  const [loading, setLoading] = useState(accountsOpen);
  const [sample, setSample] = useState(false);
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState<Note>(null);

  const show = useCallback((next: AccountData | null) => { setData(next); send('signed-in', Boolean(next)); }, []);
  const tell = (n: Note) => { setNote(n); if (n) scrollTo(0, 0); };

  useEffect(() => {
    if (!accountsOpen) return;
    let gone = false, stop = () => {};
    const q = new URLSearchParams(location.search), paid = q.has('paid');
    (async () => {
      try {
        const sb = await supabase();
        const { data: { subscription } } = sb.auth.onAuthStateChange((event) => { if (event === 'SIGNED_OUT') show(null); });
        stop = () => subscription.unsubscribe();
        let now = await loadAccount(); // also finishes a Google sign-in that has just returned here
        if (gone) return;
        if (q.has('error')) setNote({ text: 'Google sign-in was not completed. You can try again.', bad: true });
        if (location.search) history.replaceState(history.state, '', location.pathname);
        show(now);
        setLoading(false);
        if (!paid || !now) return;
        setNote({ text: 'Thank you. Your payment is being confirmed, which usually takes a few seconds.' });
        const before = JSON.stringify(now.projects);
        for (let i = 0; i < 8 && !gone; i++) {
          await new Promise((r) => setTimeout(r, 2000));
          now = await loadAccount().catch(() => null);
          if (!gone && now && JSON.stringify(now.projects) !== before) { show(now); setNote({ text: 'Payment received. Thank you.' }); return; }
        }
      } catch (e) {
        console.error(e);
        if (!gone) { setNote(LOAD_FAILED); setLoading(false); }
      }
    })();
    return () => { gone = true; stop(); };
  }, [show]);

  const run: Run = async (work) => {
    setBusy(true); setNote(null);
    try {
      const done = await work();
      show(await loadAccount());
      tell(done ? { text: done } : null);
      return true;
    } catch (e) {
      // Our own messages are Errors. Database errors are plain objects and are not shown to people.
      tell({ text: e instanceof Error ? e.message : 'That wasn’t saved. Check the details and try again.', bad: true });
      if (!(e instanceof Error)) console.error(e);
      return false;
    } finally { setBusy(false); }
  };
  const open = (action: 'pay' | 'portal', c?: Charge) => {
    if (sample) { tell({ text: 'This is a sample, so nothing was charged. In a real account this opens Stripe’s payment page.' }); return; }
    run(async () => { const { url } = await billing(action, c?.id); if (url) location.assign(url); });
  };
  const google = async () => {
    setBusy(true); setNote(null);
    try { await signIn(); } catch (e) { tell({ text: (e as Error).message, bad: true }); setBusy(false); }
  };
  const lookAround = (on: boolean) => { setSample(on); setNote(null); scrollTo(0, 0); };

  const payButton = (c: Charge) => {
    if (c.status === 'due') return <button type="button" className="btn a" disabled={busy} onClick={() => open('pay', c)}>{c.kind === 'monthly' ? 'Start hosting' : `Pay ${usd(c.amount_cents)}`}</button>;
    if (c.status === 'active') return <button type="button" className="btn b" disabled={busy} onClick={() => open('portal')}>Manage billing</button>;
    if (c.status === 'past_due') return <button type="button" className="btn a" disabled={busy} onClick={() => open('portal')}>Update card</button>;
    return null;
  };
  const message = note && <p className={note.bad ? 'msg bad' : 'msg'} role={note.bad ? 'alert' : 'status'}>{note.text}</p>;
  const leave = <button type="button" className="btn b" onClick={() => { setNote(null); signOut(); }}>Sign out</button>;

  let view;
  if (loading) view = <><h1 className="d d3">Your account</h1><p className="lead" role="status" style={{ marginTop: 20 }}>Loading…</p></>;
  else if (sample) view = (
    <>
      <div className="ah"><div><h1 className="d d3">Sample account</h1><p>Invented project and prices, to show what clients see.</p></div><button type="button" className="btn b" onClick={() => lookAround(false)}>Close sample</button></div>
      {message}
      {SAMPLE.map((p) => <ProjectPanel key={p.id} project={p} action={payButton} />)}
    </>
  );
  else if (!data) view = (
    <div className="ac0">
      <h1 className="d d2">Your project,<br />in one place.</h1>
      <p className="lead">Follow progress, pay for work and manage hosting. New here? Signing in with Google creates your account.</p>
      {message}
      {!accountsOpen && <p className="msg">Accounts aren’t open yet. You can look around a sample, or <Link className="lk" href="/contact/">send us your project</Link>.</p>}
      <div className="cta">
        {accountsOpen && <button type="button" className="btn a" disabled={busy} onClick={google}>Continue with Google</button>}
        <button type="button" className={accountsOpen ? 'btn b' : 'btn a'} onClick={() => lookAround(true)}>See a sample account</button>
      </div>
      <p className="m">By creating an account you agree to the <Link className="lk" href="/terms/">terms</Link> and <Link className="lk" href="/privacy/">privacy policy</Link>.</p>
    </div>
  );
  else if (data.me.is_admin) view = (
    <>
      <div className="ah"><div><h1 className="d d3">Studio</h1><p>{data.me.email}</p></div>{leave}</div>
      {message}
      <StudioView data={data} run={run} busy={busy} remove={(c) => run(async () => { await billing('remove', c.id); return 'Charge removed.'; })} />
    </>
  );
  else view = (
    <>
      <div className="ah"><div><h1 className="d d3">Hello{data.me.full_name ? `, ${data.me.full_name.split(' ')[0]}` : ''}</h1><p>{data.me.email}</p></div>{leave}</div>
      {message}
      {data.projects.map((p) => <ProjectPanel key={p.id} project={p} action={payButton} />)}
      {data.projects.length === 0 && <><p className="lead">Your account is ready. We’ll add your project here once we’ve agreed on the work.</p><p className="cta"><Link className="btn a" href="/contact/">Start a Project</Link></p></>}
    </>
  );

  return <section id="acctsec" data-pose={!loading && !sample && !data ? 'account' : 'off'}><div className="w">{view}</div></section>;
}
