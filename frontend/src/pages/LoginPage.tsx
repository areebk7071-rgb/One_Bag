import { useState, type FormEvent } from 'react';
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import { Button } from '../components/Button';
import { ErrorState } from '../components/ErrorState';
import { FormInput } from '../components/FormInput';
import { useAuth } from '../hooks/useAuth';
import { useToast } from '../hooks/useToast';
import { isValidEmail } from '../utils/validation';

interface LocationState {
  from?: string;
}

export function LoginPage() {
  const { user, loading: authLoading, login } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const location = useLocation();
  const redirectPath = (location.state as LocationState | null)?.from ?? '/dashboard';

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!authLoading && user && !submitting) {
    return <Navigate to={redirectPath} replace />;
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!isValidEmail(email)) {
      setError('Please enter a valid email address.');
      return;
    }
    if (!password) {
      setError('Please enter your password.');
      return;
    }

    setSubmitting(true);
    const res = await login(email.trim(), password);
    setSubmitting(false);

    if (!res.ok) {
      setError(res.error.message);
      return;
    }

    showToast('Welcome back!', 'success');
    navigate(redirectPath, { replace: true });
  };

  return (
    <div className="mx-auto max-w-md space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold tracking-tight text-slate-900">Donor Login</h1>
        <p className="mt-1 text-sm text-slate-600">
          Sign in to confirm your availability or update your Karachi neighbourhood.
        </p>
      </div>

      {error && <ErrorState title="Sign-in failed" message={error} />}

      <form
        onSubmit={handleSubmit}
        noValidate
        className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6"
      >
        <FormInput
          id="login-email"
          type="email"
          label="Email Address"
          required
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="name@example.com"
        />

        <FormInput
          id="login-password"
          type="password"
          label="Password"
          required
          autoComplete="current-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Enter your password"
        />

        <Button type="submit" variant="primary" fullWidth loading={submitting}>
          Login
        </Button>

        <p className="pt-1 text-center text-xs text-slate-600">
          New to OneBag?{' '}
          <Link to="/register" className="font-semibold text-red-700 hover:text-red-800">
            Register as a Donor
          </Link>
        </p>
      </form>
    </div>
  );
}
