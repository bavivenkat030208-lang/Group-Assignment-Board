import { useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { Icon } from '../components/Icon';
import { useApp } from '../context/AppContext';

export function LoginScreen() {
  const navigate = useNavigate();
  const { login, showToast } = useApp();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    if (!email.trim() || !email.includes('@')) {
      setError('Please enter a valid college email address.');
      return;
    }
    if (!password) {
      setError('Please enter your password.');
      return;
    }
    setError('');
    setSubmitting(true);
    const result = await login(email, password);
    setSubmitting(false);
    if (result.error) {
      setError(result.error);
      return;
    }
    navigate('/home', { replace: true });
  };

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
          TeamTask Account
        </span>
      </header>

      {/* Main Content */}
      <div className="my-auto py-8">
        <p className="text-[12px] font-semibold tracking-[0.8px] uppercase text-primary">
          Welcome Back
        </p>
        <h1 className="mt-1.5 font-display font-bold text-[29px] leading-[35px] tracking-[-0.3px] text-on-surface">
          Sign in to TeamTask
        </h1>
        <p className="mt-2 text-[14px] leading-[21px] text-on-surface-variant">
          Access your AI &amp; DS Team boards and upcoming assignment deadlines.
        </p>

        <form
          onSubmit={handleSubmit}
          className="mt-7 rounded-[24px] bg-surface-container-low border border-outline-variant/70 p-5 flex flex-col gap-4"
        >
          {/* Email */}
          <div>
            <label htmlFor="login-email" className="block text-[13px] font-semibold text-on-surface mb-2">
              College Email
            </label>
            <div className="relative">
              <Icon
                name="mail"
                size={19}
                className="text-on-surface-variant absolute left-3.5 top-1/2 -translate-y-1/2"
              />
              <input
                id="login-email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="aarav.sharma@aids.edu"
                className="w-full h-[48px] pl-11 pr-4 rounded-[12px] bg-background border border-outline-variant/80 text-[14px] text-on-surface placeholder:text-outline focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <label htmlFor="login-password" className="block text-[13px] font-semibold text-on-surface mb-2">
              Password
            </label>
            <div className="relative">
              <Icon
                name="lock"
                size={19}
                className="text-on-surface-variant absolute left-3.5 top-1/2 -translate-y-1/2"
              />
              <input
                id="login-password"
                type={showPassword ? 'text' : 'password'}
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="w-full h-[48px] pl-11 pr-11 rounded-[12px] bg-background border border-outline-variant/80 text-[14px] text-on-surface placeholder:text-outline focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
              />
              <button
                type="button"
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                onClick={() => setShowPassword((v) => !v)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-on-surface-variant hover:text-on-surface p-1"
              >
                <Icon name={showPassword ? 'visibility_off' : 'visibility'} size={19} />
              </button>
            </div>
          </div>

          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => showToast('Password reset link sent to your college email', 'secondary')}
              className="text-[13px] font-semibold text-secondary hover:text-secondary/80 transition-colors"
            >
              Forgot password?
            </button>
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
            className="w-full h-[50px] rounded-[14px] bg-primary hover:bg-primary/90 active:scale-[0.99] disabled:opacity-70 disabled:cursor-wait text-on-primary font-semibold text-[15px] flex items-center justify-center gap-2 transition-all shadow-glow-primary"
          >
            <span>{submitting ? 'Signing in...' : 'Login'}</span>
            <Icon name="login" size={19} />
          </button>
        </form>
      </div>

      {/* Footer */}
      <p className="text-center text-[13px] text-on-surface-variant pb-safe">
        New to TeamTask?{' '}
        <button
          type="button"
          onClick={() => navigate('/signup')}
          className="font-semibold text-primary hover:underline"
        >
          Create account
        </button>
      </p>
    </div>
  );
}
