import { useState, type FormEvent } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { AreaSelector } from '../components/AreaSelector';
import { BloodGroupBadge } from '../components/BloodGroupBadge';
import { BloodGroupSelector } from '../components/BloodGroupSelector';
import { Button } from '../components/Button';
import { ErrorState } from '../components/ErrorState';
import { FormInput } from '../components/FormInput';
import { useAuth } from '../hooks/useAuth';
import { useToast } from '../hooks/useToast';
import type { BloodGroup, KarachiArea } from '../types';
import { isValidEmail, validatePakistaniPhone } from '../utils/validation';

export function RegisterPage() {
  const { user, loading: authLoading, register } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [phone, setPhone] = useState('');
  const [bloodGroup, setBloodGroup] = useState<BloodGroup | null>(null);
  const [area, setArea] = useState<KarachiArea | ''>('');
  const [contactConsent, setContactConsent] = useState(false);

  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [needsConfirmation, setNeedsConfirmation] = useState(false);

  if (!authLoading && user && !submitting && !needsConfirmation) {
    return <Navigate to="/dashboard" replace />;
  }

  const validate = (): boolean => {
    const errors: Record<string, string> = {};

    if (fullName.trim().length < 2) {
      errors.fullName = 'Please enter your full name (at least 2 characters).';
    }
    if (!isValidEmail(email)) {
      errors.email = 'Please enter a valid email address.';
    }
    if (password.length < 6) {
      errors.password = 'Password must be at least 6 characters.';
    }
    const phoneCheck = validatePakistaniPhone(phone);
    if (!phoneCheck.valid) {
      errors.phone = 'Enter a valid Pakistani mobile number (e.g., 0300-1234567).';
    }
    if (!bloodGroup) {
      errors.bloodGroup = 'Please select your blood group.';
    }
    if (!area) {
      errors.area = 'Please select your Karachi neighbourhood.';
    }
    if (!contactConsent) {
      errors.contactConsent =
        'You must explicitly consent to share your contact details to be listed.';
    }

    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setFormError(null);

    if (!validate() || !bloodGroup || !area) {
      return;
    }

    const phoneCheck = validatePakistaniPhone(phone);

    setSubmitting(true);
    const res = await register({
      email: email.trim(),
      password,
      profile: {
        full_name: fullName.trim(),
        blood_group: bloodGroup,
        area,
        phone: phoneCheck.formatted,
        availability: true,
        contact_consent: contactConsent,
      },
    });
    setSubmitting(false);

    if (!res.ok) {
      setFormError(res.error.message);
      return;
    }

    if (res.data.needsEmailConfirmation) {
      setNeedsConfirmation(true);
      showToast('Account created! Please check your email to confirm.', 'success');
      return;
    }

    showToast('Donor profile registered successfully.', 'success');
    navigate('/dashboard', { replace: true });
  };

  if (needsConfirmation) {
    return (
      <div className="mx-auto max-w-lg rounded-2xl border border-green-200 bg-white p-6 shadow-xs">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-green-700" aria-hidden="true" />
          <div className="space-y-2">
            <h1 className="text-xl font-bold text-slate-900">Confirm your email address</h1>
            <p className="text-sm leading-relaxed text-slate-600">
              We sent a confirmation link to <strong>{email}</strong>. Once confirmed, log in to
              complete and publish your donor availability card.
            </p>
            <div className="pt-2">
              <Link
                to="/login"
                className="inline-flex min-h-[44px] items-center rounded-xl bg-red-700 px-4 py-2 text-sm font-semibold text-white hover:bg-red-800"
              >
                Go to Login
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-xl space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold tracking-tight text-slate-900">
          Become a Blood Donor
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Register your blood group and Karachi neighbourhood. You can pause availability or update
          your consent anytime from your dashboard.
        </p>
      </div>

      {formError && <ErrorState title="Registration failed" message={formError} />}

      <form
        onSubmit={handleSubmit}
        noValidate
        className="space-y-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6"
      >
        <FormInput
          id="register-full-name"
          label="Full Name"
          required
          autoComplete="name"
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
          placeholder="e.g., Areeb Siddiqui"
          error={fieldErrors.fullName}
        />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <FormInput
            id="register-email"
            type="email"
            label="Email Address"
            required
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="name@example.com"
            error={fieldErrors.email}
          />

          <FormInput
            id="register-password"
            type="password"
            label="Password"
            required
            autoComplete="new-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="At least 6 characters"
            error={fieldErrors.password}
          />
        </div>

        <FormInput
          id="register-phone"
          type="tel"
          label="Mobile Number (Pakistan)"
          required
          autoComplete="tel"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="0300-1234567"
          helperText="Format: 03XX-XXXXXXX or +923XXXXXXXXX"
          error={fieldErrors.phone}
        />

        <BloodGroupSelector
          id="register-blood-group"
          label="Blood Group"
          value={bloodGroup}
          onChange={setBloodGroup}
          required
          error={fieldErrors.bloodGroup}
        />

        <AreaSelector
          id="register-area"
          label="Karachi Neighbourhood"
          value={area}
          onChange={setArea}
          required
          error={fieldErrors.area}
        />

        <div aria-label="Preview of your public listing" className="rounded-xl border border-dashed border-slate-300 p-4">
          <p className="mb-3 text-sm font-semibold">How families will see you</p>
          <div className="flex items-center gap-3">
            {bloodGroup ? (
              <BloodGroupBadge bloodGroup={bloodGroup} />
            ) : (
              <span className="flex h-14 w-[52px] shrink-0 items-center justify-center rounded-t-lg rounded-b-2xl bg-slate-200 font-bold text-slate-500">
                ?
              </span>
            )}
            <div className="min-w-0 text-sm">
              <p className="truncate font-bold">{fullName.trim() || 'Your name'}</p>
              <p className="text-slate-600">{area || 'Your neighbourhood'}, Karachi</p>
              <p className="font-mono text-slate-600">{phone.trim() || '03XX-XXXXXXX'}</p>
            </div>
          </div>
        </div>

        {/* Unchecked-by-default Explicit Consent Checkbox */}
        <div className="space-y-1.5 rounded-xl border border-slate-200 bg-slate-50 p-4">
          <label className="flex cursor-pointer items-start gap-3 text-xs leading-relaxed text-slate-700 sm:text-sm">
            <input
              id="register-consent"
              type="checkbox"
              checked={contactConsent}
              onChange={(e) => setContactConsent(e.target.checked)}
              className="mt-0.5 h-5 w-5 shrink-0 rounded border-slate-300 text-red-700 focus:ring-red-700"
            />
            <span>
              <strong className="font-semibold text-slate-900">
                Explicit Contact Consent (Required):
              </strong>{' '}
              I understand and consent that my full name, blood group, Karachi neighbourhood, and
              phone number will be displayed to people searching OneBag while I am marked
              available.
            </span>
          </label>
          {fieldErrors.contactConsent && (
            <p role="alert" className="text-xs font-medium text-red-700">
              {fieldErrors.contactConsent}
            </p>
          )}
        </div>

        <Button type="submit" variant="primary" fullWidth loading={submitting}>
          Complete Donor Registration
        </Button>

        <p className="text-center text-xs text-slate-600">
          Already registered on OneBag?{' '}
          <Link to="/login" className="font-semibold text-red-700 hover:text-red-800">
            Log in to your dashboard
          </Link>
        </p>
      </form>
    </div>
  );
}
