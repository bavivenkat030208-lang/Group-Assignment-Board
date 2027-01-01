import { HashRouter, Navigate, Route, Routes } from 'react-router-dom';
import { useState } from 'react';
import { PhoneFrame } from './components/PhoneFrame';
import { RedirectIfAuthed, RequireAuth } from './components/AuthGate';
import { AppProvider } from './context/AppContext';
import { AddTaskScreen } from './screens/AddTaskScreen';
import { CalendarScreen } from './screens/CalendarScreen';
import { HomeDashboardScreen } from './screens/HomeDashboardScreen';
import { LoginScreen } from './screens/LoginScreen';
import { NotificationsScreen } from './screens/NotificationsScreen';
import { OnboardingScreen } from './screens/OnboardingScreen';
import { ProfileSettingsScreen } from './screens/ProfileSettingsScreen';
import { ProgressReportsScreen } from './screens/ProgressReportsScreen';
import { ProjectOverviewScreen } from './screens/ProjectOverviewScreen';
import { SignUpScreen } from './screens/SignUpScreen';
import { SplashScreen } from './screens/SplashScreen';
import { TaskBoardScreen } from './screens/TaskBoardScreen';
import { TaskDetailsScreen } from './screens/TaskDetailsScreen';
import { TeamMembersScreen } from './screens/TeamMembersScreen';

export default function App() {
  const [showAppIconModal, setShowAppIconModal] = useState(true);

  return (
    <AppProvider>
      {showAppIconModal && (
        <div
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-[#080d16]/80 p-6 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-labelledby="app-icon-modal-title"
        >
          <div className="w-full max-w-[340px] rounded-[32px] border border-outline-variant/70 bg-surface-container-low p-8 text-center shadow-2xl">
            <img
              src={`${import.meta.env.BASE_URL}icon.svg`}
              alt="TeamTask app icon"
              className="mx-auto h-28 w-28 rounded-[28px] shadow-lg"
            />
            <h2
              id="app-icon-modal-title"
              className="mt-6 font-display text-2xl font-bold text-on-surface"
            >
              TeamTask
            </h2>
            <p className="mt-2 text-sm leading-6 text-on-surface-variant">
              Smart Group Assignment Board for high-performing student teams.
            </p>
            <button
              type="button"
              onClick={() => setShowAppIconModal(false)}
              className="mt-7 w-full rounded-[16px] bg-primary px-5 py-3.5 text-sm font-semibold text-on-primary transition-opacity hover:opacity-90"
            >
              Continue
            </button>
          </div>
        </div>
      )}
      <HashRouter>
        <PhoneFrame>
          <Routes>
            {/* Screen 1: Splash Screen */}
            <Route path="/" element={<SplashScreen />} />
            {/* Screen 2: Welcome / Onboarding */}
            <Route path="/onboarding" element={<OnboardingScreen />} />
            {/* Screen 3: Login Screen */}
            <Route path="/login" element={<RedirectIfAuthed><LoginScreen /></RedirectIfAuthed>} />
            {/* Screen 4: Sign Up Screen */}
            <Route path="/signup" element={<RedirectIfAuthed><SignUpScreen /></RedirectIfAuthed>} />
            {/* Screen 5: Home Dashboard */}
            <Route path="/home" element={<RequireAuth><HomeDashboardScreen /></RequireAuth>} />
            {/* Screen 6: Project Overview */}
            <Route path="/projects" element={<RequireAuth><ProjectOverviewScreen /></RequireAuth>} />
            {/* Screen 7: Team Members */}
            <Route path="/members" element={<RequireAuth><TeamMembersScreen /></RequireAuth>} />
            {/* Screen 8: Task Board */}
            <Route path="/tasks" element={<RequireAuth><TaskBoardScreen /></RequireAuth>} />
            {/* Screen 9: Add / Edit New Task */}
            <Route path="/tasks/new" element={<RequireAuth><AddTaskScreen /></RequireAuth>} />
            {/* Screen 10: Task Details */}
            <Route path="/tasks/:id" element={<RequireAuth><TaskDetailsScreen /></RequireAuth>} />
            {/* Screen 11: Notifications */}
            <Route path="/notifications" element={<RequireAuth><NotificationsScreen /></RequireAuth>} />
            {/* Screen 12: Calendar */}
            <Route path="/calendar" element={<RequireAuth><CalendarScreen /></RequireAuth>} />
            {/* Screen 13: Progress & Reports */}
            <Route path="/reports" element={<RequireAuth><ProgressReportsScreen /></RequireAuth>} />
            {/* Screen 14: Profile & Settings */}
            <Route path="/profile" element={<RequireAuth><ProfileSettingsScreen /></RequireAuth>} />
            {/* Fallback */}
            <Route path="*" element={<Navigate to="/home" replace />} />
          </Routes>
        </PhoneFrame>
      </HashRouter>
    </AppProvider>
  );
}
