import { useCallback, useEffect, useRef, useState } from 'react';
import { searchDonors } from '../services';
import type { ApiError, DonorPublicListing, DonorSearchFilters } from '../types';
import { matchDonors } from '../utils/matching';

export function useDonorSearch(filters: DonorSearchFilters) {
  const { bloodGroup, area, onlyAvailable, includeCompatible, includeNearby } = filters;
  const [donors, setDonors] = useState<DonorPublicListing[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<ApiError | null>(null);
  const latestRequest = useRef(0);

  const refresh = useCallback(async () => {
    const request = ++latestRequest.current;
    setLoading(true);
    setError(null);

    const active = { bloodGroup, area, onlyAvailable, includeCompatible, includeNearby };
    // The search function takes one group and one area, so widen the query and match here.
    const res = await searchDonors({
      bloodGroup: includeCompatible ? null : bloodGroup,
      area: includeNearby ? null : area,
      onlyAvailable,
    });
    if (request !== latestRequest.current) return; // a newer search replaced this one

    if (res.ok) {
      setDonors(matchDonors(res.data, active));
    } else {
      setDonors([]);
      setError(res.error);
    }
    setLoading(false);
  }, [bloodGroup, area, onlyAvailable, includeCompatible, includeNearby]);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  return { donors, loading, error, refresh };
}
