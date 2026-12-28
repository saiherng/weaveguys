'use client';

import { useEffect, useRef, useState, type FocusEvent, type FormEvent, type ReactNode } from 'react';
import Link from 'next/link';
import { prefersCalm } from '@/lib/events';
import { site } from '@/lib/site';

const SERVICES = ['Website Design', 'Website Development', 'E-commerce', 'Web Applications', 'Website Redesign', 'Maintenance', 'Other'];
const BUDGETS = ['Under $2,500', '$2,500–$5,000', '$5,000–$10,000', '$10,000–$25,000', '$25,000+', 'Not sure yet'];

type Values = { fullname: string; email: string; service: string[]; budget: string; description: string; consent: boolean };
type Field = keyof Values;
const EMPTY: Values = { fullname: '', email: '', service: [], budget: '', description: '', consent: false };

const rules: Record<Field, (v: Values) => string> = {
  fullname: (v) => (v.fullname.trim() ? '' : 'Enter your name.'),
  email: (v) => (!v.email.trim() ? 'Enter your email address.' : /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim()) ? '' : 'Check the email address. It should look like name@example.com.'),
  service: (v) => (v.service.length ? '' : 'Choose at least one.'),
  budget: (v) => (v.budget ? '' : 'Choose a range, or “Not sure yet”.'),
  description: (v) => (v.description.trim().length >= 20 ? '' : 'Add a sentence or two about the project.'),
  consent: (v) => (v.consent ? '' : 'Tick this box so we can reply to you.'),
};
const FIELDS = Object.keys(rules) as Field[];

