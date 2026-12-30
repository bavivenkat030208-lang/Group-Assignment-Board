import { useLocation, useNavigate } from 'react-router-dom';
import { Icon } from './Icon';

interface NavTab {
  key: 'home' | 'projects' | 'tasks' | 'calendar' | 'profile';
  label: string;
  icon: string;
  path: string;
  match: (pathname: string) => boolean;
}

const TABS: NavTab[] = [
  {
    key: 'home',
    label: 'Home',
    icon: 'home',
    path: '/home',
    match: (p) => p === '/home' || p === '/notifications',
  },
  {
    key: 'projects',
    label: 'Projects',
    icon: 'folder',
    path: '/projects',
    match: (p) => p === '/projects' || p === '/members' || p === '/reports',
  },
  {
    key: 'tasks',
    label: 'Tasks',
    icon: 'view_kanban',
    path: '/tasks',
    match: (p) => p.startsWith('/tasks'),
  },
  {
    key: 'calendar',
    label: 'Calendar',
    icon: 'calendar_month',
    path: '/calendar',
    match: (p) => p === '/calendar',
  },
  {
    key: 'profile',
    label: 'Profile',
    icon: 'person',
    path: '/profile',
    match: (p) => p === '/profile',
  },
];

export function BottomNav() {
  const { pathname } = useLocation();
  const navigate = useNavigate();

  return (
    <nav
      aria-label="Primary Navigation"
      className="shrink-0 w-full border-t border-outline-variant/70 backdrop-blur-md pb-safe"
      style={{ backgroundColor: 'var(--color-bottom-nav-bg)' }}
    >
      <div className="grid grid-cols-5 gap-1 px-2 pt-2 pb-1.5">
        {TABS.map((tab) => {
          const active = tab.match(pathname);
          return (
            <button
              key={tab.key}
              type="button"
              onClick={() => navigate(tab.path)}
              className={`flex flex-col items-center justify-center gap-0.5 py-1.5 px-1 rounded-[14px] transition-all duration-150 ${
                active
                  ? 'bg-primary-container text-primary'
                  : 'text-on-surface-variant hover:text-on-surface hover:bg-surface-high/40'
              }`}
            >
              <Icon name={tab.icon} size={21} filled={active && tab.key === 'calendar'} />
              <span className={`text-[11px] leading-tight tracking-tight ${active ? 'font-semibold' : 'font-medium'}`}>
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
