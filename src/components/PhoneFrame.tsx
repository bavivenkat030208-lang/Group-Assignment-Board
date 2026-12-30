import { useState, type ReactNode } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { BrandLogo, Icon } from './Icon';
import { Toast } from './Toast';

const SCREEN_DIRECTORY = [
  { num: 1, title: 'Splash Screen', path: '/', group: 'Auth' },
  { num: 2, title: 'Welcome / Onboarding', path: '/onboarding', group: 'Auth' },
  { num: 3, title: 'Login Screen', path: '/login', group: 'Auth' },
  { num: 4, title: 'Sign Up Screen', path: '/signup', group: 'Auth' },
  { num: 5, title: 'Home Dashboard', path: '/home', group: 'Core' },
  { num: 6, title: 'Project Overview', path: '/projects', group: 'Core' },
  { num: 7, title: 'Team Members', path: '/members', group: 'Core' },
  { num: 8, title: 'Task Board', path: '/tasks', group: 'Tasks' },
  { num: 9, title: 'Add New Task', path: '/tasks/new', group: 'Tasks' },
  { num: 10, title: 'Task Details', path: '/tasks/TASK-04', group: 'Tasks' },
  { num: 11, title: 'Notifications', path: '/notifications', group: 'More' },
  { num: 12, title: 'Calendar', path: '/calendar', group: 'More' },
  { num: 13, title: 'Progress & Reports', path: '/reports', group: 'More' },
  { num: 14, title: 'Profile & Settings', path: '/profile', group: 'More' },
];

export function PhoneFrame({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const { state, toggleTheme, resetDemoData } = useApp();
  const [showInspector, setShowInspector] = useState(true);

  const isActive = (target: string) => {
    if (target === '/tasks/TASK-04') {
      return pathname.startsWith('/tasks/') && pathname !== '/tasks/new';
    }
    return pathname === target;
  };

  const activeScreen = SCREEN_DIRECTORY.find((s) => isActive(s.path)) ?? SCREEN_DIRECTORY[4];

  return (
    <div className="min-h-[100dvh] w-full flex flex-col sm:flex-row sm:items-center sm:justify-center sm:gap-8 sm:p-6 bg-[var(--color-desktop-bg)] overflow-x-hidden">
      {/* Centered Mobile App Container */}
      <div className="relative w-full h-[100dvh] sm:w-[412px] sm:h-[852px] sm:max-h-[92vh] bg-background text-on-surface flex flex-col overflow-hidden sm:rounded-[34px] sm:border sm:border-outline-variant/80 sm:shadow-phone shrink-0">
        <Toast />
        {children}
      </div>

      {/* Desktop-only collapsible 14-Screen Switcher for presentation / review */}
      <aside className="hidden lg:flex flex-col w-[296px] max-h-[852px] shrink-0">
        <div className="rounded-[24px] bg-surface-container-low/95 border border-outline-variant/70 p-4 shadow-xl backdrop-blur-md flex flex-col max-h-[852px]">
          <div className="flex items-center justify-between gap-2 pb-3 border-b border-outline-variant/60">
            <div className="flex items-center gap-2.5 min-w-0">
              <BrandLogo size={34} />
              <div className="min-w-0">
                <p className="font-display font-bold text-sm leading-tight text-on-surface truncate">
                  TeamTask App
                </p>
                <p className="text-[11px] text-on-surface-variant truncate">
                  All 14 Screens • v2.4
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setShowInspector((v) => !v)}
              className="w-8 h-8 rounded-full bg-surface-container border border-outline-variant/60 flex items-center justify-center text-on-surface-variant hover:text-on-surface transition-colors"
              title={showInspector ? 'Collapse screen list' : 'Expand screen list'}
            >
              <Icon name={showInspector ? 'expand_less' : 'expand_more'} size={18} />
            </button>
          </div>

          {showInspector && (
            <>
              <div className="flex items-center justify-between py-2.5 text-[11px] text-on-surface-variant">
                <span>
                  Viewing <strong className="text-primary">#{activeScreen.num}</strong> {activeScreen.title}
                </span>
                <button
                  type="button"
                  onClick={toggleTheme}
                  className="flex items-center gap-1 px-2 py-1 rounded-full bg-surface-container hover:bg-surface-container-high border border-outline-variant/60 text-on-surface transition-colors"
                  title="Toggle Dark / Light Theme"
                >
                  <Icon name={state.theme === 'dark' ? 'light_mode' : 'dark_mode'} size={13} />
                  <span>{state.theme === 'dark' ? 'Light' : 'Dark'}</span>
                </button>
              </div>

              <div className="flex flex-col gap-1 overflow-y-auto no-scrollbar pr-0.5 max-h-[60vh]">
                {SCREEN_DIRECTORY.map((item) => {
                  const active = isActive(item.path);
                  return (
                    <button
                      key={item.num}
                      type="button"
                      onClick={() => navigate(item.path)}
                      className={`w-full flex items-center gap-2.5 px-2.5 py-2 rounded-[12px] text-left transition-all text-xs border ${
                        active
                          ? 'bg-primary-container border-primary/50 text-primary font-semibold'
                          : 'bg-transparent border-transparent text-on-surface-variant hover:bg-surface-container hover:text-on-surface'
                      }`}
                    >
                      <span
                        className={`w-6 h-6 rounded-[8px] flex items-center justify-center text-[11px] font-mono shrink-0 ${
                          active
                            ? 'bg-primary text-on-primary font-semibold'
                            : 'bg-surface-container-high text-on-surface-variant'
                        }`}
                      >
                        {item.num}
                      </span>
                      <span className="truncate flex-1">{item.title}</span>
                      <span className="text-[10px] opacity-65">{item.group}</span>
                    </button>
                  );
                })}
              </div>

              <div className="pt-3 mt-2 border-t border-outline-variant/60 flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={resetDemoData}
                  className="flex-1 flex items-center justify-center gap-1.5 py-2 px-3 rounded-[12px] bg-surface-container hover:bg-surface-container-high border border-outline-variant/60 text-[11px] font-semibold text-on-surface-variant hover:text-on-surface transition-colors"
                >
                  <Icon name="restart_alt" size={15} />
                  <span>Reset Demo Data</span>
                </button>
              </div>
            </>
          )}
        </div>
      </aside>
    </div>
  );
}
