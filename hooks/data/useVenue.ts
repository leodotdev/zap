import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import type { Venue } from '@/lib/types/database';

export function useVenue(venueId: string | null) {
  const [venue, setVenue] = useState<Venue | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    if (!venueId) {
      setLoading(false);
      return;
    }

    fetchVenue();
  }, [venueId]);

  const fetchVenue = async () => {
    if (!venueId) return;

    try {
      setLoading(true);
      setError(null);

      const { data, error: fetchError } = await supabase
        .from('venues')
        .select('*')
        .eq('id', venueId)
        .eq('is_active', true)
        .single();

      if (fetchError) throw fetchError;

      setVenue(data);
    } catch (err) {
      console.error('Error fetching venue:', err);
      setError(err instanceof Error ? err : new Error('Failed to fetch venue'));
    } finally {
      setLoading(false);
    }
  };

  return { venue, loading, error, refetch: fetchVenue };
}
