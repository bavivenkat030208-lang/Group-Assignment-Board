import type { ReactNode } from 'react';
import { Navigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';

function AuthLoading() {
  return (
    <div
      role="status"
      className="flex-1 flex flex-col items-center justify-center gap-3 bg-background text-on-surface-variant"
    >
      <span className="w-8 h-8 rounded-full border-2 border-outline-variant border-t-primary animate-spin" />
      <span className="text-[13px]">Checking your session...</span>
    </div>
  );
}

export function RequireAuth({ children }: { children: ReactNode }) {
  const { session, authReady } = useApp();
  if (!authReady) return <AuthLoading />;
  if (!session) return <Navigate to="/login" replace />;
  return <>{children}</>;
}

export function RedirectIfAuthed({ children }: { children: ReactNode }) {
  const { session, authReady } = useApp();
  if (!authReady) return <AuthLoading />;
  if (session) return <Navigate to="/home" replace />;
  return <>{children}</>;
}
