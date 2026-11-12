-- Speedy Car Wash: content tables (public read) + enquiries (anon insert only).

create table public.outlets (
  slug text primary key,
  name text not null,
  address text not null,
  lat double precision,
  lng double precision,
  maps_url text not null,
  waze_url text,
  hours text not null default 'Daily 8AM - 8PM',
  image text not null,
  express_lane boolean not null default false,
  phone_display text not null,
  phone_tel text not null,
  sort int not null default 0
);

create table public.service_prices (
  id text primary key,
  category text not null check (category in ('car-wash','motor','vacuum','other','add-on','retail','battery')),
  name text not null,
  price text not null,
  amount numeric,
  sort int not null default 0
);

create table public.service_info (
  slug text primary key,
  name text not null,
  description text not null,
  image text not null,
  sort int not null default 0
);

create table public.promotions (
  id text primary key,
  kind text not null check (kind in ('service','product')),
  item text not null,
  normal_price text not null,
  member_price text not null,
  sort int not null default 0
);

create table public.reviews (
  id text primary key,
  author text not null,
  review_date date not null,
  text text not null,
  featured boolean not null default false,
  sort int not null default 0
);

create table public.settings (
  key text primary key,
  value text
);

create table public.enquiries (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null check (char_length(name) between 1 and 100),
  phone text not null check (char_length(phone) between 6 and 30),
  email text check (email is null or char_length(email) <= 200),
  outlet text check (outlet is null or char_length(outlet) <= 50),
  message text not null check (char_length(message) between 1 and 2000)
);

alter table public.outlets enable row level security;
alter table public.service_prices enable row level security;
alter table public.service_info enable row level security;
alter table public.promotions enable row level security;
alter table public.reviews enable row level security;
alter table public.settings enable row level security;
alter table public.enquiries enable row level security;

create policy "public read" on public.outlets for select to anon, authenticated using (true);
create policy "public read" on public.service_prices for select to anon, authenticated using (true);
create policy "public read" on public.service_info for select to anon, authenticated using (true);
create policy "public read" on public.promotions for select to anon, authenticated using (true);
create policy "public read" on public.reviews for select to anon, authenticated using (true);
create policy "public read" on public.settings for select to anon, authenticated using (true);

-- New Supabase tables get no automatic API grants: grant read explicitly.
revoke all on public.outlets, public.service_prices, public.service_info,
              public.promotions, public.reviews, public.settings from anon, authenticated;
grant select on public.outlets, public.service_prices, public.service_info,
                public.promotions, public.reviews, public.settings to anon, authenticated;

-- Visitors may submit an enquiry but never read, update or delete enquiries.
create policy "anon insert enquiry" on public.enquiries for insert to anon with check (true);

revoke all on public.enquiries from anon, authenticated;
grant insert (name, phone, email, outlet, message) on public.enquiries to anon;

-- Abuse protection (also covers direct REST calls with the public anon key).
alter table public.enquiries
  add constraint enquiries_phone_format check (
    phone ~ '^[-0-9+().[:space:]]+$'
    and length(regexp_replace(phone, '[^0-9]', '', 'g')) between 6 and 15),
  add constraint enquiries_email_format check (
    email is null or email ~ '^[^[:space:]@]+@[^[:space:]@]+\.[^[:space:]@]+$');

create schema if not exists private;
revoke all on schema private from public, anon, authenticated;
create index if not exists enquiries_created_at_idx on public.enquiries (created_at);

create or replace function private.enquiries_throttle()
returns trigger language plpgsql security definer set search_path = '' as $$
begin
  if (select count(*) from public.enquiries
      where created_at > now() - interval '1 hour') >= 30 then
    raise exception 'enquiry rate limit' using errcode = 'P0001';
  end if;
  if exists (select 1 from public.enquiries
             where phone = new.phone and created_at > now() - interval '10 minutes') then
    raise exception 'duplicate enquiry' using errcode = 'P0001';
  end if;
  return new;
end $$;

create trigger enquiries_throttle before insert on public.enquiries
  for each row execute function private.enquiries_throttle();
