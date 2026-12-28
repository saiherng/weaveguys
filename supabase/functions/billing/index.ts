// Called by a signed-in browser. Actions: pay, portal, remove.
// Amounts always come from the database, never from the request.
import { db, need, stripe } from '../_shared/clients.ts';

const SITE = need('SITE_URL').replace(/#.*$/, '').replace(/\/?$/, '/'); // e.g. https://example.com/weaveguys/
const cors = {
  'Access-Control-Allow-Origin': new URL(SITE).origin,
  'Access-Control-Allow-Headers': 'authorization, apikey, content-type, x-client-info',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  Vary: 'Origin',
};
const reply = (body: unknown, status = 200) => Response.json(body, { status, headers: cors });
class Stop extends Error { constructor(public status: number, message: string) { super(message); } }
const ok = <T>(r: { data: T; error: { message: string } | null }) => { if (r.error) throw new Error(r.error.message); return r.data; };

type Profile = { id: string; email: string; full_name: string | null; is_admin: boolean; stripe_customer_id: string | null };

async function caller(req: Request): Promise<Profile> {
  const token = req.headers.get('Authorization')?.replace(/^Bearer /i, '');
  if (!token) throw new Stop(401, 'Sign in first.');
  const { data, error } = await db.auth.getUser(token);
  if (error || !data.user) throw new Stop(401, 'Your session has ended. Sign in again.');
  return ok(await db.from('profiles').select('*').eq('id', data.user.id).single()) as Profile;
}

async function charge(id: unknown) {
  if (typeof id !== 'string' || !/^[0-9a-f-]{36}$/i.test(id)) throw new Stop(400, 'That charge was not found.');
  const c = ok(await db.from('charges').select('*, projects(name, client_id)').eq('id', id).maybeSingle());
  if (!c) throw new Stop(404, 'That charge was not found.');
  return c;
}

async function pay(me: Profile, id: unknown) {
  const c = await charge(id);
  if (c.projects.client_id !== me.id) throw new Stop(404, 'That charge was not found.');
  if (c.status !== 'due') throw new Stop(409, 'This charge is no longer waiting for payment.');

  // Reuse an open checkout, so one charge cannot be paid twice from two tabs.
  if (c.stripe_session_id) {
    const s = await stripe.checkout.sessions.retrieve(c.stripe_session_id);
    if (s.status === 'open' && s.url) return { url: s.url };
    if (s.status === 'complete') throw new Stop(409, 'This payment is already being processed.');
  }

  let customer = me.stripe_customer_id;
  if (!customer) {
    customer = (await stripe.customers.create({ email: me.email, name: me.full_name ?? undefined, metadata: { user_id: me.id } }, { idempotencyKey: `customer-${me.id}` })).id;
    ok(await db.from('profiles').update({ stripe_customer_id: customer }).eq('id', me.id));
  }

  const monthly = c.kind === 'monthly', metadata = { charge_id: c.id };
  const s = await stripe.checkout.sessions.create({
    mode: monthly ? 'subscription' : 'payment',
    customer,
    line_items: [{ quantity: 1, price_data: { currency: 'usd', unit_amount: c.amount_cents, product_data: { name: `${c.projects.name}: ${c.label}` }, ...(monthly ? { recurring: { interval: 'month' as const } } : {}) } }],
    metadata,
    ...(monthly ? { subscription_data: { metadata } } : { payment_intent_data: { metadata } }),
    success_url: `${SITE}account/?paid=1`,
    cancel_url: `${SITE}account/`,
  }, { idempotencyKey: `pay-${c.id}-${c.stripe_session_id ?? 'first'}` });

  const saved = ok(await db.from('charges').update({ stripe_session_id: s.id }).eq('id', c.id).eq('status', 'due').select('id'));
  if (!saved?.length) { await stripe.checkout.sessions.expire(s.id); throw new Stop(409, 'This charge is no longer waiting for payment.'); }
  return { url: s.url };
}

async function portal(me: Profile) {
  if (!me.stripe_customer_id) throw new Stop(409, 'There is no billing to manage yet.');
  return { url: (await stripe.billingPortal.sessions.create({ customer: me.stripe_customer_id, return_url: `${SITE}account/` })).url };
}

// Studio only: withdraw a charge that has not been paid, closing any open checkout first.
async function remove(me: Profile, id: unknown) {
  if (!me.is_admin) throw new Stop(403, 'Only the studio can do that.');
  const c = await charge(id);
  if (c.status !== 'due') throw new Stop(409, 'Only unpaid charges can be removed.');
  if (c.stripe_session_id) {
    const s = await stripe.checkout.sessions.retrieve(c.stripe_session_id);
    if (s.status === 'complete') throw new Stop(409, 'The client has just paid this. Refresh to see it.');
    if (s.status === 'open') await stripe.checkout.sessions.expire(s.id);
  }
  ok(await db.from('charges').update({ status: 'removed' }).eq('id', c.id).eq('status', 'due'));
  return { ok: true };
}

export const handler = async (req: Request) => {
  if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: cors });
  if (req.method !== 'POST') return reply({ error: 'Use POST.' }, 405);
  try {
    const me = await caller(req), { action, charge_id } = await req.json().catch(() => ({}));
    if (action === 'pay') return reply(await pay(me, charge_id));
    if (action === 'portal') return reply(await portal(me));
    if (action === 'remove') return reply(await remove(me, charge_id));
    return reply({ error: 'Unknown action.' }, 400);
  } catch (e) {
    if (e instanceof Stop) return reply({ error: e.message }, e.status);
    console.error(e);
    return reply({ error: 'Billing is not responding. Nothing was charged. Try again in a minute.' }, 500);
  }
};
Deno.serve(handler);
