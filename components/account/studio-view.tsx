import type { FormEvent } from 'react';
import { STAGES, addCharge, addProject, saveProject, toCents, usd, type AccountData, type Charge, type ClientProject, type Stage } from '@/lib/account';
import { ProjectPanel } from './project-panel';

/** Runs a change, reloads the account and shows the returned message. */
export type Run = (work: () => Promise<string | void>) => Promise<boolean>;

const read = (e: FormEvent<HTMLFormElement>) => Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;

export function StudioView({ data, run, busy, remove }: { data: AccountData; run: Run; busy: boolean; remove: (c: Charge) => void }) {
  const newProject = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const v = read(e), form = e.currentTarget;
    run(async () => { await addProject(v.client_id, v.name.trim()); return 'Project added.'; }).then((ok) => ok && form.reset());
  };
  const clients = data.people.filter((p) => data.projects.some((x) => x.client_id === p.id));

  return (
    <>
      <form className="fm" onSubmit={newProject} style={{ margin: '0 0 56px' }}>
        <div className="fd"><label htmlFor="new-client">Client</label><select id="new-client" name="client_id" required>{data.people.map((p) => <option key={p.id} value={p.id}>{p.full_name ? `${p.full_name} (${p.email})` : p.email}</option>)}</select></div>
        <div className="fd"><label htmlFor="new-name">New project</label><input id="new-name" name="name" required maxLength={120} placeholder="Project name" /></div>
        <button className="btn a" disabled={busy}>Add project</button>
      </form>
      {clients.length === 0 && <p className="lead">No projects yet. A client has to sign in once before you can add a project for them.</p>}
      {clients.map((p) => (
        <section key={p.id} style={{ padding: '24px 0 0' }}>
          <p className="h">{p.full_name || p.email}</p>
          {data.projects.filter((x) => x.client_id === p.id).map((x) => (
            <ProjectPanel key={x.id} project={x} action={(c) => c.status === 'due' && <button type="button" className="btn b" disabled={busy} onClick={() => remove(c)}>Remove</button>}>
              <ProjectForms project={x} run={run} busy={busy} />
            </ProjectPanel>
          ))}
        </section>
      ))}
    </>
  );
}

function ProjectForms({ project: p, run, busy }: { project: ClientProject; run: Run; busy: boolean }) {
  const charge = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const v = read(e), form = e.currentTarget, cents = toCents(v.amount), kind = v.kind as Charge['kind'];
    run(async () => {
      if (cents === null) throw new Error('Enter an amount from $1 to $100,000, such as 45 or 45.50.');
      await addCharge(p.id, v.label.trim(), kind, cents);
      return `Charge added: ${usd(cents)}${kind === 'monthly' ? ' a month' : ''}. The client will see it in their account.`;
    }).then((ok) => ok && form.reset());
  };
  const save = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const v = read(e), url = v.site_url.trim();
    run(async () => {
      if (url && !url.startsWith('https://')) throw new Error('The site address has to start with https://');
      await saveProject(p.id, v.stage as Stage, url || null);
      return 'Project saved.';
    });
  };
  return (
    <>
      <form className="fm" onSubmit={charge}>
        <div className="fd"><label htmlFor={`label-${p.id}`}>New charge</label><input id={`label-${p.id}`} name="label" required maxLength={120} placeholder="Hosting and updates" /></div>
        <div className="fd"><label htmlFor={`amount-${p.id}`}>Amount in USD</label><input id={`amount-${p.id}`} name="amount" required inputMode="decimal" placeholder="45" /></div>
        <div className="fd"><label htmlFor={`kind-${p.id}`}>Charged</label><select id={`kind-${p.id}`} name="kind"><option value="once">Once</option><option value="monthly">Every month</option></select></div>
        <button className="btn a" disabled={busy}>Add charge</button>
      </form>
      <form className="fm" onSubmit={save} noValidate>
        <div className="fd"><label htmlFor={`stage-${p.id}`}>Stage</label><select id={`stage-${p.id}`} name="stage" defaultValue={p.stage}>{STAGES.map((s) => <option key={s}>{s}</option>)}</select></div>
        <div className="fd"><label htmlFor={`url-${p.id}`}>Site address</label><input id={`url-${p.id}`} name="site_url" type="url" defaultValue={p.site_url ?? ''} placeholder="https://" /></div>
        <button className="btn b" disabled={busy}>Save</button>
      </form>
    </>
  );
}
