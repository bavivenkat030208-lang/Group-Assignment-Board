import { useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { Avatar } from '../components/Avatar';
import { BottomNav } from '../components/BottomNav';
import { Icon } from '../components/Icon';
import { useApp } from '../context/AppContext';

export function ProfileSettingsScreen() {
  const navigate = useNavigate();
  const { state, toggleTheme, toggleNotifications, updateProfile, logout } = useApp();

  const [showEditModal, setShowEditModal] = useState(false);
  const [showAccountInfo, setShowAccountInfo] = useState(false);
  const [editName, setEditName] = useState(state.user.name);
  const [editEmail, setEditEmail] = useState(state.user.email);
  const [editRole, setEditRole] = useState(state.user.roleBadge);

  const handleSaveProfile = (e: FormEvent) => {
    e.preventDefault();
    updateProfile({
      name: editName.trim() || state.user.name,
      roleBadge: editRole.trim() || state.user.roleBadge,
    });
    setShowEditModal(false);
  };

  return (
    <div className="flex-1 flex flex-col bg-background overflow-hidden relative">
      <div className="flex-1 flex flex-col justify-between overflow-y-auto no-scrollbar px-4 pt-5 pb-6 animate-screen-enter">
        <div>
          {/* Header */}
          <header className="flex items-start justify-between gap-3 pt-safe">
            <div>
              <h1 className="font-display font-bold text-[22px] leading-[28px] text-on-surface">
                Profile &amp; Settings
              </h1>
              <p className="text-[12.5px] text-on-surface-variant">
                Account &amp; Preferences
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                setEditName(state.user.name);
                setEditEmail(state.user.email);
                setEditRole(state.user.roleBadge);
                setShowEditModal(true);
              }}
              className="mt-0.5 px-3.5 py-1.5 rounded-full bg-secondary-container hover:bg-secondary-container/80 text-on-secondary-container text-[12px] font-semibold transition-colors"
            >
              Edit Profile
            </button>
          </header>

          {/* Profile Hero Card */}
          <section className="mt-5 rounded-[22px] bg-surface-container-low border border-outline-variant/80 p-5 flex items-center gap-4">
            <Avatar initials={state.user.initials} tone="gradient" size="xl" />
            <div className="min-w-0">
              <h2 className="font-display font-bold text-[21px] leading-[26px] text-on-surface truncate">
                {state.user.name}
              </h2>
              <p className="text-[13px] text-on-surface-variant truncate">
                {state.user.email}
              </p>
              <span className="mt-2 inline-block px-3 py-0.5 rounded-full bg-primary-container text-primary text-[11.5px] font-semibold">
                {state.user.roleBadge}
              </span>
            </div>
          </section>

          {/* Settings Card */}
          <section className="mt-4 rounded-[22px] bg-surface-container-low border border-outline-variant/80 overflow-hidden divide-y divide-outline-variant/60">
            {/* Account Info */}
            <div>
              <button
                type="button"
                onClick={() => setShowAccountInfo((v) => !v)}
                className="w-full px-4 py-4 flex items-center gap-3.5 text-left hover:bg-surface-container/60 transition-colors"
              >
                <Icon name="badge" size={22} className="text-secondary" />
                <div className="min-w-0 flex-1">
                  <p className="text-[14.5px] font-semibold text-on-surface">
                    Account Information
                  </p>
                  <p className="text-[12px] text-on-surface-variant truncate">
                    {state.user.accountMeta}
                  </p>
                </div>
                <Icon
                  name={showAccountInfo ? 'expand_more' : 'chevron_right'}
                  size={20}
                  className="text-on-surface-variant"
                />
              </button>
              {showAccountInfo && (
                <div className="px-4 pb-4 pl-[54px] text-[12.5px] text-on-surface-variant space-y-1 animate-fade-in">
                  <p>
                    <strong className="text-on-surface">Department:</strong> {state.user.department}
                  </p>
                  <p>
                    <strong className="text-on-surface">Term:</strong> {state.user.semester}
                  </p>
                  <p>
                    <strong className="text-on-surface">Team:</strong> AI &amp; DS Team ({state.members.length} members)
                  </p>
                </div>
              )}
            </div>

            {/* Dark / Light Theme Toggle */}
            <div className="px-4 py-4 flex items-center gap-3.5">
              <Icon
                name={state.theme === 'dark' ? 'dark_mode' : 'light_mode'}
                size={22}
                className="text-tertiary"
              />
              <div className="min-w-0 flex-1">
                <p className="text-[14.5px] font-semibold text-on-surface">
                  Dark / Light Theme
                </p>
                <p className="text-[12px] text-on-surface-variant">
                  {state.theme === 'dark' ? 'Midnight Navy (Active)' : 'Daylight Slate (Active)'}
                </p>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={state.theme === 'dark'}
                aria-label="Toggle Dark Theme"
                onClick={toggleTheme}
                className={`relative w-[50px] h-[28px] rounded-full transition-colors duration-200 ${
                  state.theme === 'dark' ? 'bg-primary' : 'bg-surface-container-highest'
                }`}
              >
                <span
                  className={`absolute top-[3px] left-[3px] w-[22px] h-[22px] rounded-full bg-background shadow transition-transform duration-200 ${
                    state.theme === 'dark' ? 'translate-x-[22px]' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>

            {/* Notification Settings Toggle */}
            <div className="px-4 py-4 flex items-center gap-3.5">
              <Icon name="notifications_active" size={22} className="text-primary" />
              <div className="min-w-0 flex-1">
                <p className="text-[14.5px] font-semibold text-on-surface">
                  Notification Settings
                </p>
                <p className="text-[12px] text-on-surface-variant">
                  {state.notificationsEnabled
                    ? 'Deadlines & task updates enabled'
                    : 'Notifications muted'}
                </p>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={state.notificationsEnabled}
                aria-label="Toggle Notifications"
                onClick={toggleNotifications}
                className={`relative w-[50px] h-[28px] rounded-full transition-colors duration-200 ${
                  state.notificationsEnabled ? 'bg-primary' : 'bg-surface-container-highest'
                }`}
              >
                <span
                  className={`absolute top-[3px] left-[3px] w-[22px] h-[22px] rounded-full bg-background shadow transition-transform duration-200 ${
                    state.notificationsEnabled ? 'translate-x-[22px]' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>
          </section>
        </div>

        {/* Bottom Logout Button */}
        <button
          type="button"
          onClick={async () => {
            await logout();
            navigate('/login', { replace: true });
          }}
          className="mt-8 w-full h-[50px] rounded-[16px] bg-error-container/80 hover:bg-error-container border border-error/60 text-error font-semibold text-[14.5px] flex items-center justify-center gap-2 transition-colors"
        >
          <Icon name="logout" size={19} />
          <span>Logout</span>
        </button>
      </div>

      {/* Edit Profile Modal Sheet */}
      {showEditModal && (
        <div
          className="absolute inset-0 z-40 bg-black/60 backdrop-blur-sm flex items-end animate-fade-in"
          onClick={() => setShowEditModal(false)}
        >
          <form
            onClick={(e) => e.stopPropagation()}
            onSubmit={handleSaveProfile}
            className="w-full rounded-t-[28px] bg-surface-container-low border-t border-outline-variant p-5 flex flex-col gap-3.5 animate-slide-up"
          >
            <div className="w-10 h-1 rounded-full bg-outline-variant mx-auto mb-1" />
            <div className="flex items-center justify-between">
              <h2 className="font-display font-bold text-[19px] text-on-surface">
                Edit Profile
              </h2>
              <button
                type="button"
                onClick={() => setShowEditModal(false)}
                className="w-8 h-8 rounded-full bg-surface-container flex items-center justify-center text-on-surface-variant"
              >
                <Icon name="close" size={18} />
              </button>
            </div>

            <div>
              <label className="block text-[12.5px] font-semibold text-on-surface mb-1.5">
                Full Name
              </label>
              <input
                type="text"
                required
                value={editName}
                onChange={(e) => setEditName(e.target.value)}
                className="w-full h-[46px] px-3.5 rounded-[12px] bg-background border border-outline-variant/80 text-[14px] text-on-surface focus:outline-none focus:border-primary"
              />
            </div>

            <div>
              <label className="block text-[12.5px] font-semibold text-on-surface mb-1.5">
                Email
              </label>
              <input
                  type="email"
                  readOnly
                  aria-describedby="profile-email-hint"
                  value={editEmail}
                  className="w-full h-[46px] px-3.5 rounded-[12px] bg-surface-container border border-outline-variant/80 text-[14px] text-on-surface-variant focus:outline-none cursor-not-allowed"
                />
                <p id="profile-email-hint" className="mt-1 text-[11.5px] text-on-surface-variant">
                  This is your sign-in email and can&apos;t be changed here.
                </p>
            </div>

            <div>
              <label className="block text-[12.5px] font-semibold text-on-surface mb-1.5">
                Team Role Badge
              </label>
              <input
                type="text"
                value={editRole}
                onChange={(e) => setEditRole(e.target.value)}
                className="w-full h-[46px] px-3.5 rounded-[12px] bg-background border border-outline-variant/80 text-[14px] text-on-surface focus:outline-none focus:border-primary"
              />
            </div>

            <button
              type="submit"
              className="mt-1 w-full h-[48px] rounded-[14px] bg-primary text-on-primary font-semibold text-[14.5px] flex items-center justify-center gap-2 shadow-glow-primary"
            >
              <Icon name="save" size={18} />
              <span>Save Profile</span>
            </button>
          </form>
        </div>
      )}

      <BottomNav />
    </div>
  );
}
