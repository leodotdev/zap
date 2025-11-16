-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- Venues table
create table venues (
  id uuid primary key default uuid_generate_v4(),
  name text not null,
  slug text unique not null,
  address text not null,
  city text not null,
  state text not null,
  zip_code text,
  phone text,
  description text,
  image_url text,
  is_active boolean default true,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Menu categories table
create table menu_categories (
  id uuid primary key default uuid_generate_v4(),
  venue_id uuid references venues(id) on delete cascade not null,
  name text not null,
  description text,
  display_order int default 0,
  is_active boolean default true,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Menu items table
create table menu_items (
  id uuid primary key default uuid_generate_v4(),
  category_id uuid references menu_categories(id) on delete cascade not null,
  name text not null,
  description text,
  base_price decimal(10,2) not null,
  image_url text,
  is_available boolean default true,
  display_order int default 0,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Item modifiers table (extra mint, top-shelf, double, sugar level, etc.)
create table item_modifiers (
  id uuid primary key default uuid_generate_v4(),
  menu_item_id uuid references menu_items(id) on delete cascade not null,
  name text not null,
  description text,
  price_adjustment decimal(10,2) default 0,
  modifier_type text not null, -- 'addon', 'upgrade', 'preference', 'size'
  display_order int default 0,
  is_active boolean default true,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Orders table
create table orders (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid references auth.users(id) on delete set null,
  venue_id uuid references venues(id) on delete set null not null,
  status text not null default 'pending', -- pending, paid, preparing, ready, completed, cancelled
  subtotal decimal(10,2) not null,
  tax decimal(10,2) default 0,
  tip decimal(10,2) default 0,
  total decimal(10,2) not null,
  customer_name text,
  customer_phone text,
  special_instructions text,
  created_at timestamptz default now(),
  updated_at timestamptz default now(),
  completed_at timestamptz
);

-- Order items table
create table order_items (
  id uuid primary key default uuid_generate_v4(),
  order_id uuid references orders(id) on delete cascade not null,
  menu_item_id uuid references menu_items(id) on delete set null,
  menu_item_name text not null, -- Store name in case item is deleted
  quantity int not null default 1,
  base_price decimal(10,2) not null,
  total_price decimal(10,2) not null, -- base_price + modifiers * quantity
  created_at timestamptz default now()
);

-- Order item modifiers junction table
create table order_item_modifiers (
  id uuid primary key default uuid_generate_v4(),
  order_item_id uuid references order_items(id) on delete cascade not null,
  modifier_id uuid references item_modifiers(id) on delete set null,
  modifier_name text not null, -- Store name in case modifier is deleted
  price_adjustment decimal(10,2) not null,
  created_at timestamptz default now()
);

-- User profiles table (extends auth.users)
create table user_profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  phone text,
  display_name text,
  avatar_url text,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Create indexes for better query performance
create index idx_menu_categories_venue on menu_categories(venue_id);
create index idx_menu_items_category on menu_items(category_id);
create index idx_item_modifiers_menu_item on item_modifiers(menu_item_id);
create index idx_orders_user on orders(user_id);
create index idx_orders_venue on orders(venue_id);
create index idx_orders_status on orders(status);
create index idx_order_items_order on order_items(order_id);
create index idx_order_item_modifiers_order_item on order_item_modifiers(order_item_id);

-- Create updated_at trigger function
create or replace function update_updated_at_column()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

-- Apply updated_at triggers
create trigger update_venues_updated_at before update on venues
  for each row execute function update_updated_at_column();

create trigger update_menu_categories_updated_at before update on menu_categories
  for each row execute function update_updated_at_column();

create trigger update_menu_items_updated_at before update on menu_items
  for each row execute function update_updated_at_column();

create trigger update_item_modifiers_updated_at before update on item_modifiers
  for each row execute function update_updated_at_column();

create trigger update_orders_updated_at before update on orders
  for each row execute function update_updated_at_column();

create trigger update_user_profiles_updated_at before update on user_profiles
  for each row execute function update_updated_at_column();

-- Row Level Security (RLS) Policies

-- Enable RLS on all tables
alter table venues enable row level security;
alter table menu_categories enable row level security;
alter table menu_items enable row level security;
alter table item_modifiers enable row level security;
alter table orders enable row level security;
alter table order_items enable row level security;
alter table order_item_modifiers enable row level security;
alter table user_profiles enable row level security;

-- Venues: Public read access
create policy "Public venues are viewable by everyone"
  on venues for select
  using (is_active = true);

-- Menu categories: Public read access
create policy "Public menu categories are viewable by everyone"
  on menu_categories for select
  using (is_active = true);

-- Menu items: Public read access
create policy "Public menu items are viewable by everyone"
  on menu_items for select
  using (is_available = true);

-- Item modifiers: Public read access
create policy "Public item modifiers are viewable by everyone"
  on item_modifiers for select
  using (is_active = true);

-- Orders: Users can only see their own orders
create policy "Users can view their own orders"
  on orders for select
  using (auth.uid() = user_id);

create policy "Users can create their own orders"
  on orders for insert
  with check (auth.uid() = user_id);

create policy "Users can update their own orders"
  on orders for update
  using (auth.uid() = user_id);

-- Order items: Users can only see their own order items
create policy "Users can view their own order items"
  on order_items for select
  using (
    exists (
      select 1 from orders
      where orders.id = order_items.order_id
      and orders.user_id = auth.uid()
    )
  );

create policy "Users can create their own order items"
  on order_items for insert
  with check (
    exists (
      select 1 from orders
      where orders.id = order_items.order_id
      and orders.user_id = auth.uid()
    )
  );

-- Order item modifiers: Same as order items
create policy "Users can view their own order item modifiers"
  on order_item_modifiers for select
  using (
    exists (
      select 1 from order_items
      join orders on orders.id = order_items.order_id
      where order_items.id = order_item_modifiers.order_item_id
      and orders.user_id = auth.uid()
    )
  );

create policy "Users can create their own order item modifiers"
  on order_item_modifiers for insert
  with check (
    exists (
      select 1 from order_items
      join orders on orders.id = order_items.order_id
      where order_items.id = order_item_modifiers.order_item_id
      and orders.user_id = auth.uid()
    )
  );

-- User profiles: Users can view and update their own profile
create policy "Users can view their own profile"
  on user_profiles for select
  using (auth.uid() = id);

create policy "Users can update their own profile"
  on user_profiles for update
  using (auth.uid() = id);

create policy "Users can insert their own profile"
  on user_profiles for insert
  with check (auth.uid() = id);
