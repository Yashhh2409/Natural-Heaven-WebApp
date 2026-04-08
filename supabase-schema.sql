-- Natural Heaven Hotel — Supabase Schema
-- Run this in your Supabase SQL Editor

-- Rooms table
create table if not exists rooms (
  id uuid primary key default gen_random_uuid(),
  room_number text not null unique,
  room_type text not null check (room_type in ('non_ac_standard', 'non_ac_deluxe', 'ac_standard', 'ac_deluxe')),
  floor integer default 1,
  base_rate numeric not null default 1000,
  default_deposit numeric not null default 500,
  status text not null default 'vacant' check (status in ('vacant', 'occupied', 'cleaning', 'maintenance')),
  description text,
  created_at timestamptz default now()
);

-- Guests table
create table if not exists guests (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  mobile text not null,
  address text not null,
  city text,
  state text,
  id_type text not null check (id_type in ('aadhaar', 'pan', 'passport', 'driving_license', 'voter_id')),
  id_number text not null,
  id_document_url text,
  live_photo_url text,
  created_at timestamptz default now()
);

-- Bookings table
create table if not exists bookings (
  id uuid primary key default gen_random_uuid(),
  room_id uuid references rooms(id) on delete restrict,
  guest_id uuid references guests(id) on delete restrict,
  check_in_date date not null,
  check_out_date date,
  custom_rate numeric,
  deposit_amount numeric not null default 500,
  total_room_amount numeric,
  total_food_amount numeric default 0,
  total_amount numeric,
  payment_status text default 'pending' check (payment_status in ('pending', 'partial', 'paid')),
  notes text,
  status text not null default 'active' check (status in ('active', 'checked_out', 'cancelled')),
  created_at timestamptz default now()
);

-- Food orders table
create table if not exists food_orders (
  id uuid primary key default gen_random_uuid(),
  booking_id uuid references bookings(id) on delete cascade,
  item_name text not null,
  quantity integer not null default 1,
  rate numeric not null,
  total numeric generated always as (quantity * rate) stored,
  meal_type text check (meal_type in ('breakfast', 'lunch', 'dinner', 'snacks', 'other')),
  ordered_at timestamptz default now(),
  notes text
);

-- Enable Row Level Security
alter table rooms enable row level security;
alter table guests enable row level security;
alter table bookings enable row level security;
alter table food_orders enable row level security;

-- Policies (authenticated owner only)
create policy "Owner full access rooms" on rooms for all using (auth.role() = 'authenticated');
create policy "Owner full access guests" on guests for all using (auth.role() = 'authenticated');
create policy "Owner full access bookings" on bookings for all using (auth.role() = 'authenticated');
create policy "Owner full access food_orders" on food_orders for all using (auth.role() = 'authenticated');

-- Optional: seed a few sample rooms to get started
-- INSERT INTO rooms (room_number, room_type, floor, base_rate, default_deposit) VALUES
-- ('101', 'non_ac_standard', 1, 1000, 500),
-- ('102', 'non_ac_deluxe', 1, 1500, 500),
-- ('201', 'ac_standard', 2, 2000, 1000),
-- ('202', 'ac_deluxe', 2, 2500, 1000);
