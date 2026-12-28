// Called by Stripe. The only place a charge becomes paid or active.
import type Stripe from 'npm:stripe@23.4.0';
import { db, need, stripe } from '../_shared/clients.ts';

const secret = need('STRIPE_WEBHOOK_SECRET');
const idOf = (x: string | { id: string } | null | undefined) => typeof x === 'string' ? x : x?.id ?? null;

async function update(id: string, values: Record<string, unknown>) {
  const { error } = await db.from('charges').update(values).eq('id', id);
  if (error) throw new Error(error.message); // Stripe will retry
}

// Events can arrive late or out of order, so read the subscription's present state from Stripe.
async function syncSubscription(id: string) {
  const s = await stripe.subscriptions.retrieve(id), charge = s.metadata.charge_id;
  if (!charge) return;
  const status = ({ active: 'active', trialing: 'active', past_due: 'past_due', unpaid: 'past_due', paused: 'past_due', canceled: 'canceled', incomplete_expired: 'canceled' } as Record<string, string>)[s.status];
  if (status) await update(charge, { status, stripe_subscription_id: s.id, ...(status === 'active' ? { paid_at: new Date().toISOString() } : {}) });
}

export const handler = async (req: Request) => {
  let event: Stripe.Event;
  try {
    event = await stripe.webhooks.constructEventAsync(await req.text(), req.headers.get('stripe-signature') ?? '', secret);
  } catch {
    return new Response('Bad signature', { status: 400 });
  }
  try {
    switch (event.type) {
      case 'checkout.session.completed':
      case 'checkout.session.async_payment_succeeded': {
        const s = event.data.object, charge = s.metadata?.charge_id;
        if (!charge) break;
        if (s.mode === 'subscription') await syncSubscription(idOf(s.subscription)!);
        else if (s.payment_status === 'paid') {
          const { error } = await db.from('charges').update({ status: 'paid', paid_at: new Date().toISOString(), stripe_payment_intent_id: idOf(s.payment_intent) }).eq('id', charge).neq('status', 'refunded');
          if (error) throw new Error(error.message);
        }
        break;
      }
      case 'checkout.session.async_payment_failed': {
        const s = event.data.object;
        const { error } = await db.from('charges').update({ stripe_session_id: null }).eq('stripe_session_id', s.id).eq('status', 'due');
        if (error) throw new Error(error.message);
        break;
      }
      case 'customer.subscription.created':
      case 'customer.subscription.updated':
      case 'customer.subscription.deleted':
        await syncSubscription(event.data.object.id);
        break;
      case 'charge.refunded': {
        const c = event.data.object, pi = idOf(c.payment_intent);
        if (c.refunded && pi) {
          const { error } = await db.from('charges').update({ status: 'refunded' }).eq('stripe_payment_intent_id', pi);
          if (error) throw new Error(error.message);
        }
      }
    }
    return Response.json({ received: true });
  } catch (e) {
    console.error(event.type, event.id, e);
    return new Response('Try again', { status: 500 });
  }
};
Deno.serve(handler);
