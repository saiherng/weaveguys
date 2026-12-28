import type { SupabaseClient } from '@supabase/supabase-js';
import { basePath, site } from './site';

export const STAGES = ['Planning', 'Design', 'Build', 'Review', 'Live'] as const;
export type Stage = (typeof STAGES)[number];
export type Charge = { id: string; label: string; kind: 'once' | 'monthly'; amount_cents: number; status: 'due' | 'paid' | 'active' | 'past_due' | 'canceled' | 'refunded' | 'removed'; paid_at?: string | null };
export type ClientProject = { id: string; client_id: string; name: string; stage: Stage; site_url: string | null; charges: Charge[] };
export type Profile = { id: string; email: string; full_name: string | null; is_admin: boolean };
export type AccountData = { me: Profile; people: Profile[]; projects: ClientProject[] };

/** Made-up account shown to anyone who wants to look around. */
export const SAMPLE: ClientProject[] = [{
  id: 'sample', client_id: 'sample', name: 'Sample bakery website', stage: 'Build', site_url: null,
  charges: [
    { id: 's1', label: 'Design and first build', kind: 'once', amount_cents: 180000, status: 'paid', paid_at: '2026-12-02T12:00:00' },
    { id: 's2', label: 'Final build payment', kind: 'once', amount_cents: 120000, status: 'due' },
    { id: 's3', label: 'Hosting and updates', kind: 'monthly', amount_cents: 4500, status: 'due' },
  ],
}];

let client: Promise<SupabaseClient> | null = null;
/** Loaded only when someone opens the account page. */
export const supabase = () => (client ??= import('@supabase/supabase-js').then(({ createClient }) => createClient(site.supabaseUrl!, site.supabaseKey!, { auth: { flowType: 'pkce' } })));

const accountUrl = () => `${location.origin}${basePath}/account/`;

async function get<T>(query: PromiseLike<{ data: unknown; error: unknown }>): Promise<T> {
  const { data, error } = await query;
  if (error) throw error;
  return data as T;
}

/** Null when nobody is signed in. The database decides which rows come back. */
export async function loadAccount(): Promise<AccountData | null> {
  const sb = await supabase();
  const { data: { session } } = await sb.auth.getSession();
  if (!session) return null;
  const people = await get<Profile[]>(sb.from('profiles').select('id,email,full_name,is_admin').order('email'));
  const me = people.find((p) => p.id === session.user.id);
  if (!me) throw new Error('This account has no profile.');
  const projects = await get<ClientProject[]>(sb.from('projects')
    .select('id,client_id,name,stage,site_url,charges(id,label,kind,amount_cents,status,paid_at,created_at)')
    .order('created_at', { ascending: false }).order('created_at', { referencedTable: 'charges' }));
  return { me, people, projects };
}

export async function signIn() {
  const { error } = await (await supabase()).auth.signInWithOAuth({ provider: 'google', options: { redirectTo: accountUrl() } });
  if (error) throw new Error('Google sign-in didn’t start. Try again.');
}
export const signOut = async () => { await (await supabase()).auth.signOut({ scope: 'local' }); };

/** Asks the server to open a Stripe page or remove an unpaid charge. Amounts are never sent from here. */
export async function billing(action: 'pay' | 'portal' | 'remove', charge_id?: string): Promise<{ url?: string }> {
  const { data, error } = await (await supabase()).functions.invoke('billing', { body: { action, charge_id } });
  if (!error) return data;
  const message = await (error.context as Response | undefined)?.json?.().then((b: { error?: string }) => b.error).catch(() => '');
  throw new Error(message || 'Billing is not responding. Nothing was charged. Try again in a minute.');
}

export const addProject = async (client_id: string, name: string) => get((await supabase()).from('projects').insert({ client_id, name }));
export const saveProject = async (id: string, stage: Stage, site_url: string | null) => get((await supabase()).from('projects').update({ stage, site_url }).eq('id', id));
export const addCharge = async (project_id: string, label: string, kind: Charge['kind'], amount_cents: number) => get((await supabase()).from('charges').insert({ project_id, label, kind, amount_cents }));

export const usd = (cents: number) => (cents / 100).toLocaleString('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: cents % 100 ? 2 : 0 });
/** '45.50' or '$1,200' to cents. Null if it is not an amount from $1 to $100,000. */
export function toCents(input: string): number | null {
  const t = input.replace(/[$,\s]/g, ''), cents = Math.round(Number(t) * 100);
  return /^\d+(\.\d{1,2})?$/.test(t) && cents >= 100 && cents <= 10_000_000 ? cents : null;
}
