create table transactions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  type text not null check (type in ('income','expense')),
  amount numeric not null,
  category text not null,
  description text not null default '',
  date date not null,
  created_at timestamptz not null default now()
);

create index idx_transactions_user_date on transactions(user_id, date);

create table budgets (
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  category text not null,
  monthly_limit numeric not null,
  primary key (user_id, category)
);

alter table transactions enable row level security;
alter table budgets enable row level security;

create policy "own transactions" on transactions for all
  using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "own budgets" on budgets for all
  using (auth.uid() = user_id) with check (auth.uid() = user_id);
