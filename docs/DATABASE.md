# Database Schema Documentation

## Overview
Zap uses PostgreSQL via Supabase with Row Level Security (RLS) enabled on all tables. The schema is designed to support multi-venue ordering with flexible menu customization.

## Entity Relationship Diagram

```
venues
  ì
menu_categories
  ì
menu_items
  ì
item_modifiers

auth.users í user_profiles

orders ê user_id (auth.users)
  ì
order_items ê menu_item_id (menu_items)
  ì
order_item_modifiers ê modifier_id (item_modifiers)
```

## Tables

### venues
Represents physical bar/restaurant locations.

| Column | Type | Description |
|--------|------|-------------|
| id | uuid | Primary key |
| name | text | Venue name (e.g., "The Pool Hall") |
| slug | text | URL-friendly identifier (unique) |
| address | text | Street address |
| city | text | City |
| state | text | State code |
| zip_code | text | Postal code (nullable) |
| phone | text | Contact phone (nullable) |
| description | text | Venue description (nullable) |
| image_url | text | Header/cover image (nullable) |
| is_active | boolean | Whether venue is accepting orders |
| created_at | timestamptz | Creation timestamp |
| updated_at | timestamptz | Last update timestamp |

**Indexes**: None (primary key only)
**RLS**: Public read access for active venues

---

### menu_categories
Organizes menu items into groups (Cocktails, Beer & Wine, etc.)

| Column | Type | Description |
|--------|------|-------------|
| id | uuid | Primary key |
| venue_id | uuid | Foreign key to venues |
| name | text | Category name |
| description | text | Category description (nullable) |
| display_order | int | Sort order for display |
| is_active | boolean | Whether category is visible |
| created_at | timestamptz | Creation timestamp |
| updated_at | timestamptz | Last update timestamp |

**Indexes**: `idx_menu_categories_venue` on `venue_id`
**RLS**: Public read access for active categories
**Cascade**: Deletes when venue is deleted

---

### menu_items
Individual drinks or food items available for order.

| Column | Type | Description |
|--------|------|-------------|
| id | uuid | Primary key |
| category_id | uuid | Foreign key to menu_categories |
| name | text | Item name (e.g., "Classic Mojito") |
| description | text | Ingredients/details (nullable) |
| base_price | decimal(10,2) | Base price before modifiers |
| image_url | text | Item image (nullable) |
| is_available | boolean | Current availability |
| display_order | int | Sort order within category |
| created_at | timestamptz | Creation timestamp |
| updated_at | timestamptz | Last update timestamp |

**Indexes**: `idx_menu_items_category` on `category_id`
**RLS**: Public read access for available items
**Cascade**: Deletes when category is deleted

---

### item_modifiers
Customization options for menu items (addons, upgrades, preferences, size).

| Column | Type | Description |
|--------|------|-------------|
| id | uuid | Primary key |
| menu_item_id | uuid | Foreign key to menu_items |
| name | text | Modifier name (e.g., "Extra Mint") |
| description | text | Modifier details (nullable) |
| price_adjustment | decimal(10,2) | Price change (can be $0.00) |
| modifier_type | text | Type: addon, upgrade, preference, size |
| display_order | int | Sort order for display |
| is_active | boolean | Whether modifier is available |
| created_at | timestamptz | Creation timestamp |
| updated_at | timestamptz | Last update timestamp |

**Indexes**: `idx_item_modifiers_menu_item` on `menu_item_id`
**RLS**: Public read access for active modifiers
**Cascade**: Deletes when menu item is deleted

**Modifier Types**:
- `addon`: Extra ingredients (e.g., "Extra Mint" +$0.50)
- `upgrade`: Premium version (e.g., "Top Shelf" +$2.00)
- `preference`: Free customization (e.g., "Less Sweet" $0.00)
- `size`: Portion changes (e.g., "Make it a Double" +$6.00)

---

### orders
Customer orders placed at venues.

| Column | Type | Description |
|--------|------|-------------|
| id | uuid | Primary key |
| user_id | uuid | Foreign key to auth.users (nullable, set null on delete) |
| venue_id | uuid | Foreign key to venues (set null on delete) |
| status | text | Order status (see below) |
| subtotal | decimal(10,2) | Total before tax/tip |
| tax | decimal(10,2) | Tax amount |
| tip | decimal(10,2) | Tip amount |
| total | decimal(10,2) | Final total |
| customer_name | text | Display name (nullable) |
| customer_phone | text | Contact phone (nullable) |
| special_instructions | text | Order notes (nullable) |
| created_at | timestamptz | Order placement time |
| updated_at | timestamptz | Last status update |
| completed_at | timestamptz | Completion time (nullable) |

**Indexes**:
- `idx_orders_user` on `user_id`
- `idx_orders_venue` on `venue_id`
- `idx_orders_status` on `status`

**RLS**: Users can only read/write their own orders
**Status Values**: `pending`, `paid`, `preparing`, `ready`, `completed`, `cancelled`

---

### order_items
Line items within an order.

| Column | Type | Description |
|--------|------|-------------|
| id | uuid | Primary key |
| order_id | uuid | Foreign key to orders |
| menu_item_id | uuid | Foreign key to menu_items (nullable, set null) |
| menu_item_name | text | Snapshot of item name |
| quantity | int | Number of this item |
| base_price | decimal(10,2) | Item's base price at order time |
| total_price | decimal(10,2) | Final price with modifiers ◊ quantity |
| created_at | timestamptz | Creation timestamp |

