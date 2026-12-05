export type KarachiZone = 'Central' | 'East' | 'Korangi' | 'Malir' | 'South' | 'West';

export const KARACHI_AREA_NAMES = [
  'Gulshan-e-Iqbal',
  'Gulistan-e-Jauhar',
  'North Nazimabad',
  'Federal B Area',
  'Saddar',
  'Clifton',
  'DHA',
  'Korangi',
  'Malir',
  'PECHS',
  'Nazimabad',
  'Lyari',
  'Orangi Town',
  'Shah Faisal Colony',
  'Bahria Town Karachi',
  'Scheme 33',
  'North Karachi',
  'Landhi',
] as const;

export type KarachiArea = (typeof KARACHI_AREA_NAMES)[number];

export interface KarachiNeighbourhood {
  id: string;
  name: KarachiArea;
  zone: KarachiZone;
}

export const KARACHI_NEIGHBOURHOODS: readonly KarachiNeighbourhood[] = [
  { id: 'gulshan-e-iqbal', name: 'Gulshan-e-Iqbal', zone: 'East' },
  { id: 'gulistan-e-jauhar', name: 'Gulistan-e-Jauhar', zone: 'East' },
  { id: 'north-nazimabad', name: 'North Nazimabad', zone: 'Central' },
  { id: 'federal-b-area', name: 'Federal B Area', zone: 'Central' },
  { id: 'saddar', name: 'Saddar', zone: 'South' },
  { id: 'clifton', name: 'Clifton', zone: 'South' },
  { id: 'dha', name: 'DHA', zone: 'South' },
  { id: 'korangi', name: 'Korangi', zone: 'Korangi' },
  { id: 'malir', name: 'Malir', zone: 'Malir' },
  { id: 'pechs', name: 'PECHS', zone: 'East' },
  { id: 'nazimabad', name: 'Nazimabad', zone: 'Central' },
  { id: 'lyari', name: 'Lyari', zone: 'South' },
  { id: 'orangi-town', name: 'Orangi Town', zone: 'West' },
  { id: 'shah-faisal-colony', name: 'Shah Faisal Colony', zone: 'Korangi' },
  { id: 'bahria-town-karachi', name: 'Bahria Town Karachi', zone: 'Malir' },
  { id: 'scheme-33', name: 'Scheme 33', zone: 'East' },
  { id: 'north-karachi', name: 'North Karachi', zone: 'Central' },
  { id: 'landhi', name: 'Landhi', zone: 'Korangi' },
] as const;
