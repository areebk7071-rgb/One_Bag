-- OneBag Demo Seed Data (Fictional / Non-Dialable Test Records Only)
-- Idempotent: safely replaces existing demo records without touching real user rows.

DELETE FROM public.donors WHERE is_demo = true;

INSERT INTO public.donors (
  user_id,
  full_name,
  blood_group,
  phone,
  area,
  availability,
  contact_consent,
  is_demo,
  last_confirmed_at
) VALUES
  (NULL, '[Demo] Hamza Siddiqui',   'O+',  '0300-0000001', 'Gulshan-e-Iqbal',   true,  true,  true, now() - interval '15 minutes'),
  (NULL, '[Demo] Ayesha Tariq',     'A+',  '0300-0000002', 'DHA',               true,  true,  true, now() - interval '45 minutes'),
  (NULL, '[Demo] Bilal Qureshi',    'B+',  '0300-0000003', 'North Nazimabad',   true,  true,  true, now() - interval '2 hours'),
  (NULL, '[Demo] Fatima Noor',      'O-',  '0300-0000004', 'Clifton',           true,  true,  true, now() - interval '4 hours'),
  (NULL, '[Demo] Saad Farooq',      'AB+', '0300-0000005', 'Gulistan-e-Jauhar', true,  true,  true, now() - interval '8 hours'),
  (NULL, '[Demo] Usman Raza',       'A-',  '0300-0000006', 'PECHS',             true,  true,  true, now() - interval '1 day'),
  (NULL, '[Demo] Sana Khalid',      'B-',  '0300-0000007', 'Federal B Area',    true,  true,  true, now() - interval '2 days'),
  (NULL, '[Demo] Daniyal Memon',    'O+',  '0300-0000008', 'Saddar',            true,  true,  true, now() - interval '3 days'),
  (NULL, '[Demo] Maham Imran',      'AB-', '0300-0000009', 'Malir',             true,  true,  true, now() - interval '5 days'),
  (NULL, '[Demo] Taha Javed',       'B+',  '0300-0000010', 'Korangi',           true,  true,  true, now() - interval '12 hours'),
  (NULL, '[Demo] Hira Yousuf',      'A+',  '0300-0000011', 'Nazimabad',         true,  true,  true, now() - interval '6 hours'),
  -- Unavailable demo records (must be excluded when p_only_available = true)
  (NULL, '[Demo] Farhan Sheikh',    'O+',  '0300-0000012', 'Scheme 33',         false, true,  true, now() - interval '4 days'),
  (NULL, '[Demo] Omar Lakhani',     'A-',  '0300-0000013', 'DHA',               false, true,  true, now() - interval '7 days'),
  -- Unconsented demo records (must ALWAYS be excluded from public search)
  (NULL, '[Demo] Zainab Hussain',   'O-',  '0300-0000014', 'Clifton',           true,  false, true, now() - interval '30 minutes'),
  (NULL, '[Demo] Kamran Baig',      'B-',  '0300-0000015', 'Gulshan-e-Iqbal',   true,  false, true, now() - interval '2 hours');
