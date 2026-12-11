-- Skema Tabel Pelanggan CMB-Connect 2.0 (Siap pakai jika migrasi dari localStorage ke Supabase)
create table if not exists public.cmb_customers (
  id text primary key,
  name text not null,
  company_name text default '',
  phone text not null unique,
  wa_number text not null,
  segment text not null default 'Bengkel Las / Fabrikasi',
  status text not null default 'checked_quote',
  quote_views integer not null default 1,
  orders_count integer not null default 0,
  last_estimate_total bigint not null default 0,
  last_order_id text default '',
  entry_type text not null default 'customer',
  created_at timestamptz not null default now(),
  last_active_at timestamptz not null default now()
);

create index if not exists idx_cmb_customers_phone on public.cmb_customers (phone);
create index if not exists idx_cmb_customers_status on public.cmb_customers (status);
