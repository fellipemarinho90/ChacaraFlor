-- Migração: aba Financeiro
-- Execute este SQL no SQL Editor do Supabase Dashboard
-- (ou adicione ao schema.sql completo e rode uma vez)

create table if not exists transactions (
  id uuid primary key default gen_random_uuid(),
  date date not null,
  description text not null default '',
  type text not null check (type in ('receita', 'despesa')),
  value numeric(10,2) not null default 0,
  "createdAt" timestamptz default now()
);

create index if not exists idx_transactions_date on transactions (date);

-- Politica de acesso (mesmo padrao das tabelas reservations e settings,
-- necessario porque o projeto usa RLS e o app acessa via anon key no server-side)
alter table transactions enable row level security;

create policy "Permitir todas operacoes via anon"
  on transactions
  for all
  using (true)
  with check (true);
