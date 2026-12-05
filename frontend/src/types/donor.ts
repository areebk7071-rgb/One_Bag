import type { BloodGroup } from './blood';
import type { KarachiArea } from './karachi';

export interface Donor {
  id: string;
  user_id: string | null;
  full_name: string;
  blood_group: BloodGroup;
  phone: string;
  area: KarachiArea;
  availability: boolean;
  contact_consent: boolean;
  is_demo: boolean;
  last_confirmed_at: string;
  created_at: string;
  updated_at: string;
}

export interface DonorPublicListing {
  id: string;
  full_name: string;
  blood_group: BloodGroup;
  area: KarachiArea;
  availability: boolean;
  last_confirmed_at: string;
  phone: string;
  is_demo: boolean;
}

export interface DonorRegistrationPayload {
  full_name: string;
  blood_group: BloodGroup;
  phone: string;
  area: KarachiArea;
  availability?: boolean;
  contact_consent: boolean;
}

export interface DonorProfileUpdatePayload {
  full_name?: string;
  blood_group?: BloodGroup;
  phone?: string;
  area?: KarachiArea;
  availability?: boolean;
  contact_consent?: boolean;
}

export interface DonorSearchFilters {
  bloodGroup: BloodGroup | null;
  area: KarachiArea | null;
  onlyAvailable: boolean;
}
