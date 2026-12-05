import { useCallback, useEffect, useState } from 'react';
import { searchDonors } from '../services';
import type { ApiError, DonorPublicListing, DonorSearchFilters } from '../types';

export function useDonorSearch(filters: DonorSearchFilters) {
  const [donors, setDonors] = useState<DonorPublicListing[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<ApiError | null>(null);
  const [hasSearched, setHasSearched] = useState<boolean>(false);

  const executeSearch = useCallback(async (activeFilters: DonorSearchFilters) => {
    setLoading(true);
    setError(null);

    const res = await searchDonors(activeFilters);
    if (res.ok) {
      const sorted = [...res.data].sort(
        (a, b) =>
          new Date(b.last_confirmed_at).getTime() - new Date(a.last_confirmed_at).getTime(),
      );
      setDonors(sorted);
      setError(null);
    } else {
      setDonors([]);
      setError(res.error);
    }

    setHasSearched(true);
    setLoading(false);
  }, []);

  useEffect(() => {
    void executeSearch(filters);
  }, [filters.bloodGroup, filters.area, filters.onlyAvailable, executeSearch]);

  const refresh = useCallback(() => {
    return executeSearch(filters);
  }, [executeSearch, filters]);

  return {
    donors,
    loading,
    error,
    hasSearched,
    refresh,
  };
}