**Indexes**: `idx_order_items_order` on `order_id`
**RLS**: Users can access order items for their own orders
**Cascade**: Deletes when order is deleted
**Note**: Stores `menu_item_name` as snapshot in case item is later deleted

---

### order_item_modifiers
Selected modifiers for order items (junction table).

| Column | Type | Description |
|--------|------|-------------|
| id | uuid | Primary key |
| order_item_id | uuid | Foreign key to order_items |
| modifier_id | uuid | Foreign key to item_modifiers (nullable) |
| modifier_name | text | Snapshot of modifier name |
| price_adjustment | decimal(10,2) | Price change at order time |
| created_at | timestamptz | Creation timestamp |

**Indexes**: `idx_order_item_modifiers_order_item` on `order_item_id`
**RLS**: Users can access modifiers for their own order items
**Cascade**: Deletes when order item is deleted
**Note**: Stores `modifier_name` as snapshot in case modifier is later deleted

---

### user_profiles
Extended user information (supplements auth.users).

| Column | Type | Description |
|--------|------|-------------|
| id | uuid | Primary key, foreign key to auth.users |
| phone | text | Phone number (nullable) |
| display_name | text | Preferred name (nullable) |
| avatar_url | text | Profile picture URL (nullable) |
| created_at | timestamptz | Profile creation time |
| updated_at | timestamptz | Last update timestamp |

**Indexes**: None (primary key only)
**RLS**: Users can only read/write their own profile
**Cascade**: Deletes when auth user is deleted

---

## Row Level Security (RLS) Policies

### Public Read Access
These tables are readable by anyone (authenticated or not):
- `venues` (only active venues)
- `menu_categories` (only active categories)
- `menu_items` (only available items)
- `item_modifiers` (only active modifiers)

### User-Scoped Access
These tables require authentication and are scoped to the current user:
- `orders`: Users can select/insert/update their own orders
- `order_items`: Users can select/insert items for their own orders
- `order_item_modifiers`: Users can select/insert modifiers for their own order items
- `user_profiles`: Users can select/insert/update their own profile

### Admin Access
Currently, there are no admin-specific policies. Admin functionality would be implemented via:
- Service role key for backend operations
- Custom RLS policies checking a user role field
- Supabase Edge Functions with elevated permissions

---

## Common Queries

### Get all venues
```sql
SELECT * FROM venues WHERE is_active = true ORDER BY name;
```

### Get menu for a venue
```sql
SELECT
  c.id as category_id,
  c.name as category_name,
  c.display_order as category_order,
  i.id as item_id,
  i.name as item_name,
  i.description,
  i.base_price,
  i.image_url
FROM menu_categories c
JOIN menu_items i ON i.category_id = c.id
WHERE c.venue_id = $1
  AND c.is_active = true
  AND i.is_available = true
ORDER BY c.display_order, i.display_order;
```

### Get modifiers for an item
```sql
SELECT * FROM item_modifiers
WHERE menu_item_id = $1 AND is_active = true
ORDER BY modifier_type, display_order;
```

### Get user's orders
```sql
SELECT
  o.*,
  v.name as venue_name,
  v.address as venue_address
FROM orders o
JOIN venues v ON v.id = o.venue_id
WHERE o.user_id = auth.uid()
ORDER BY o.created_at DESC;
```

### Get order details with items
```sql
SELECT
  o.*,
  json_agg(
    json_build_object(
      'id', oi.id,
      'name', oi.menu_item_name,
      'quantity', oi.quantity,
      'price', oi.total_price,
      'modifiers', (
        SELECT json_agg(
          json_build_object(
            'name', oim.modifier_name,
            'price', oim.price_adjustment
          )
        )
        FROM order_item_modifiers oim
        WHERE oim.order_item_id = oi.id
      )
    )
  ) as items
FROM orders o
JOIN order_items oi ON oi.order_id = o.id
WHERE o.id = $1
GROUP BY o.id;
```

---

## Migrations

Migrations are stored in `supabase/migrations/` and are applied in chronological order.

### Current Migrations
1. `20251113150348_initial_schema.sql` - Initial database schema with all tables, indexes, triggers, and RLS policies

### Creating New Migrations
```bash
supabase migration new <descriptive_name>
```

### Applying Migrations
```bash
# Local (requires Docker)
supabase db reset

# Remote (production)
supabase db push
```

---

## Seed Data

Initial seed data is in `supabase/seed.sql` and includes:
- The Pool Hall at Red Rooster Overtown (Miami, FL)
- 3 menu categories
- 17 menu items (8 cocktails, 5 beers/wines, 4 non-alcoholic)
- 40+ modifiers across various drinks

To load seed data:
```bash
# Local
supabase db reset  # Runs migrations + seed

# Remote (be careful!)
psql <connection_string> < supabase/seed.sql
```

---

## Future Schema Changes

### Potential Additions
- `venue_hours`: Operating hours for venues
- `venue_staff`: Bartenders and staff members
- `notifications`: Push notification log
- `favorites`: User's favorite items
- `payment_methods`: Stored payment info
- `promotions`: Discounts and special offers
- `reviews`: User ratings and feedback
- `loyalty_points`: Rewards tracking

### Performance Considerations
- Add materialized views for complex menu queries
- Implement full-text search on menu items
- Add geospatial indexes for location-based features
- Consider partitioning orders table by date
