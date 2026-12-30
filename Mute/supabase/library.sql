create table public.library (
  user_id uuid not null default auth.uid() references auth.users on delete cascade,
  show_id bigint not null,
  title text not null check (char_length(title) <= 500),
  author text check (char_length(author) <= 500),
  art text check (char_length(art) <= 1000),
  added_at timestamptz not null default now(),
  primary key (user_id, show_id)
);

alter table public.library enable row level security;
grant select, insert, delete on public.library to authenticated;

create policy "read own library" on public.library
  for select to authenticated using ((select auth.uid()) = user_id);
create policy "add to own library" on public.library
  for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "remove from own library" on public.library
  for delete to authenticated using ((select auth.uid()) = user_id);
