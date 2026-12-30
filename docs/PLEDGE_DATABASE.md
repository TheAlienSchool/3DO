# Storing Pledges Safely

**Status: not in use.** The site saves no pledges today, and the live breathing room needs no tables. Run this only when
the pledge form is ready to send email addresses somewhere, and after the Privacy page has been updated to say so.

> **An earlier version of this page was unsafe.** Its rules let anyone read every name and email address, and every
> confirmation code. If you ever ran it, delete those tables before using this one.

## The idea

The site's public key is visible to every visitor. So visitors never touch the table. They can do two things only:

1. hand in a pledge
2. ask how many confirmed pledges there are

You read the pledges yourself in the Supabase dashboard.

## The script

```sql
create table public.pledges (
  id uuid primary key default gen_random_uuid(),
  email text not null check (email = lower(email) and length(email) <= 254 and email like '%_@_%._%'),
  name text check (length(name) <= 100),
  city text check (length(city) <= 100),
  wants_updates boolean not null default false,
  created_at timestamptz not null default now(),
  confirmed_at timestamptz
);
create unique index pledges_email_idx on public.pledges (email);

-- Locked twice: row level security with no rules allows nothing, and visitors have no permissions on the table
alter table public.pledges enable row level security;
revoke all on public.pledges from public, anon, authenticated;

-- Hand in a pledge. It answers the same way for a new or known address, so nobody can use it to check who has pledged.
create function public.submit_pledge(p_email text, p_name text, p_city text, p_wants_updates boolean)
returns void
language sql
security definer
set search_path = ''
as $$
  insert into public.pledges (email, name, city, wants_updates)
  values (lower(trim(p_email)), nullif(trim(p_name), ''), nullif(trim(p_city), ''), coalesce(p_wants_updates, false))
  on conflict (email) do nothing;
$$;

-- Count confirmed pledges, and nothing else
create function public.pledge_count()
returns bigint
language sql
stable
security definer
set search_path = ''
as $$
  select count(*) from public.pledges where confirmed_at is not null;
$$;

revoke all on function public.submit_pledge(text, text, text, boolean) from public, anon, authenticated;
revoke all on function public.pledge_count() from public, anon, authenticated;
grant execute on function public.submit_pledge(text, text, text, boolean) to anon;
grant execute on function public.pledge_count() to anon;
```

## Check it before going live

In a terminal, with your project's public key in place of `ANON_KEY`:

```bash
curl "https://zehgqixuwkymdltqipiq.supabase.co/rest/v1/pledges?select=*" -H "apikey: ANON_KEY"
```

You should get **permission denied**. If you see any pledge, or an empty list `[]`, stop and fix it first.

## Still needed before collecting anything

- **Confirmation emails**, so nobody can sign up someone else. These must be sent from a Supabase Edge Function using the
  secret key, never from the website. Do not store confirmation codes anywhere visitors can read.
- **Protection from bots.** Anyone can call `submit_pledge`, so add a check such as Cloudflare Turnstile in that function.
- **A deletion date.** Decide how long pledges are kept, say so on the Privacy page, and delete them on time.
- **The Supabase security advisor**, run after any change.
