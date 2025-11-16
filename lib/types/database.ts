// Database types for Zap
export interface Venue {
  id: string;
  name: string;
  slug: string;
  address: string;
  city: string;
  state: string;
  zip_code: string | null;
  phone: string | null;
  description: string | null;
  image_url: string | null;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface MenuCategory {
  id: string;
  venue_id: string;
  name: string;
  description: string | null;
  display_order: number;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface MenuItem {
  id: string;
  category_id: string;
  name: string;
  description: string | null;
  base_price: number;
  image_url: string | null;
  is_available: boolean;
  display_order: number;
  created_at: string;
  updated_at: string;
}

export interface ItemModifier {
  id: string;
  menu_item_id: string;
  name: string;
  description: string | null;
  price_adjustment: number;
  modifier_type: 'addon' | 'upgrade' | 'preference' | 'size';
  display_order: number;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface MenuItemWithModifiers extends MenuItem {
  item_modifiers: ItemModifier[];
}

export interface MenuCategoryWithItems extends MenuCategory {
  menu_items: MenuItemWithModifiers[];
}

export interface Order {
  id: string;
  user_id: string | null;
  venue_id: string;
  status: 'pending' | 'paid' | 'preparing' | 'ready' | 'completed' | 'cancelled';
  subtotal: number;
  tax: number;
  tip: number;
  total: number;
  customer_name: string | null;
  customer_phone: string | null;
  special_instructions: string | null;
  created_at: string;
  updated_at: string;
  completed_at: string | null;
}

export interface UserProfile {
  id: string;
  phone: string | null;
  display_name: string | null;
  avatar_url: string | null;
  created_at: string;
  updated_at: string;
}
