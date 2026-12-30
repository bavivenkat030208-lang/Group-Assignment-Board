import { useApp } from '../context/AppContext';
import { Icon } from './Icon';

export function Toast() {
  const { toast } = useApp();
  if (!toast) return null;

  const toneStyles = {
    primary: 'bg-primary-container border-primary/50 text-on-primary-container',
    secondary: 'bg-secondary-container border-secondary/50 text-on-secondary-container',
    tertiary: 'bg-tertiary-container border-tertiary/50 text-on-tertiary-container',
    error: 'bg-error-container border-error/50 text-on-error-container',
  }[toast.tone];

  const iconName = {
    primary: 'check_circle',
    secondary: 'info',
    tertiary: 'sync',
    error: 'delete',
  }[toast.tone];

  return (
    <div className="pointer-events-none absolute top-4 inset-x-4 z-50 flex justify-center animate-slide-up">
      <div
        className={`flex items-center gap-2 px-4 py-2.5 rounded-full border shadow-lg text-xs font-semibold backdrop-blur-md ${toneStyles}`}
      >
        <Icon name={iconName} size={16} />
        <span>{toast.text}</span>
      </div>
    </div>
  );
}
