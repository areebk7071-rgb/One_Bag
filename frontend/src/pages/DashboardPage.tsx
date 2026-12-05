import { useEffect, useState, type FormEvent } from 'react';
import { CheckCircle2, Clock, LogOut, MapPin, Phone, ShieldCheck } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { AreaSelector } from '../components/AreaSelector';
import { AvailabilityBadge } from '../components/AvailabilityBadge';
import { BloodGroupBadge } from '../components/BloodGroupBadge';
import { BloodGroupSelector } from '../components/BloodGroupSelector';
import { Button } from '../components/Button';
import { ConfirmDialog, type ConfirmRequest } from '../components/ConfirmDialog';
import { ErrorState } from '../components/ErrorState';
import { FormInput } from '../components/FormInput';
import { LoadingState } from '../components/LoadingState';
import { useAuth } from '../hooks/useAuth';
import { useDonorProfile } from '../hooks/useDonorProfile';
import { useToast } from '../hooks/useToast';
import type { BloodGroup, KarachiArea } from '../types';
import { formatRelativeConfirmation } from '../utils/time';
import { validatePakistaniPhone } from '../utils/validation';

export function DashboardPage() {
  const { user, logout } = useAuth();
  const {
    profile,
    loading,
    mutating,
    error,
    createProfile,
    saveProfile,
    setAvailabilityStatus,
    confirmNow,
  } = useDonorProfile();
  const { showToast } = useToast();
  const navigate = useNavigate();

  // Edit / Complete Profile form state
  const [fullName, setFullName] = useState('');
  const [bloodGroup, setBloodGroup] = useState<BloodGroup | null>(null);
  const [area, setArea] = useState<KarachiArea | ''>('');
  const [phone, setPhone] = useState('');
  const [contactConsent, setContactConsent] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  const [confirmRequest, setConfirmRequest] = useState<ConfirmRequest | null>(null);
  const askConfirm = (title: string, message: string, confirmLabel: string) =>
    new Promise<boolean>((resolve) =>
      setConfirmRequest({ title, message, confirmLabel, resolve }),
    );

  useEffect(() => {
    if (!profile) return;
    setFullName(profile.full_name);
    setBloodGroup(profile.blood_group);
    setArea(profile.area);
    setPhone(profile.phone);
    setContactConsent(profile.contact_consent);
  }, [profile]);

  const handleLogout = async () => {
    const res = await logout();
    if (res.ok) {
      showToast('Signed out successfully.', 'success');
      navigate('/');
    } else {
      showToast(res.error.message, 'error');
    }
  };

  const handleToggleAvailability = async () => {
    if (!profile) return;
    const nextAvailable = !profile.availability;

    if (!nextAvailable) {
      const confirmed = await askConfirm(
        'Pause your availability?',
        'You will be hidden from available donor searches until you turn this back on.',
        'Pause availability',
      );
      if (!confirmed) return;
    }

    const res = await setAvailabilityStatus(nextAvailable);
    if (res.ok) {
      showToast(
        nextAvailable
          ? 'You are now marked Available to Donate.'
          : 'Availability paused. You are now hidden from available donor searches.',
        'success',
      );
    } else {
      showToast(res.error.message, 'error');
    }
  };

  const handleConfirmNow = async () => {
    const res = await confirmNow();
    if (res.ok) {
      showToast('Availability confirmation timestamp refreshed!', 'success');
    } else {
      showToast(res.error.message, 'error');
    }
  };

  const handleSaveProfile = async (e: FormEvent) => {
    e.preventDefault();
    setFormError(null);

    if (fullName.trim().length < 2) {
      setFormError('Full name must be at least 2 characters.');
      return;
    }
    const phoneCheck = validatePakistaniPhone(phone);
    if (!phoneCheck.valid) {
      setFormError('Enter a valid Pakistani mobile number (e.g., 0300-1234567).');
      return;
    }
    if (!area) {
      setFormError('Please select your Karachi neighbourhood.');
      return;
    }

    if (!profile) {
      if (!bloodGroup) {
        setFormError('Please select your blood group.');
        return;
      }
      if (!contactConsent) {
        setFormError('Please check the contact consent box to publish your donor profile.');
        return;
      }

      const res = await createProfile({
        full_name: fullName.trim(),
        blood_group: bloodGroup,
        area,
        phone: phoneCheck.formatted,
        availability: true,
        contact_consent: contactConsent,
      });

      if (res.ok) {
        showToast('Donor profile published!', 'success');
      } else {
        setFormError(res.error.message);
      }
      return;
    }

    // Confirm critical consent revocation
    if (profile.contact_consent && !contactConsent) {
      const confirmed = await askConfirm(
        'Remove contact consent?',
        'Your profile will no longer appear in public donor search results.',
        'Remove consent',
      );
      if (!confirmed) {
        setContactConsent(true);
        return;
      }
    }

    const res = await saveProfile({
      full_name: fullName.trim(),
      area,
      phone: phoneCheck.formatted,
      contact_consent: contactConsent,
    });

    if (res.ok) {
      showToast('Donor profile updated.', 'success');
    } else {
      setFormError(res.error.message);
    }
  };

  if (loading) {
    return <LoadingState message="Loading your donor dashboard..." />;
  }

  const confirmation = profile ? formatRelativeConfirmation(profile.last_confirmed_at) : null;

  return (
    <div className="space-y-6">
      {/* Header Welcome Bar */}
      <section className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:flex-row sm:items-center">
        <div>
          <p className="text-xs font-semibold tracking-wide text-slate-500 uppercase">
            Donor Dashboard
          </p>
          <h1 className="mt-1 text-xl font-extrabold text-slate-900">
            Welcome, {profile ? profile.full_name : user?.email}
          </h1>
          <p className="mt-0.5 text-xs text-slate-500">{user?.email}</p>
        </div>

        <Button variant="outline" onClick={() => void handleLogout()}>
          <LogOut className="h-4 w-4" aria-hidden="true" />
          Logout
        </Button>
      </section>

      <ConfirmDialog request={confirmRequest} onClose={() => setConfirmRequest(null)} />

      {error && <ErrorState message={error.message} />}

      {profile?.availability && confirmation?.isStale && (
        <p role="status" className="rounded-2xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-950">
          Your last confirmation is over a week old. If you can still donate, tap{' '}
          <strong>Confirm My Availability</strong> so families know.
        </p>
      )}

      {/* Availability Control & Profile Overview */}
      {profile && confirmation && (
        <section className="grid grid-cols-1 gap-6 md:grid-cols-12">
          {/* Status & Quick Actions */}
          <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs md:col-span-5">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <BloodGroupBadge bloodGroup={profile.blood_group} size="md" />
                <div>
                  <p className="text-sm font-bold text-slate-900">{profile.full_name}</p>
                  <p className="flex items-center gap-1 text-xs text-slate-600">
                    <MapPin className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                    {profile.area}, Karachi
                  </p>
                </div>
              </div>
              <AvailabilityBadge available={profile.availability} />
            </div>

            <div className="space-y-2 rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-xs text-slate-700">
              <p className="flex items-center gap-2">
                <Phone className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                <span className="font-mono font-semibold text-slate-900">{profile.phone}</span>
              </p>
              <p className="flex items-center gap-2">
                <ShieldCheck className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                <span>
                  Public contact consent:{' '}
                  <strong className="font-semibold text-slate-900">
                    {profile.contact_consent ? 'Enabled' : 'Disabled (Hidden)'}
                  </strong>
                </span>
              </p>
              <p className="flex items-start gap-2">
                <Clock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-400" aria-hidden="true" />
                <span>
                  <strong className="font-semibold text-slate-900">{confirmation.label}</strong>
                  {confirmation.exactDate && (
                    <span className="block text-[11px] text-slate-500">
                      {confirmation.exactDate}
                    </span>
                  )}
                </span>
              </p>
            </div>

            {/* Prominent Availability Toggle */}
            <div className="space-y-2.5 pt-1">
              <button
                type="button"
                role="switch"
                aria-checked={profile.availability}
                disabled={mutating}
                onClick={() => void handleToggleAvailability()}
                className={`flex min-h-[48px] w-full items-center justify-between rounded-xl border px-4 py-3 text-sm font-bold transition-colors disabled:opacity-60 ${
                  profile.availability
                    ? 'border-green-300 bg-green-50 text-green-800 hover:bg-green-100'
                    : 'border-slate-300 bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                <span>Available to Donate</span>
                <span
                  className={`inline-flex h-6 w-11 items-center rounded-full p-0.5 transition-colors ${
                    profile.availability ? 'bg-green-700 justify-end' : 'bg-slate-400 justify-start'
                  }`}
                >
                  <span className="h-5 w-5 rounded-full bg-white shadow-xs" />
                </span>
              </button>

              {/* Separate Confirmation Action */}
              <Button
                variant="primary"
                fullWidth
                loading={mutating}
                onClick={() => void handleConfirmNow()}
              >
                <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                Confirm My Availability
              </Button>
            </div>
          </div>

          {/* Profile Management Form */}
          <form
            onSubmit={handleSaveProfile}
            className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs md:col-span-7"
          >
            <div>
              <h2 className="text-base font-bold text-slate-900">Edit Profile Details</h2>
              <p className="mt-0.5 text-xs text-slate-500">
                Keep your Karachi neighbourhood, phone number, and contact consent up to date.
              </p>
            </div>

            {formError && <ErrorState title="Validation error" message={formError} />}

            <FormInput
              id="dash-full-name"
              label="Full Name"
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
            />

            <AreaSelector
              id="dash-area"
              label="Karachi Neighbourhood"
              value={area}
              onChange={setArea}
              required
            />

            <FormInput
              id="dash-phone"
              type="tel"
              label="Mobile Number"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="0300-1234567"
            />

            <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-xs leading-relaxed text-slate-700">
              <input
                type="checkbox"
                checked={contactConsent}
                onChange={(e) => setContactConsent(e.target.checked)}
                className="mt-0.5 h-5 w-5 shrink-0 rounded border-slate-300 text-red-700 focus:ring-red-700"
              />
              <span>
                <strong className="font-semibold text-slate-900">Public Contact Consent:</strong>{' '}
                Display my name, blood group, Karachi area, and phone number in search results when
                available.
              </span>
            </label>

            <Button type="submit" variant="secondary" loading={mutating}>
              Save Profile Changes
            </Button>
          </form>
        </section>
      )}

      {/* Initial Profile Completion (if user authenticated without profile row yet) */}
      {!profile && !error && (
        <form
          onSubmit={handleSaveProfile}
          className="mx-auto max-w-xl space-y-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6"
        >
          <div>
            <h2 className="text-lg font-bold text-slate-900">Complete Your Donor Profile</h2>
            <p className="mt-1 text-xs text-slate-600">
              Your account is signed in. Add your Karachi donor details below to appear in donor
              discovery.
            </p>
          </div>

          {formError && <ErrorState title="Could not save profile" message={formError} />}

          <FormInput
            id="setup-full-name"
            label="Full Name"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="e.g., Areeb Siddiqui"
          />

          <BloodGroupSelector
            id="setup-blood-group"
            label="Blood Group"
            value={bloodGroup}
            onChange={setBloodGroup}
            required
          />

          <AreaSelector
            id="setup-area"
            label="Karachi Neighbourhood"
            value={area}
            onChange={setArea}
            required
          />

          <FormInput
            id="setup-phone"
            type="tel"
            label="Mobile Number"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="0300-1234567"
          />

          <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-xs leading-relaxed text-slate-700">
            <input
              type="checkbox"
              checked={contactConsent}
              onChange={(e) => setContactConsent(e.target.checked)}
              className="mt-0.5 h-5 w-5 shrink-0 rounded border-slate-300 text-red-700 focus:ring-red-700"
            />
            <span>
              <strong className="font-semibold text-slate-900">
                Explicit Contact Consent (Required):
              </strong>{' '}
              I consent to displaying my name, blood group, Karachi neighbourhood, and phone number
              to people searching for available donors.
            </span>
          </label>

          <Button type="submit" variant="primary" fullWidth loading={mutating}>
            Publish Donor Profile
          </Button>
        </form>
      )}
    </div>
  );
}
