import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import type { AccentTone, AppState, Member, Task, TaskStatus, UserProfile } from '../types';
import { SEED_STATE, getInitials, getShortName } from '../data/seed';
import type { AuthError, Session } from '@supabase/supabase-js';
import { getAuthRedirectUrl, supabase } from '../lib/supabase';

export interface AuthResult {
  error?: string;
  needsConfirmation?: boolean;
}

const AUTH_NOT_CONFIGURED = 'Sign-in is unavailable because authentication is not configured.';

function describeAuthError(error: AuthError, action: 'login' | 'signup'): string {
  console.error(`[auth] ${action} failed`, error.code, error.status);
  if (error.status === 429 || error.code === 'over_request_rate_limit' || error.code === 'over_email_send_rate_limit') {
    return 'Too many attempts. Please wait a moment and try again.';
  }
  if (error.code === 'email_not_confirmed') {
    return 'Please confirm your email first. Check your inbox for the confirmation link.';
  }
  if (error.code === 'invalid_credentials' || error.code === 'user_not_found') {
    return 'Invalid email or password.';
  }
  if (error.code === 'weak_password') {
    return 'That password is too weak. Use at least 6 characters with a mix of letters and numbers.';
  }
  if (error.code === 'email_address_invalid') {
    return 'Please enter a valid email address.';
  }
  if (error.code === 'signup_disabled' || error.code === 'email_provider_disabled') {
    return 'New sign-ups are currently disabled.';
  }
  return action === 'login'
    ? 'Something went wrong while signing in. Please try again.'
    : 'Something went wrong while creating your account. Please try again.';
}

function isAuthCallbackUrl() {
  const params = new URLSearchParams(window.location.search);
  return (
    window.location.pathname.startsWith('/auth/callback') ||
    params.has('code') ||
    params.has('error_description')
  );
}

const STORAGE_KEY = 'teamtask_app_state_v24';

interface ToastMessage {
  id: number;
  text: string;
  tone: 'primary' | 'secondary' | 'tertiary' | 'error';
}

interface AppContextValue {
  state: AppState;
  toast: ToastMessage | null;
  showToast: (text: string, tone?: ToastMessage['tone']) => void;
  session: Session | null;
  authReady: boolean;
  login: (email: string, password: string) => Promise<AuthResult>;
  signup: (name: string, email: string, password: string) => Promise<AuthResult>;
  logout: () => Promise<void>;
  toggleTheme: () => void;
  toggleNotifications: () => void;
  setActiveProject: (projectId: string) => void;
  addTask: (input: Omit<Task, 'id'>) => Task;
  updateTask: (taskId: string, patch: Partial<Omit<Task, 'id'>>) => void;
  updateTaskStatus: (taskId: string, status: TaskStatus) => void;
  deleteTask: (taskId: string) => void;
  addMember: (input: { name: string; role: string; email: string; tone?: AccentTone }) => Member;
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;
  updateProfile: (patch: Partial<UserProfile>) => void;
  resetDemoData: () => void;
  getMemberById: (id: string) => Member | undefined;
}

const AppContext = createContext<AppContextValue | null>(null);

