import { useCallback, useEffect, useState } from 'react';
import {
  confirmAvailability,
  createDonorProfile,
  getDonorProfile,
  updateAvailability,
  updateDonorProfile,
} from '../services';
import type {
  ApiError,
  ApiResponse,
  Donor,
  DonorProfileUpdatePayload,
  DonorRegistrationPayload,
} from '../types';
import { useAuth } from './useAuth';

export function useDonorProfile() {
  const { user } = useAuth();
  const [profile, setProfile] = useState<Donor | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [mutating, setMutating] = useState<boolean>(false);
  const [error, setError] = useState<ApiError | null>(null);

  const loadProfile = useCallback(async () => {
    if (!user) {
      setProfile(null);
      setLoading(false);
      setError(null);
      return;
    }

    setLoading(true);
    setError(null);
    const res = await getDonorProfile();
    if (res.ok) {
      setProfile(res.data);
    } else {
      setError(res.error);
    }
    setLoading(false);
  }, [user]);

  useEffect(() => {
    void loadProfile();
  }, [loadProfile]);

  const createProfile = useCallback(
    async (payload: DonorRegistrationPayload): Promise<ApiResponse<Donor>> => {
      setMutating(true);
      setError(null);
      const res = await createDonorProfile(payload);
      if (res.ok) {
        setProfile(res.data);
      } else {
        setError(res.error);
      }
      setMutating(false);
      return res;
    },
    [],
  );

  const saveProfile = useCallback(
    async (updates: DonorProfileUpdatePayload): Promise<ApiResponse<Donor>> => {
      setMutating(true);
      setError(null);
      const res = await updateDonorProfile(updates);
      if (res.ok) {
        setProfile(res.data);
      } else {
        setError(res.error);
      }
      setMutating(false);
      return res;
    },
    [],
  );

  const setAvailabilityStatus = useCallback(
    async (availability: boolean): Promise<ApiResponse<Donor>> => {
      setMutating(true);
      setError(null);
      const res = await updateAvailability(availability);
      if (res.ok) {
        setProfile(res.data);
      } else {
        setError(res.error);
      }
      setMutating(false);
      return res;
    },
    [],
  );

  const confirmNow = useCallback(async (): Promise<ApiResponse<Donor>> => {
    setMutating(true);
    setError(null);
    const res = await confirmAvailability();
    if (res.ok) {
      setProfile(res.data);
    } else {
      setError(res.error);
    }
    setMutating(false);
    return res;
  }, []);

  return {
    profile,
    loading,
    mutating,
    error,
    reload: loadProfile,
    createProfile,
    saveProfile,
    setAvailabilityStatus,
    confirmNow,
  };
}
