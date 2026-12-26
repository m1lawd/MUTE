create table public.profiles (
  id uuid primary key references auth.users on delete cascade,
  username text not null check (char_length(username) between 1 and 30),
  member_number bigint unique not null,
  created_at timestamptz not null default now()
);

-- هر کاربر فقط ردیف خودش را می‌خواند؛ کسی از سایت نمی‌تواند آن را تغییر دهد
alter table public.profiles enable row level security;
create policy "read own profile" on public.profiles
  for select to authenticated using ((select auth.uid()) = id);

create function public.add_profile() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  if new.email_confirmed_at is null then return new; end if;
  if exists (select 1 from public.profiles where id = new.id) then return new; end if;
  perform pg_advisory_xact_lock(42); -- دو نفر همزمان یک شماره نگیرند
  insert into public.profiles (id, username, member_number)
  values (
    new.id,
    left(coalesce(nullif(trim(new.raw_user_meta_data->>'username'), ''), 'user'), 30),
    (select coalesce(max(member_number), 0) + 1 from public.profiles)
  );
  return new;
end $$;

create trigger on_user_ready
  after insert or update of email_confirmed_at on auth.users
  for each row execute function public.add_profile();
