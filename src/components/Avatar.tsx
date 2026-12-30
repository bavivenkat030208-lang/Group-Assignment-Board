import type { AccentTone } from '../types';

interface AvatarProps {
  initials: string;
  tone?: AccentTone | 'gradient';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}

const SIZE_MAP = {
  sm: 'w-9 h-9 text-xs',
  md: 'w-11 h-11 text-sm',
  lg: 'w-12 h-12 text-[15px]',
  xl: 'w-14 h-14 text-lg',
};

const TONE_MAP: Record<AccentTone | 'gradient', string> = {
  gradient: 'bg-gradient-to-br from-primary via-secondary to-tertiary text-[#04241B] font-bold',
  primary: 'bg-primary-container text-primary border border-primary/50 font-semibold',
  secondary: 'bg-secondary-container text-secondary border border-secondary/50 font-semibold',
  tertiary: 'bg-tertiary-container text-tertiary border border-tertiary/50 font-semibold',
  neutral: 'bg-surface-high text-on-surface border border-outline-variant font-semibold',
};

export function Avatar({ initials, tone = 'primary', size = 'md', className = '' }: AvatarProps) {
  return (
    <div
      className={`rounded-full flex items-center justify-center shrink-0 font-display tracking-tight select-none ${SIZE_MAP[size]} ${TONE_MAP[tone]} ${className}`}
    >
      {initials}
    </div>
  );
}
