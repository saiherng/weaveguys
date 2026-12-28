import { createClient } from 'npm:@supabase/supabase-js@2.120.0';
import Stripe from 'npm:stripe@23.4.0';

export const need = (name: string) => {
  const v = Deno.env.get(name);
  if (!v) throw new Error(`Missing secret: ${name}`);
  return v;
};

const keys = JSON.parse(Deno.env.get('SUPABASE_SECRET_KEYS') || '{}');
// Bypasses row level security. Server only.
export const db = createClient(need('SUPABASE_URL'), keys.default ?? need('SUPABASE_SERVICE_ROLE_KEY'), {
  auth: { persistSession: false, autoRefreshToken: false },
});
export const stripe = new Stripe(need('STRIPE_SECRET_KEY'), { httpClient: Stripe.createFetchHttpClient() });
