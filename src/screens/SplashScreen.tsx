import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { BrandLogo } from '../components/Icon';

export function SplashScreen() {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = window.setTimeout(() => {
      navigate('/onboarding', { replace: true });
    }, 2400);
    return () => window.clearTimeout(timer);
  }, [navigate]);

  return (
    <div
      onClick={() => navigate('/onboarding')}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') navigate('/onboarding');
      }}
      className="splash-bg flex-1 flex flex-col items-center justify-between px-6 py-8 cursor-pointer select-none animate-fade-in"
    >
      {/* Top right version badge */}
      <div className="w-full flex justify-end pt-safe">
        <span className="px-3.5 py-1 rounded-full bg-surface-container-low border border-outline-variant/80 text-xs font-mono font-medium text-on-surface-variant">
          v2.4
        </span>
      </div>

      {/* Center hero */}
      <div className="flex flex-col items-center text-center">
        <BrandLogo size={96} glow />

        <h1 className="mt-7 font-display font-bold text-[36px] leading-[42px] tracking-[-0.5px] text-on-surface">
          TeamTask
        </h1>

        <p className="mt-3 max-w-[270px] text-[15px] leading-[22px] text-on-surface-variant">
          Smart Group Assignment Board for high-performing student teams.
        </p>

        {/* Syncing workspace pill */}
        <div className="mt-7 inline-flex items-center gap-2.5 px-4 py-2.5 rounded-full bg-surface-container-low/90 border border-outline-variant/70">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-primary animate-dot-1" />
            <span className="w-2.5 h-2.5 rounded-full bg-secondary animate-dot-2" />
            <span className="w-2.5 h-2.5 rounded-full bg-tertiary animate-dot-3" />
          </div>
          <span className="text-[13px] font-medium text-on-surface-variant">
            Syncing workspace...
          </span>
        </div>
      </div>

      {/* Bottom progress bar & edition caption */}
      <div className="w-full flex flex-col items-center gap-3 pb-safe">
        <div className="w-full max-w-[330px] h-1.5 rounded-full bg-surface-container-high overflow-hidden">
          <div
            className="h-full rounded-full animate-splash-progress"
            style={{
              background: 'linear-gradient(90deg, #19D3A2 0%, #5B8CFF 50%, #A78BFA 100%)',
            }}
          />
        </div>
        <p className="text-[12px] tracking-[0.2px] text-on-surface-variant">
          AI &amp; DS Appathon Edition
        </p>
      </div>
    </div>
  );
}
