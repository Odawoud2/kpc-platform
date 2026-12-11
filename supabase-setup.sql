-- KPC platform: shared database setup for Supabase
-- Paste this whole script into Supabase > SQL Editor > New query, then press Run.
-- Before running, replace ADMIN_EMAIL_HERE (two places, at the end) with the email address
-- of the first ICESCO administrator.

create extension if not exists pgcrypto;

-- ---------- tables ----------
create table if not exists public.countries (
  id uuid primary key default gen_random_uuid(),
  name text not null unique,
  created_at timestamptz not null default now()
);

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null,
  full_name text,
  role text not null default 'viewer' check (role in ('admin','reviewer','focal','provider','viewer')),
  country_id uuid references public.countries(id) on delete set null,
  created_at timestamptz not null default now()
);

create table if not exists public.workspaces (
  id uuid primary key default gen_random_uuid(),
  country_id uuid not null references public.countries(id) on delete restrict,
  year text not null,
  scope text not null default 'national',
  status text not null default 'draft' check (status in ('draft','submitted','in_review','reviewed')),
  share_consent boolean not null default false,
  data jsonb not null default '{}'::jsonb,
  total int, level text, dims int[], c22 int, c61 int, nd int, o3 numeric,
  created_by uuid default auth.uid() references auth.users(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists workspaces_country_idx on public.workspaces(country_id);

create table if not exists public.review_comments (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references public.workspaces(id) on delete cascade,
  body text not null check (length(body) between 1 and 5000),
  author uuid not null default auth.uid() references auth.users(id) on delete cascade,
  author_email text,
  created_at timestamptz not null default now()
);

create table if not exists public.kpc_settings (
  key text primary key,
  value text not null
);
alter table public.kpc_settings enable row level security; -- no policies: readable only by the database itself

-- ---------- helpers ----------
create or replace function public.my_role() returns text
language sql stable security definer set search_path = public as $$
  select coalesce((select role from public.profiles where id = auth.uid()), 'none')
$$;

create or replace function public.my_country() returns uuid
language sql stable security definer set search_path = public as $$
  select country_id from public.profiles where id = auth.uid()
$$;

-- new users get a profile automatically (role viewer, no country) until the administrator assigns one
create or replace function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, email, role)
  values (new.id, new.email, case when exists (select 1 from public.kpc_settings where key = 'admin_email' and lower(value) = lower(new.email)) then 'admin' else 'viewer' end)
  on conflict (id) do nothing;
  return new;
end $$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users
  for each row execute function public.handle_new_user();

-- rules for changing a workspace, by role
create or replace function public.check_workspace_update() returns trigger
language plpgsql security definer set search_path = public as $$
declare r text := public.my_role();
begin
  new.updated_at := now();
  if r = 'admin' then return new; end if;
  if new.country_id <> old.country_id then raise exception 'The country of an assessment cannot be changed'; end if;

  if r = 'reviewer' then
    if new.data is distinct from old.data or new.share_consent <> old.share_consent then
      raise exception 'Reviewers can change the review status only';
    end if;
    if not ((old.status = 'submitted' and new.status in ('in_review','draft','reviewed'))
         or (old.status = 'in_review' and new.status in ('draft','reviewed'))
         or new.status = old.status) then
      raise exception 'This status change is not allowed';
    end if;
    return new;
  end if;

  if r in ('focal','provider') then
    -- the focal point may change benchmarking consent at any time
    if r = 'focal' and new.share_consent <> old.share_consent
       and new.data is not distinct from old.data and new.status = old.status then
      return new;
    end if;
    if new.share_consent <> old.share_consent and r <> 'focal' then
      raise exception 'Only the national focal point can change benchmarking consent';
    end if;
    if old.status <> 'draft' then
      raise exception 'This assessment is with ICESCO and cannot be edited until it is returned';
    end if;
    if new.status <> old.status and not (r = 'focal' and new.status = 'submitted') then
      raise exception 'Only the national focal point can submit the assessment';
    end if;
    return new;
  end if;

  raise exception 'Your role does not allow changes';
end $$;

drop trigger if exists workspaces_check on public.workspaces;
create trigger workspaces_check before update on public.workspaces
  for each row execute function public.check_workspace_update();

-- ---------- row level security ----------
alter table public.countries enable row level security;
alter table public.profiles enable row level security;
alter table public.workspaces enable row level security;
alter table public.review_comments enable row level security;

drop policy if exists countries_read on public.countries;
create policy countries_read on public.countries for select to authenticated using (true);
drop policy if exists countries_admin on public.countries;
create policy countries_admin on public.countries for all to authenticated
  using (public.my_role() = 'admin') with check (public.my_role() = 'admin');

drop policy if exists profiles_read on public.profiles;
create policy profiles_read on public.profiles for select to authenticated
  using (id = auth.uid() or public.my_role() in ('admin','reviewer'));
drop policy if exists profiles_admin_update on public.profiles;
create policy profiles_admin_update on public.profiles for update to authenticated
  using (public.my_role() = 'admin') with check (public.my_role() = 'admin');

drop policy if exists ws_read on public.workspaces;
create policy ws_read on public.workspaces for select to authenticated
  using (public.my_role() in ('admin','reviewer') or (country_id = public.my_country() and public.my_role() in ('focal','provider','viewer')));
drop policy if exists ws_insert on public.workspaces;
create policy ws_insert on public.workspaces for insert to authenticated
  with check (public.my_role() = 'admin' or (public.my_role() = 'focal' and country_id = public.my_country()));
drop policy if exists ws_update on public.workspaces;
create policy ws_update on public.workspaces for update to authenticated
  using (public.my_role() in ('admin','reviewer') or (country_id = public.my_country() and public.my_role() in ('focal','provider')))
  with check (public.my_role() in ('admin','reviewer') or (country_id = public.my_country() and public.my_role() in ('focal','provider')));
drop policy if exists ws_delete on public.workspaces;
create policy ws_delete on public.workspaces for delete to authenticated using (public.my_role() = 'admin');

drop policy if exists rc_read on public.review_comments;
create policy rc_read on public.review_comments for select to authenticated
  using (exists (select 1 from public.workspaces w where w.id = workspace_id));
drop policy if exists rc_insert on public.review_comments;
create policy rc_insert on public.review_comments for insert to authenticated
  with check (author = auth.uid() and public.my_role() in ('admin','reviewer','focal','provider')
              and exists (select 1 from public.workspaces w where w.id = workspace_id));

-- ---------- benchmarking ----------
-- Latest reviewed assessment of each country that agreed to share, for comparison.
create or replace function public.benchmark_peers(exclude_id uuid)
returns table(name text, year text, total int, level text, dims int[], c22 int, c61 int, nd int, o3 numeric, status text)
language sql stable security definer set search_path = public as $$
  select distinct on (w.country_id) c.name, w.year, w.total, w.level, w.dims, w.c22, w.c61, w.nd, w.o3, w.status
  from public.workspaces w join public.countries c on c.id = w.country_id
  where w.status = 'reviewed' and w.share_consent and w.id <> exclude_id
    and w.country_id <> coalesce((select country_id from public.workspaces where id = exclude_id), '00000000-0000-0000-0000-000000000000'::uuid)
  order by w.country_id, w.year desc
$$;
revoke all on function public.benchmark_peers(uuid) from public, anon;
grant execute on function public.benchmark_peers(uuid) to authenticated;

-- ---------- first administrator ----------
-- Replace ADMIN_EMAIL_HERE below with the administrator's email address before running.
insert into public.kpc_settings (key, value) values ('admin_email', 'ADMIN_EMAIL_HERE')
  on conflict (key) do update set value = excluded.value;
-- If that person has already signed in once, make them administrator now:
update public.profiles set role = 'admin' where lower(email) = lower('ADMIN_EMAIL_HERE');
