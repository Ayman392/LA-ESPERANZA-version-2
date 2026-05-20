create extension if not exists "uuid-ossp";

create table users (
  id uuid primary key default uuid_generate_v4(),
  role text not null check (role in ('customer', 'admin')),
  name text not null,
  email text unique,
  phone text unique,
  password_hash text not null,
  created_at timestamptz not null default now()
);

create table products (
  id uuid primary key default uuid_generate_v4(),
  name text not null,
  inspired_by text not null,
  gender text not null check (gender in ('Men', 'Women', 'Unisex')),
  longevity text not null,
  description text,
  top_notes text[] not null default '{}',
  middle_notes text[] not null default '{}',
  base_notes text[] not null default '{}',
  occasions text[] not null default '{}',
  image_url text,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

create table product_sizes (
  id uuid primary key default uuid_generate_v4(),
  product_id uuid not null references products(id) on delete cascade,
  size_ml integer not null check (size_ml in (30, 50, 100)),
  price_bdt integer not null check (price_bdt > 0),
  inventory_count integer not null default 0,
  unique (product_id, size_ml)
);

create table coupons (
  id uuid primary key default uuid_generate_v4(),
  code text not null unique,
  discount_type text not null check (discount_type in ('percent', 'fixed')),
  discount_value integer not null,
  starts_at timestamptz,
  ends_at timestamptz,
  is_active boolean not null default true
);

create table orders (
  id uuid primary key default uuid_generate_v4(),
  order_number text not null unique,
  customer_id uuid references users(id),
  customer_name text not null,
  customer_phone text not null,
  delivery_address text not null,
  payment_method text not null check (payment_method in ('Cash on Delivery', 'bKash', 'Nagad', 'Rocket')),
  payment_status text not null default 'Pending',
  delivery_status text not null default 'Pending',
  coupon_id uuid references coupons(id),
  subtotal_bdt integer not null,
  discount_bdt integer not null default 0,
  delivery_fee_bdt integer not null default 0,
  total_bdt integer not null,
  created_at timestamptz not null default now()
);

create table order_items (
  id uuid primary key default uuid_generate_v4(),
  order_id uuid not null references orders(id) on delete cascade,
  product_id uuid not null references products(id),
  size_ml integer not null,
  quantity integer not null check (quantity > 0),
  unit_price_bdt integer not null
);

create table reviews (
  id uuid primary key default uuid_generate_v4(),
  product_id uuid not null references products(id) on delete cascade,
  customer_id uuid references users(id),
  rating integer not null check (rating between 1 and 5),
  body text not null,
  is_approved boolean not null default false,
  created_at timestamptz not null default now()
);

create table wishlist_items (
  customer_id uuid not null references users(id) on delete cascade,
  product_id uuid not null references products(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (customer_id, product_id)
);

create table recently_viewed_products (
  customer_id uuid not null references users(id) on delete cascade,
  product_id uuid not null references products(id) on delete cascade,
  viewed_at timestamptz not null default now(),
  primary key (customer_id, product_id)
);

create table delivery_events (
  id uuid primary key default uuid_generate_v4(),
  order_id uuid not null references orders(id) on delete cascade,
  status text not null,
  note text,
  created_at timestamptz not null default now()
);

create index idx_products_gender on products(gender);
create index idx_orders_status on orders(payment_status, delivery_status);
create index idx_orders_customer on orders(customer_id);
