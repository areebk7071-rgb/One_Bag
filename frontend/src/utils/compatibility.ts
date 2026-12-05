import { BLOOD_GROUPS, type BloodGroup } from '../types';

/**
 * Red cell compatibility: recipient group -> donor groups.
 * Plasma and platelet rules differ, and the hospital must always cross-match.
 */
export const RED_CELL_DONORS: Record<BloodGroup, readonly BloodGroup[]> = {
  'O-': ['O-'],
  'O+': ['O+', 'O-'],
  'A-': ['A-', 'O-'],
  'A+': ['A+', 'A-', 'O+', 'O-'],
  'B-': ['B-', 'O-'],
  'B+': ['B+', 'B-', 'O+', 'O-'],
  'AB-': ['AB-', 'A-', 'B-', 'O-'],
  'AB+': BLOOD_GROUPS,
};
