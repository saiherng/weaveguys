-- Accounts, projects and charges.
-- Clients can only read their own rows. The studio (is_admin) can read everything, add projects
-- and add charges. Payment status is only ever written by the server, after Stripe confirms it.

create schema if not exists private;

create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  email text not null,
  full_name text,
  is_admin boolean not null default false,
  stripe_customer_id text unique,
  created_at timestamptz not null default now()
);

create table public.projects (
  id uuid primary key default gen_random_uuid(),
  client_id uuid not null references public.profiles (id) on delete restrict,
  name text not null check (char_length(name) between 1 and 120),
  stage text not null default 'Planning' check (stage in ('Planning', 'Design', 'Build', 'Review', 'Live')),
  site_url text check (site_url ~ '^https://' and char_length(site_url) <= 300),
  created_at timestamptz not null default now()
);
create index on public.projects (client_id);

create table public.charges (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.projects (id) on delete restrict,
  label text not null check (char_length(label) between 1 and 120),
  kind text not null check (kind in ('once', 'monthly')),
  amount_cents integer not null check (amount_cents between 100 and 10000000),
  status text not null default 'due' check (status in ('due', 'paid', 'active', 'past_due', 'canceled', 'refunded', 'removed')),
  stripe_session_id text,
  stripe_payment_intent_id text,
  stripe_subscription_id text,
  paid_at timestamptz,
  created_at timestamptz not null default now()
);
create index on public.charges (project_id);
create index on public.charges (stripe_payment_intent_id);

-- Every new sign-in gets a profile.
create function private.new_user() returns trigger language plpgsql security definer set search_path = '' as $$
begin
  insert into public.profiles (id, email, full_name)
  values (new.id, coalesce(new.email, ''), left(coalesce(new.raw_user_meta_data ->> 'full_name', new.raw_user_meta_data ->> 'name'), 120))
  on conflict (id) do nothing;
  return new;
end $$;
create trigger on_auth_user_created after insert on auth.users for each row execute function private.new_user();

create function private.is_admin() returns boolean language sql stable security definer set search_path = '' as $$
  select coalesce((select is_admin from public.profiles where id = auth.uid()), false)
$$;
revoke all on function private.new_user() from public;
revoke all on function private.is_admin() from public;
grant usage on schema private to authenticated;
grant execute on function private.is_admin() to authenticated;

alter table public.profiles enable row level security;
alter table public.projects enable row level security;
alter table public.charges enable row level security;

create policy "own profile or studio" on public.profiles for select to authenticated using (id = (select auth.uid()) or (select private.is_admin()));
create policy "own projects or studio" on public.projects for select to authenticated using (client_id = (select auth.uid()) or (select private.is_admin()));
create policy "studio adds projects" on public.projects for insert to authenticated with check ((select private.is_admin()));
create policy "studio edits projects" on public.projects for update to authenticated using ((select private.is_admin())) with check ((select private.is_admin()));
create policy "own charges or studio" on public.charges for select to authenticated using (
  (select private.is_admin()) or exists (select 1 from public.projects p where p.id = project_id and p.client_id = (select auth.uid())));
create policy "studio adds charges" on public.charges for insert to authenticated with check ((select private.is_admin()) and status = 'due');

-- Column-level grants, so no one can set is_admin, a payment status or a Stripe id from the browser.
revoke all on public.profiles, public.projects, public.charges from anon, authenticated;
grant select on public.profiles, public.projects, public.charges to authenticated;
grant insert (client_id, name) on public.projects to authenticated;
grant update (name, stage, site_url) on public.projects to authenticated;
grant insert (project_id, label, kind, amount_cents) on public.charges to authenticated;
grant all on public.profiles, public.projects, public.charges to service_role;
