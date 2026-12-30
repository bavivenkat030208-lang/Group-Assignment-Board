import { useNavigate } from 'react-router-dom';
import { Avatar } from '../components/Avatar';
import { BottomNav } from '../components/BottomNav';
import { Icon } from '../components/Icon';
import { useApp } from '../context/AppContext';

export function HomeDashboardScreen() {
  const navigate = useNavigate();
  const { state } = useApp();

  const totalTasks = state.tasks.length;
  const doneCount = state.tasks.filter((t) => t.status === 'done').length;
  const pendingCount = totalTasks - doneCount;
  const completionPct = totalTasks === 0 ? 0 : Math.round((doneCount / totalTasks) * 100);
  const unreadCount = state.notifications.filter((n) => n.unread).length;

  return (
    <div className="flex-1 flex flex-col bg-background overflow-hidden">
      <div className="flex-1 overflow-y-auto no-scrollbar px-4 pt-5 pb-6 animate-screen-enter">
        {/* Top Greeting Bar */}
        <header className="flex items-center justify-between gap-3 pt-safe">
          <button
            type="button"
            onClick={() => navigate('/profile')}
            className="flex items-center gap-3 text-left min-w-0"
          >
            <Avatar initials={state.user.initials} tone="gradient" size="lg" />
            <div className="min-w-0">
              <p className="text-[12px] text-on-surface-variant leading-tight">
                Good morning,
              </p>
              <h1 className="font-display font-bold text-[19px] leading-[24px] text-on-surface truncate">
                {state.user.name}
              </h1>
            </div>
          </button>

          <button
            type="button"
            aria-label="Notifications"
            onClick={() => navigate('/notifications')}
            className="relative w-11 h-11 rounded-full bg-surface-container border border-outline-variant/60 flex items-center justify-center text-on-surface hover:bg-surface-container-high transition-colors shrink-0"
          >
            <Icon name="notifications" size={21} filled={unreadCount > 0} />
            {unreadCount > 0 && (
              <span className="absolute top-2.5 right-2.5 w-2.5 h-2.5 rounded-full bg-primary ring-2 ring-surface-container" />
            )}
          </button>
        </header>

        {/* Group Overview Hero Card */}
        <section
          onClick={() => navigate('/projects')}
          className="mt-5 rounded-[24px] overview-gradient-dark border border-outline-variant/80 p-5 cursor-pointer hover:border-primary/40 transition-colors"
        >
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.8px] text-primary">
                Group Overview
              </p>
              <h2 className="mt-1 font-display font-bold text-[24px] leading-[28px] text-on-surface">
                AI &amp; DS Team
              </h2>
            </div>
            <span className="px-3.5 py-1.5 rounded-full bg-primary-container border border-primary/60 text-primary font-display font-bold text-[15px]">
              {completionPct}%
            </span>
          </div>

          {/* Gradient Progress Bar */}
          <div className="mt-4 h-2.5 rounded-full bg-background/70 border border-outline-variant/40 overflow-hidden">
            <div
              className="h-full rounded-full progress-fill"
              style={{
                width: `${completionPct}%`,
                background: 'linear-gradient(90deg, #19D3A2 0%, #5B8CFF 100%)',
              }}
            />
          </div>

          {/* 4 Stat Tiles */}
          <div className="mt-4 grid grid-cols-4 gap-2">
            <div className="rounded-[14px] bg-background/70 border border-outline-variant/40 px-2.5 py-2.5">
              <p className="font-display font-bold text-[18px] leading-tight text-on-surface">
                {state.projects.length}
              </p>
              <p className="mt-0.5 text-[11px] text-on-surface-variant">Projects</p>
            </div>
            <div className="rounded-[14px] bg-background/70 border border-outline-variant/40 px-2.5 py-2.5">
              <p className="font-display font-bold text-[18px] leading-tight text-on-surface">
                {totalTasks}
              </p>
              <p className="mt-0.5 text-[11px] text-on-surface-variant">Tasks</p>
            </div>
            <div className="rounded-[14px] bg-background/70 border border-outline-variant/40 px-2.5 py-2.5">
              <p className="font-display font-bold text-[18px] leading-tight text-primary">
                {doneCount}
              </p>
              <p className="mt-0.5 text-[11px] text-on-surface-variant">Done</p>
            </div>
            <div className="rounded-[14px] bg-background/70 border border-outline-variant/40 px-2.5 py-2.5">
              <p className="font-display font-bold text-[18px] leading-tight text-tertiary">
                {pendingCount}
              </p>
              <p className="mt-0.5 text-[11px] text-on-surface-variant">Pending</p>
            </div>
          </div>
        </section>

        {/* Quick Actions */}
        <section className="mt-6">
          <h2 className="font-display font-bold text-[18px] text-on-surface mb-3">
            Quick Actions
          </h2>
          <div className="grid grid-cols-3 gap-2.5">
            <button
              type="button"
              onClick={() => navigate('/tasks/new')}
              className="rounded-[18px] bg-surface-container-low hover:bg-surface-container border border-outline-variant/65 py-4 px-2 flex flex-col items-center justify-center gap-2 transition-colors"
            >
              <Icon name="add_task" size={24} className="text-primary" />
              <span className="text-[12px] font-semibold text-on-surface">New Task</span>
            </button>
            <button
              type="button"
              onClick={() => navigate('/members')}
              className="rounded-[18px] bg-surface-container-low hover:bg-surface-container border border-outline-variant/65 py-4 px-2 flex flex-col items-center justify-center gap-2 transition-colors"
            >
              <Icon name="group_add" size={24} className="text-secondary" />
              <span className="text-[12px] font-semibold text-on-surface">Members</span>
            </button>
            <button
              type="button"
              onClick={() => navigate('/reports')}
              className="rounded-[18px] bg-surface-container-low hover:bg-surface-container border border-outline-variant/65 py-4 px-2 flex flex-col items-center justify-center gap-2 transition-colors"
            >
              <Icon name="bar_chart" size={24} className="text-tertiary" />
              <span className="text-[12px] font-semibold text-on-surface">Reports</span>
            </button>
          </div>
        </section>

        {/* Recent Activities */}
        <section className="mt-6">
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-display font-bold text-[18px] text-on-surface">
              Recent Activities
            </h2>
            <button
              type="button"
              onClick={() => navigate('/notifications')}
              className="text-[13px] font-semibold text-primary hover:underline"
            >
              View All
            </button>
          </div>

          <div className="flex flex-col gap-2.5">
            {state.activities.slice(0, 3).map((act) => {
              const badgeCls = {
                primary: 'bg-primary-container text-primary',
                secondary: 'bg-secondary-container text-secondary',
                tertiary: 'bg-tertiary-container text-tertiary',
              }[act.tone];

              return (
                <button
                  key={act.id}
                  type="button"
                  onClick={() => act.taskId && navigate(`/tasks/${act.taskId}`)}
                  className="w-full text-left rounded-[18px] bg-surface-container-low hover:bg-surface-container border border-outline-variant/65 p-3.5 flex items-center gap-3.5 transition-colors"
                >
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${badgeCls}`}>
                    <Icon name={act.icon} size={20} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-[13.5px] leading-[18px] text-on-surface truncate">
                      <span>{act.actor} {act.action} </span>
                      <strong className="font-semibold">{act.target}</strong>
                    </p>
                    <p className="mt-0.5 text-[12px] text-on-surface-variant">
                      {act.timeAgo}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </section>
      </div>

      <BottomNav />
    </div>
  );
}
