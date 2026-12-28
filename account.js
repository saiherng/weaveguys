/* Client accounts: Google sign-in and records through Supabase, payments through Stripe.
   Nothing here decides who may see or pay what. The database rules and server functions do. */
window.Account = (() => {
  const LIB = ['https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.120.0/dist/umd/supabase.js', 'sha384-52qrr4g2otI6DO3GY9aVkrMvpcIQmZsUFXzMF3SqV/x7cWDxfdXmNBaNj1lio1MV'];
  const STAGES = ['Planning', 'Design', 'Build', 'Review', 'Live'];
  const cfg = SITE.account || {}, ready = !!(cfg.supabaseUrl && cfg.supabaseKey);
  const box = document.getElementById('acct'), sec = document.getElementById('acctsec');
  const h = v => String(v ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
  const usd = c => (c / 100).toLocaleString('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: c % 100 ? 2 : 0 });
  const day = d => new Date(d).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  const home = () => location.origin + location.pathname;
  let sb = null, me = null, rows = [], people = [], sample = false, note = '', bad = false, paid = false;

  const SAMPLE = [{ id: 's', name: 'Sample bakery website', stage: 'Build', site_url: null, charges: [
    { id: 's1', label: 'Design and first build', kind: 'once', amount_cents: 180000, status: 'paid', paid_at: '2026-12-02T12:00:00' },
    { id: 's2', label: 'Final build payment', kind: 'once', amount_cents: 120000, status: 'due' },
    { id: 's3', label: 'Hosting and updates', kind: 'monthly', amount_cents: 4500, status: 'due' }] }];

  const say = (t, b = false) => { note = t; bad = b; };
  const msg = () => note ? `<p class="msg${bad ? ' bad' : ''}" role="${bad ? 'alert' : 'status'}">${h(note)}</p>` : '';
  const nav = () => document.querySelectorAll('[data-acct]').forEach(a => a.textContent = me ? 'Account' : 'Sign in');

  const chargeRow = (c, admin) => {
    const m = c.kind === 'monthly', st = { due: m ? 'Not started' : 'Waiting for payment', paid: 'Paid' + (c.paid_at ? ' ' + day(c.paid_at) : ''), active: 'Active, renews monthly', past_due: 'Last payment failed', canceled: 'Canceled', refunded: 'Refunded' }[c.status];
    let b = '';
    if (admin) b = c.status === 'due' ? `<button class="btn b" data-do="remove" data-id="${h(c.id)}">Remove</button>` : '';
    else if (c.status === 'due') b = `<button class="btn a" data-do="pay" data-id="${h(c.id)}">${m ? 'Start hosting' : 'Pay ' + usd(c.amount_cents)}</button>`;
    else if (c.status === 'active') b = '<button class="btn b" data-do="portal">Manage billing</button>';
    else if (c.status === 'past_due') b = '<button class="btn a" data-do="portal">Update card</button>';
    return `<li><div><b>${h(c.label)}</b><span>${st}</span></div><div class="am">${usd(c.amount_cents)}${m ? '<span>a month</span>' : ''}</div><div class="ac">${b}</div></li>`;
  };
  const project = (p, admin) => {
    const n = STAGES.indexOf(p.stage), url = /^https:\/\//.test(p.site_url || '') ? p.site_url : '', cs = p.charges.filter(c => c.status !== 'removed'), id = h(p.id);
    return `<article class="pr"><header><h2>${h(p.name)}</h2>${url ? `<a class="lk" href="${h(url)}" rel="noopener">Visit site</a>` : ''}</header>
      <ol class="sg" aria-label="Project stage">${STAGES.map((s, i) => `<li class="${i <= n ? 'y' : ''}"${i === n ? ' aria-current="step"' : ''}>${s}</li>`).join('')}</ol>
      ${cs.length ? `<ul class="ch">${cs.map(c => chargeRow(c, admin)).join('')}</ul>` : '<p class="mut">No charges yet.</p>'}
      ${admin ? `<form class="fm" data-form="charge" data-id="${id}"><div class="fd"><label for="l-${id}">New charge</label><input id="l-${id}" name="label" required maxlength="120" placeholder="Hosting and updates"></div><div class="fd"><label for="a-${id}">Amount in USD</label><input id="a-${id}" name="amount" required inputmode="decimal" placeholder="45"></div><div class="fd"><label for="k-${id}">Charged</label><select id="k-${id}" name="kind"><option value="once">Once</option><option value="monthly">Every month</option></select></div><button class="btn a">Add charge</button></form>
      <form class="fm" data-form="project" data-id="${id}"><div class="fd"><label for="s-${id}">Stage</label><select id="s-${id}" name="stage">${STAGES.map(s => `<option${s === p.stage ? ' selected' : ''}>${s}</option>`).join('')}</select></div><div class="fd"><label for="u-${id}">Site address</label><input id="u-${id}" name="site_url" type="url" value="${h(p.site_url)}" placeholder="https://"></div><button class="btn b">Save</button></form>` : ''}</article>`;
  };

  const draw = () => {
    nav(); const out = !me && !sample; sec.dataset.pose = out ? 'acct' : 'off'; dispatchEvent(new Event('scroll'));
    if (out) box.innerHTML = `<div class="ac0"><h1 class="d d2">Your project,<br>in one place.</h1><p class="lead">Follow progress, pay for work and manage hosting. New here? Signing in with Google creates your account.</p>${msg()}
      ${ready ? '' : '<p class="msg">Accounts aren’t open yet. You can look around a sample, or <a class="lk" href="#contact">send us your project</a>.</p>'}
      <div class="cta"><button class="btn a" data-do="google"${ready ? '' : ' hidden'}>Continue with Google</button><button class="btn ${ready ? 'b' : 'a'}" data-do="sample">See a sample account</button></div>
      <p class="m">By creating an account you agree to the <a class="lk" href="#terms">terms</a> and <a class="lk" href="#privacy">privacy policy</a>.</p></div>`;
    else if (sample) box.innerHTML = `<div class="ah"><div><h1 class="d d3">Sample account</h1><p>Invented project and prices, to show what clients see.</p></div><button class="btn b" data-do="leave">Close sample</button></div>${msg()}${SAMPLE.map(p => project(p)).join('')}`;
    else if (me.is_admin) box.innerHTML = `<div class="ah"><div><h1 class="d d3">Studio</h1><p>${h(me.email)}</p></div><button class="btn b" data-do="out">Sign out</button></div>${msg()}
      <form class="fm" data-form="new" style="margin:0 0 56px"><div class="fd"><label for="n-c">Client</label><select id="n-c" name="client_id" required>${people.map(p => `<option value="${h(p.id)}">${h(p.full_name ? `${p.full_name} (${p.email})` : p.email)}</option>`).join('')}</select></div><div class="fd"><label for="n-n">New project</label><input id="n-n" name="name" required maxlength="120" placeholder="Project name"></div><button class="btn a">Add project</button></form>
      ${people.filter(p => rows.some(r => r.client_id === p.id)).map(p => `<p class="h" style="margin-top:24px">${h(p.full_name || p.email)}</p>${rows.filter(r => r.client_id === p.id).map(r => project(r, true)).join('')}`).join('') || '<p class="lead">No projects yet. A client has to sign in once before you can add a project for them.</p>'}`;
    else box.innerHTML = `<div class="ah"><div><h1 class="d d3">Hello${me.full_name ? ', ' + h(me.full_name.split(' ')[0]) : ''}</h1><p>${h(me.email)}</p></div><button class="btn b" data-do="out">Sign out</button></div>${msg()}
      ${rows.map(p => project(p)).join('') || '<p class="lead">Your account is ready. We’ll add your project here once we’ve agreed on the work.</p><p class="cta"><a class="btn a" href="#contact">Start a Project</a></p>'}`;
  };

  const get = async q => { const { data, error } = await q; if (error) throw error; return data; };
  const load = async () => {
    const { data: { session } } = await sb.auth.getSession(); if (!session) { me = null; rows = []; return; }
    const all = await get(sb.from('profiles').select('id,email,full_name,is_admin').order('email'));
    me = all.find(p => p.id === session.user.id) || null; people = all;
    if (!me) throw new Error('no profile');
    rows = await get(sb.from('projects').select('id,client_id,name,stage,site_url,charges(id,label,kind,amount_cents,status,paid_at,created_at)').order('created_at', { ascending: false }).order('created_at', { referencedTable: 'charges' }));
  };
  const refresh = async () => { try { await load(); } catch (e) { console.error(e); say('Your account didn’t load. Check your connection and refresh the page.', true); } draw(); };
  const bill = async (action, charge_id) => {
    const { data, error } = await sb.functions.invoke('billing', { body: { action, charge_id } });
    if (!error) return data; let t = ''; try { t = (await error.context.json()).error; } catch (e) {}
    throw new Error(t || 'Billing is not responding. Nothing was charged. Try again in a minute.');
  };

  let starting = null;
  const start = () => starting ||= new Promise((res, rej) => { const s = document.createElement('script'); [s.src, s.integrity] = LIB; s.crossOrigin = 'anonymous'; s.onload = res; s.onerror = rej; document.head.append(s); })
    .then(async () => { sb = supabase.createClient(cfg.supabaseUrl, cfg.supabaseKey, { auth: { flowType: 'pkce' } }); sb.auth.onAuthStateChange(e => { if (e === 'SIGNED_OUT') { me = null; rows = []; people = []; draw(); } }); await refresh(); })
    .catch(e => { console.error(e); starting = null; say('Sign-in didn’t load. Check your connection and try again.', true); draw(); });

  // Back from Google (?code) or Stripe (?paid)
  const arrive = () => {
    const q = new URLSearchParams(location.search); if (!ready || !['code', 'error', 'paid'].some(k => q.has(k))) return;
    if (q.has('error')) say('Google sign-in was not completed. You can try again.', true);
    paid = q.has('paid'); const clean = () => history.replaceState(null, '', location.pathname + '#account');
    if (!location.hash.startsWith('#account')) history.replaceState(null, '', location.pathname + location.search + '#account');
    q.has('code') ? start().then(clean) : clean();
  };
  const open = async () => {
    if (ready && !sb) { box.innerHTML = '<p class="lead" role="status">Loading your account…</p>'; await start(); } else draw();
    if (paid && me) { paid = false; say('Thank you. Your payment is being confirmed, which usually takes a few seconds.'); draw();
      const was = JSON.stringify(rows); for (let i = 0; i < 8; i++) { await new Promise(r => setTimeout(r, 2000)); try { await load(); } catch (e) { continue; } if (JSON.stringify(rows) !== was) { say('Payment received. Thank you.'); break; } } draw(); }
  };

  box.addEventListener('click', async e => {
    const b = e.target.closest('[data-do]'); if (!b) return; const a = b.dataset.do; say('');
    if (a === 'sample' || a === 'leave') { sample = a === 'sample'; draw(); scrollTo(0, 0); return; }
    if (sample) { say('This is a sample, so nothing was charged. In a real account this opens Stripe’s payment page.'); draw(); scrollTo(0, 0); return; }
    b.disabled = true;
    try {
      if (a === 'google') { const { error } = await sb.auth.signInWithOAuth({ provider: 'google', options: { redirectTo: home() } }); if (error) throw new Error('Google sign-in didn’t start. Try again.'); return; }
      if (a === 'out') { await sb.auth.signOut({ scope: 'local' }); return; }
      const r = await bill(a, b.dataset.id); if (r.url) { location.assign(r.url); return; }
      await refresh();
    } catch (x) { say(x.message, true); draw(); scrollTo(0, 0); }
  });
  box.addEventListener('submit', async e => {
    e.preventDefault(); const f = e.target, v = Object.fromEntries(new FormData(f)), id = f.dataset.id, b = f.querySelector('button'); say(''); b.disabled = true;
    try {
      if (f.dataset.form === 'new') { await get(sb.from('projects').insert({ client_id: v.client_id, name: v.name.trim() })); say('Project added.'); }
      if (f.dataset.form === 'project') { const u = v.site_url.trim(); if (u && !u.startsWith('https://')) throw { mine: 'The site address has to start with https://' }; await get(sb.from('projects').update({ stage: v.stage, site_url: u || null }).eq('id', id)); say('Project saved.'); }
      if (f.dataset.form === 'charge') {
        const t = v.amount.replace(/[$,\s]/g, ''), cents = Math.round(+t * 100); if (!/^\d+(\.\d{1,2})?$/.test(t) || cents < 100 || cents > 1e7) throw { mine: 'Enter an amount from $1 to $100,000, such as 45 or 45.50.' };
        await get(sb.from('charges').insert({ project_id: id, label: v.label.trim(), kind: v.kind, amount_cents: cents })); say(`Charge added: ${usd(cents)}${v.kind === 'monthly' ? ' a month' : ''}. The client will see it in their account.`);
      }
      await refresh();
    } catch (x) { console.error(x); say(x.mine || 'That wasn’t saved. Check the details and try again.', true); draw(); }
    scrollTo(0, 0);
  });
  return { open, arrive };
})();