export function InquiryForm() {
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [problem, setProblem] = useState('');
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<{ text: string; sent: boolean } | null>(null);
  const [copy, setCopy] = useState('Copy inquiry');
  const form = useRef<HTMLFormElement>(null), done = useRef<HTMLDivElement>(null), text = useRef<HTMLPreElement>(null);
  const opened = useRef(0);

  // Service pages link here with ?service=… so that choice is already made.
  useEffect(() => {
    opened.current = Date.now();
    const wanted = new URLSearchParams(location.search).get('service');
    if (wanted && SERVICES.includes(wanted)) setValues((v) => ({ ...v, service: [wanted] }));
  }, []);
  useEffect(() => {
    if (!result) return;
    done.current?.focus({ preventScroll: true });
    done.current?.scrollIntoView({ block: 'center' });
  }, [result]);

  const set = <K extends Field>(name: K, value: Values[K]) => {
    const next = { ...values, [name]: value };
    setValues(next);
    if (errors[name]) setErrors({ ...errors, [name]: rules[name](next) });
  };
  const leave = (e: FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const name = e.target.name as Field;
    if (e.target.value) setErrors((old) => ({ ...old, [name]: rules[name](values) }));
  };

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trap = new FormData(e.currentTarget).get('companyfax');
    const found = Object.fromEntries(FIELDS.map((f) => [f, rules[f](values)])) as Record<Field, string>;
    setErrors(found);
    const bad = FIELDS.filter((f) => found[f]);
    if (bad.length) {
      setProblem(bad.length === 1 ? 'One answer needs attention.' : `${bad.length} answers need attention.`);
      const input = form.current!.querySelector<HTMLElement>(`[name=${bad[0]}]`)!;
      input.focus({ preventScroll: true });
      input.closest('.fd, fieldset')!.scrollIntoView({ block: 'center', behavior: prefersCalm() ? 'instant' : 'smooth' });
      return;
    }
    if (trap || Date.now() - opened.current < 3000) { setProblem('That was very quick. Wait a moment, then send again.'); return; }
    setProblem('');
    const data = { 'Full name': values.fullname.trim(), Email: values.email.trim(), Services: values.service.join(', '), Budget: values.budget, Project: values.description.trim() };
    if (site.formEndpoint) {
      setBusy(true);
      try {
        const r = await fetch(site.formEndpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(data) });
        if (!r.ok) throw new Error(String(r.status));
      } catch {
        setProblem('The inquiry didn’t send. Check your connection and try again. Your answers are still here.');
        return;
      } finally { setBusy(false); }
    }
    setCopy('Copy inquiry');
    setResult({ text: Object.entries(data).map(([k, v]) => `${k}: ${v}`).join('\n'), sent: Boolean(site.formEndpoint) });
  };

  const copyText = async () => {
    try { await navigator.clipboard.writeText(result!.text); setCopy('Copied'); }
    catch { getSelection()?.selectAllChildren(text.current!); setCopy('Selected. Press copy'); }
  };
  const again = () => {
    if (result?.sent) setValues(EMPTY);
    setResult(null);
    requestAnimationFrame(() => form.current?.querySelector<HTMLElement>('#fullname')?.focus());
  };

  const error = (name: Field) => <p className="er" id={`${name}-e`} role="alert">{errors[name]}</p>;
  const state = (name: Field) => ({ 'aria-describedby': `${name}-e`, 'aria-invalid': errors[name] ? true : undefined });
  const wrap = (name: Field, className: string, children: ReactNode) => <div className={`fd ${className} ${errors[name] ? 'bad' : ''}`}>{children}{error(name)}</div>;

  if (result) return (
    <div className="done" ref={done} tabIndex={-1}>
      <h2 className="d d3">{result.sent ? 'Inquiry sent.' : 'Inquiry ready.'}</h2>
      <p className="lead" style={{ marginTop: 16 }}>{result.sent ? 'Thank you. We’ll read it and reply by email.' : 'Every answer checks out, but this form isn’t connected to an inbox yet, so nothing has been sent. You can copy the inquiry below.'}</p>
      <pre ref={text}>{result.text}</pre>
      <div className="cta">
        <button type="button" className="btn a" onClick={copyText}>{copy}</button>
        <button type="button" className="btn b" onClick={again}>{result.sent ? 'Send another' : 'Edit answers'}</button>
      </div>
    </div>
  );

  return (
    <form className="inquiry" ref={form} onSubmit={submit} noValidate>
      {wrap('fullname', '', <><label htmlFor="fullname">Full name</label><input id="fullname" name="fullname" required autoComplete="name" value={values.fullname} onChange={(e) => set('fullname', e.target.value)} onBlur={leave} {...state('fullname')} /></>)}
      {wrap('email', '', <><label htmlFor="email">Email address</label><input id="email" name="email" type="email" required autoComplete="email" value={values.email} onChange={(e) => set('email', e.target.value)} onBlur={leave} {...state('email')} /></>)}
      <fieldset className="f">
        <legend>What do you need? <small>Choose any that apply</small></legend>
        <div className="pl">{SERVICES.map((s) => (
          <label key={s}><input type="checkbox" name="service" value={s} checked={values.service.includes(s)} onChange={(e) => set('service', SERVICES.filter((x) => (x === s ? e.target.checked : values.service.includes(x))))} {...state('service')} /><span>{s}</span></label>
        ))}</div>
        {error('service')}
      </fieldset>
      <fieldset className="f">
        <legend>Project budget</legend>
        <div className="pl">{BUDGETS.map((b) => (
          <label key={b}><input type="radio" name="budget" value={b} checked={values.budget === b} onChange={() => set('budget', b)} {...state('budget')} /><span>{b}</span></label>
        ))}</div>
        {error('budget')}
      </fieldset>
      {wrap('description', 'f', <><label htmlFor="description">What are you trying to do?</label><textarea id="description" name="description" required value={values.description} onChange={(e) => set('description', e.target.value)} onBlur={leave} {...state('description')} /></>)}
      <div className="hp" aria-hidden="true"><label htmlFor="companyfax">Leave this empty</label><input id="companyfax" name="companyfax" tabIndex={-1} autoComplete="off" /></div>
      {wrap('consent', 'f', <label className="ck"><input type="checkbox" name="consent" checked={values.consent} onChange={(e) => set('consent', e.target.checked)} {...state('consent')} /><span>Weaveguys may use these details to reply to my inquiry, as described in the <Link className="lk" href="/privacy/">privacy policy</Link>.</span></label>)}
      <div className="f"><button className="btn a" type="submit" disabled={busy}>{busy ? 'Sending…' : 'Send project inquiry'}</button><p className="er" role="alert">{problem}</p></div>
    </form>
  );
}