function loadState(): AppState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return SEED_STATE;
    const parsed = JSON.parse(raw) as AppState;
    if (!parsed || !Array.isArray(parsed.tasks) || !Array.isArray(parsed.members)) {
      return SEED_STATE;
    }
    return parsed;
  } catch {
    return SEED_STATE;
  }
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AppState>(loadState);
  const [toast, setToast] = useState<ToastMessage | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [authReady, setAuthReady] = useState(false);

  useEffect(() => {
    if (!supabase) {
      setAuthReady(true);
      return;
    }

    const applySession = (next: Session | null) => {
      setSession(next);
      setState((prev) => {
        if (!next) return { ...prev, isAuthenticated: false };
        const authUser = next.user;
        const metaName = typeof authUser.user_metadata?.full_name === 'string'
          ? authUser.user_metadata.full_name.trim()
          : '';
        const name = metaName || prev.user.name;
        return {
          ...prev,
          isAuthenticated: true,
          user: {
            ...prev.user,
            name,
            email: authUser.email ?? prev.user.email,
            initials: getInitials(name),
          },
        };
      });
    };

    let active = true;
    supabase.auth.getSession().then(({ data }) => {
      if (!active) return;
      applySession(data.session);
      setAuthReady(true);
      if (isAuthCallbackUrl()) {
        // Drop the one-time code from the URL and land on the hash route.
        window.location.replace(`${window.location.origin}/#/${data.session ? 'home' : 'login'}`);
      }
    });

    const { data: listener } = supabase.auth.onAuthStateChange((event, next) => {
      if (event === 'TOKEN_REFRESHED') {
        setSession(next);
        return;
      }
      applySession(next);
    });

    return () => {
      active = false;
      listener.subscription.unsubscribe();
    };
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }, [state]);

  useEffect(() => {
    const root = document.documentElement;
    if (state.theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute('content', state.theme === 'dark' ? '#101827' : '#F4F7FB');
    }
  }, [state.theme]);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 2600);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const showToast = (text: string, tone: ToastMessage['tone'] = 'primary') => {
    setToast({ id: Date.now(), text, tone });
  };

  const login = async (email: string, password: string): Promise<AuthResult> => {
    if (!supabase) return { error: AUTH_NOT_CONFIGURED };
    try {
      const { error } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
      if (error) return { error: describeAuthError(error, 'login') };
    } catch (err) {
      console.error('[auth] login request failed', err);
      return { error: 'Could not reach the sign-in service. Check your connection and try again.' };
    }
    showToast('Welcome back to TeamTask!', 'primary');
    return {};
  };

  const signup = async (name: string, email: string, password: string): Promise<AuthResult> => {
    if (!supabase) return { error: AUTH_NOT_CONFIGURED };
    const cleanName = name.trim();
    try {
      const { data, error } = await supabase.auth.signUp({
        email: email.trim(),
        password,
        options: {
          emailRedirectTo: getAuthRedirectUrl(),
          data: { full_name: cleanName },
        },
      });
      if (error) {
        if (error.code === 'user_already_exists' || error.code === 'email_exists') {
          return { needsConfirmation: true };
        }
        return { error: describeAuthError(error, 'signup') };
      }
      if (!data.session) return { needsConfirmation: true };
    } catch (err) {
      console.error('[auth] signup request failed', err);
      return { error: 'Could not reach the sign-up service. Check your connection and try again.' };
    }
    showToast(`Account created for ${cleanName}`, 'primary');
    return {};
  };

  const logout = async () => {
    if (supabase) {
      const { error } = await supabase.auth.signOut();
      if (error) {
        console.error('[auth] sign out failed', error.code);
        showToast('Could not sign out. Please try again.', 'error');
        return;
      }
    }
    showToast('Signed out successfully', 'secondary');
  };

  const toggleTheme = () => {
    setState((prev) => {
      const next = prev.theme === 'dark' ? 'light' : 'dark';
      return { ...prev, theme: next };
    });
  };

  const toggleNotifications = () => {
    setState((prev) => {
      const next = !prev.notificationsEnabled;
      return { ...prev, notificationsEnabled: next };
    });
  };

  const setActiveProject = (projectId: string) => {
    setState((prev) => ({ ...prev, activeProjectId: projectId }));
  };

  const getMemberById = (id: string) => state.members.find((m) => m.id === id);

  const addTask = (input: Omit<Task, 'id'>): Task => {
    const maxNum = state.tasks.reduce((max, t) => {
      const n = parseInt(t.id.replace(/\D+/g, ''), 10);
      return Number.isFinite(n) && n > max ? n : max;
    }, 0);
    const nextTask: Task = {
      ...input,
      id: `TASK-${String(maxNum + 1).padStart(2, '0')}`,
    };

    setState((prev) => {
      const assignee = prev.members.find((m) => m.id === input.assigneeId);
      const actor = assignee ? assignee.name : prev.user.name;
      return {
        ...prev,
        tasks: [nextTask, ...prev.tasks],
        activities: [
          {
            id: `act-${Date.now()}`,
            actor,
            action: 'was assigned',
            target: nextTask.title,
            timeAgo: 'Just now',
            tone: 'secondary',
            icon: 'add_task',
            taskId: nextTask.id,
          },
          ...prev.activities.slice(0, 9),
        ],
        notifications: prev.notificationsEnabled
          ? [
              {
                id: `notif-${Date.now()}`,
                type: 'assigned',
                title: 'New Task Assigned',
                message: `${actor} was assigned ${nextTask.title} in College Assignment.`,
                highlight: nextTask.title,
                timeAgo: 'Just now',
                unread: true,
                tone: 'secondary',
                icon: 'assignment_ind',
                taskId: nextTask.id,
              },
              ...prev.notifications,
            ]
          : prev.notifications,
      };
    });
    showToast(`${nextTask.id} added to board`, 'primary');
    return nextTask;
  };

  const updateTask = (taskId: string, patch: Partial<Omit<Task, 'id'>>) => {
    setState((prev) => {
      const existing = prev.tasks.find((t) => t.id === taskId);
      if (!existing) return prev;
      const updated = { ...existing, ...patch };
      const assignee = prev.members.find((m) => m.id === updated.assigneeId);
      return {
        ...prev,
        tasks: prev.tasks.map((t) => (t.id === taskId ? updated : t)),
        activities: [
          {
            id: `act-${Date.now()}`,
            actor: assignee ? assignee.name : prev.user.name,
            action: 'updated',
            target: updated.title,
            timeAgo: 'Just now',
            tone: updated.status === 'done' ? 'primary' : updated.status === 'doing' ? 'tertiary' : 'secondary',
            icon: updated.status === 'done' ? 'task_alt' : 'edit_note',
            taskId: updated.id,
          },
          ...prev.activities.slice(0, 9),
        ],
      };
    });
    showToast('Task updated successfully', 'primary');
  };

  const updateTaskStatus = (taskId: string, status: TaskStatus) => {
    setState((prev) => {
      const existing = prev.tasks.find((t) => t.id === taskId);
      if (!existing) return prev;
      const statusLabel = status === 'done' ? 'Done' : status === 'doing' ? 'Doing' : 'To Do';
      const tone = status === 'done' ? 'primary' : status === 'doing' ? 'tertiary' : 'secondary';
      return {
        ...prev,
        tasks: prev.tasks.map((t) => (t.id === taskId ? { ...t, status } : t)),
        activities: [
          {
            id: `act-${Date.now()}`,
            actor: prev.user.name,
            action: status === 'done' ? 'completed' : `moved to ${statusLabel}`,
            target: existing.title,
            timeAgo: 'Just now',
            tone,
            icon: status === 'done' ? 'task_alt' : 'sync',
            taskId,
          },
          ...prev.activities.slice(0, 9),
        ],
        notifications: prev.notificationsEnabled && status === 'done'
          ? [
              {
                id: `notif-${Date.now()}`,
                type: 'completed',
                title: 'Task Completed',
                message: `${prev.user.name} marked ${existing.title} as Done.`,
                highlight: existing.title,
                timeAgo: 'Just now',
                unread: true,
                tone: 'primary',
                icon: 'task_alt',
                taskId,
              },
              ...prev.notifications,
            ]
          : prev.notifications,
      };
    });
    const label = status === 'done' ? 'Done' : status === 'doing' ? 'Doing' : 'To Do';
    showToast(`Status updated to ${label}`, status === 'done' ? 'primary' : status === 'doing' ? 'tertiary' : 'secondary');
  };

  const deleteTask = (taskId: string) => {
    setState((prev) => ({
      ...prev,
      tasks: prev.tasks.filter((t) => t.id !== taskId),
      notifications: prev.notifications.filter((n) => n.taskId !== taskId),
    }));
    showToast('Task removed from board', 'error');
  };

  const addMember = (input: { name: string; role: string; email: string; tone?: AccentTone }): Member => {
    const tones: AccentTone[] = ['primary', 'secondary', 'tertiary', 'neutral'];
    const member: Member = {
      id: `m-${Date.now()}`,
      name: input.name.trim(),
      shortName: getShortName(input.name),
      initials: getInitials(input.name),
      role: input.role.trim() || 'Team Member',
      shortRole: input.role.trim().split('•')[0].trim().slice(0, 12) || 'Member',
      email: input.email.trim(),
      tone: input.tone ?? tones[state.members.length % tones.length],
    };
    setState((prev) => ({
      ...prev,
      members: [...prev.members, member],
      activities: [
        {
          id: `act-${Date.now()}`,
          actor: member.name,
          action: 'joined the team',
          target: 'AI & DS Team',
          timeAgo: 'Just now',
          tone: 'primary',
          icon: 'group_add',
        },
        ...prev.activities.slice(0, 9),
      ],
    }));
    showToast(`${member.name} added to AI & DS Team`, 'primary');
    return member;
  };

  const markNotificationRead = (id: string) => {
    setState((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) => (n.id === id ? { ...n, unread: false } : n)),
    }));
  };

  const markAllNotificationsRead = () => {
    setState((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) => ({ ...n, unread: false })),
    }));
    showToast('All notifications marked read', 'primary');
  };

  const updateProfile = (patch: Partial<UserProfile>) => {
    if (supabase && session && patch.name && patch.name !== state.user.name) {
      supabase.auth.updateUser({ data: { full_name: patch.name } }).then(({ error }) => {
        if (error) {
          console.error('[auth] profile name sync failed', error.code);
          showToast('Name saved on this device but not synced to your account', 'error');
        }
      });
    }
    setState((prev) => {
      const nextName = patch.name ?? prev.user.name;
      return {
        ...prev,
        user: {
          ...prev.user,
          ...patch,
          initials: getInitials(nextName),
        },
      };
    });
    showToast('Profile saved', 'primary');
  };

  const resetDemoData = () => {
    localStorage.removeItem(STORAGE_KEY);
    setState(SEED_STATE);
    showToast('Demo workspace restored', 'secondary');
  };

  return (
    <AppContext.Provider
      value={{
        state,
        toast,
        showToast,
        session,
        authReady,
        login,
        signup,
        logout,
        toggleTheme,
        toggleNotifications,
        setActiveProject,
        addTask,
        updateTask,
        updateTaskStatus,
        deleteTask,
        addMember,
        markNotificationRead,
        markAllNotificationsRead,
        updateProfile,
        resetDemoData,
        getMemberById,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
