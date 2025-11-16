import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import type { MenuCategoryWithItems } from '@/lib/types/database';

export function useMenu(venueId: string | null) {
  const [categories, setCategories] = useState<MenuCategoryWithItems[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    if (venueId) {
      fetchMenu();
    }
  }, [venueId]);

  async function fetchMenu() {
    if (!venueId) return;

    try {
      setLoading(true);
      setError(null);

      const { data, error: fetchError } = await supabase
        .from('menu_categories')
        .select(`
          *,
          menu_items(
            *,
            item_modifiers(*)
          )
        `)
        .eq('venue_id', venueId)
        .eq('is_active', true)
        .order('display_order');

      if (fetchError) throw fetchError;

      // Filter only available menu items and active modifiers
      const filteredData = (data || []).map(category => ({
        ...category,
        menu_items: category.menu_items
          .filter((item: any) => item.is_available)
          .map((item: any) => ({
            ...item,
            item_modifiers: item.item_modifiers
              .filter((mod: any) => mod.is_active)
              .sort((a: any, b: any) => a.display_order - b.display_order)
          }))
          .sort((a: any, b: any) => a.display_order - b.display_order)
      }));

      setCategories(filteredData as MenuCategoryWithItems[]);
    } catch (err) {
      setError(err as Error);
      console.error('Error fetching menu:', err);
    } finally {
      setLoading(false);
    }
  }

  return { categories, loading, error, refetch: fetchMenu };
}
