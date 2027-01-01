import { useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { Icon } from '../components/Icon';
import { useApp } from '../context/AppContext';

export function SignUpScreen() {
  const navigate = useNavigate();
  const { signup } = useApp();
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [confirmationEmail, setConfirmationEmail] = useState('');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    if (!fullName.trim()) {
      setError('Please enter your full name.');
      return;
    }
    if (!email.trim() || !email.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }
    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }
    setError('');
    setSubmitting(true);
    const result = await signup(fullName, email, password);
    setSubmitting(false);
    if (result.error) {
      setError(result.error);
      return;
    }
    if (result.needsConfirmation) {
      setConfirmationEmail(email.trim());
      setPassword('');
      setConfirmPassword('');
      return;
    }
    navigate('/home', { replace: true });
  };

  if (confirmationEmail) {
    return (
      <div className="flex-1 flex flex-col justify-center bg-background px-6 py-8 animate-screen-enter">
        <div className="rounded-[24px] bg-surface-container-low border border-outline-variant/70 p-6 flex flex-col items-center text-center gap-3">
          <span className="w-14 h-14 rounded-full bg-primary/15 text-primary flex items-center justify-center">
            <Icon name="mark_email_read" size={28} />
          </span>
          <h1 className="font-display font-bold text-[24px] leading-[30px] text-on-surface text-balance">
            Check your email
          </h1>
          <p className="text-[14px] leading-[21px] text-on-surface-variant text-pretty">
            {'If '}
            <span className="font-semibold text-on-surface">{confirmationEmail}</span>
            {' can be registered, we sent a confirmation link to it. Open that link to activate your account, then sign in.'}
          </p>
          <button
            type="button"
            onClick={() => navigate('/login')}
            className="mt-2 w-full h-[50px] rounded-[14px] bg-primary hover:bg-primary/90 text-on-primary font-semibold text-[15px] flex items-center justify-center gap-2 transition-all"
          >
            <span>Go to Login</span>
            <Icon name="login" size={19} />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col justify-between bg-background px-5 pt-5 pb-6 overflow-y-auto no-scrollbar animate-screen-enter">
      {/* Top Bar */}
      <header className="flex items-center gap-3 pt-safe">
        <button
          type="button"
          onClick={() => navigate('/onboarding')}
          aria-label="Go back"
          className="w-10 h-10 rounded-full bg-surface-container border border-outline-variant/60 flex items-center justify-center text-on-surface hover:bg-surface-container-high transition-colors"
        >
          <Icon name="arrow_back" size={20} />
        </button>
        <span className="text-[14px] font-semibold text-on-surface-variant">
          Create Account
        </span>
      </header>

      {/* Main Content */}
      <div className="my-auto py-6">
        <p className="text-[12px] font-semibold tracking-[0.8px] uppercase text-tertiary">
          Join Your Team
        </p>
        <h1 className="mt-1.5 font-display font-bold text-[28px] leading-[34px] tracking-[-0.3px] text-on-surface">
          Get Started with TeamTask
        </h1>
        <p className="mt-2 text-[14px] leading-[21px] text-on-surface-variant">
          Set up your student profile to collaborate on group assignments.
        </p>

        <form
          onSubmit={handleSubmit}
          className="mt-6 rounded-[24px] bg-surface-container-low border border-outline-variant/70 p-5 flex flex-col gap-3.5"
        >
          <div>
            <label htmlFor="signup-name" className="block text-[13px] font-semibold text-on-surface mb-1.5">
              Full Name
            </label>
            <div className="relative">
              <Icon
                name="person"
                size={19}
                className="text-on-surface-variant absolute left-3.5 top-1/2 -translate-y-1/2"
              />
              <input
                id="signup-name"
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="e.g., Aarav Sharma"
                className="w-full h-[46px] pl-11 pr-4 rounded-[12px] bg-background border border-outline-variant/80 text-[14px] text-on-surface placeholder:text-outline focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
              />
            </div>
          </div>

          <div>
            <label htmlFor="signup-email" className="block text-[13px] font-semibold text-on-surface mb-1.5">
              Email
            </label>
            <div className="relative">
              <Icon
                name="mail"
                size={19}
                className="text-on-surface-variant absolute left-3.5 top-1/2 -translate-y-1/2"
              />
              <input
                id="signup-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="aarav.sharma@aids.edu"
                className="w-full h-[46px] pl-11 pr-4 rounded-[12px] bg-background border border-outline-variant/80 text-[14px] text-on-surface placeholder:text-outline focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
              />
            </div>
          </div>

          <div>
            <label htmlFor="signup-password" className="block text-[13px] font-semibold text-on-surface mb-1.5">
              Password
            </label>
            <div className="relative">
              <Icon
                name="lock"
                size={19}
                className="text-on-surface-variant absolute left-3.5 top-1/2 -translate-y-1/2"
              />
              <input
                id="signup-password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Create a strong password"
                className="w-full h-[46px] pl-11 pr-4 rounded-[12px] bg-background border border-outline-variant/80 text-[14px] text-on-surface placeholder:text-outline focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
              />
            </div>
          </div>

          <div>
            <label htmlFor="signup-confirm" className="block text-[13px] font-semibold text-on-surface mb-1.5">
              Confirm Password
            </label>
            <div className="relative">
              <Icon
                name="verified_user"
                size={19}
                className="text-on-surface-variant absolute left-3.5 top-1/2 -translate-y-1/2"
              />
              <input
                id="signup-confirm"
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Re-enter your password"
                className="w-full h-[46px] pl-11 pr-4 rounded-[12px] bg-background border border-outline-variant/80 text-[14px] text-on-surface placeholder:text-outline focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
              />
            </div>
          </div>

          {error && (
            <p
              role="alert"
              className="text-[12px] font-medium text-error bg-error-container/60 border border-error/40 rounded-[10px] px-3 py-2"
            >
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={submitting}
            aria-busy={submitting}
            className="mt-1 w-full h-[50px] rounded-[14px] bg-primary hover:bg-primary/90 active:scale-[0.99] disabled:opacity-70 disabled:cursor-wait text-on-primary font-semibold text-[15px] flex items-center justify-center gap-2 transition-all shadow-glow-primary"
          >
            <span>{submitting ? 'Creating account...' : 'Create Account'}</span>
            <Icon name="arrow_forward" size={19} />
          </button>
        </form>
      </div>

      {/* Footer */}
      <p className="text-center text-[13px] text-on-surface-variant pb-safe">
        Already have an account?{' '}
        <button
          type="button"
          onClick={() => navigate('/login')}
          className="font-semibold text-primary hover:underline"
        >
          Login
        </button>
      </p>
    </div>
  );
}
