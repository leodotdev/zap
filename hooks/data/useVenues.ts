import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import type { Venue } from '@/lib/types/database';

export function useVenues() {
  const [venues, setVenues] = useState<Venue[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    fetchVenues();
  }, []);

  async function fetchVenues() {
    try {
      setLoading(true);
      setError(null);

      const { data, error: fetchError } = await supabase
        .from('venues')
        .select('*')
        .eq('is_active', true)
        .order('name');

      if (fetchError) throw fetchError;
      setVenues(data || []);
    } catch (err) {
      setError(err as Error);
      console.error('Error fetching venues:', err);
    } finally {
      setLoading(false);
    }
  }

  return { venues, loading, error, refetch: fetchVenues };
}
