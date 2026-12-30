import { useNavigate } from 'react-router-dom';
import { Avatar } from '../components/Avatar';
import { BottomNav } from '../components/BottomNav';
import { Icon } from '../components/Icon';
import { useApp } from '../context/AppContext';
import { formatShortDue } from '../data/seed';

export function ProjectOverviewScreen() {
  const navigate = useNavigate();
  const { state, setActiveProject } = useApp();

  const activeProject =
    state.projects.find((p) => p.id === state.activeProjectId) ?? state.projects[0];

  const totalTasks = state.tasks.length;
  const doneCount = state.tasks.filter((t) => t.status === 'done').length;
  const pendingCount = totalTasks - doneCount;
  const pct = totalTasks === 0 ? 0 : Math.round((doneCount / totalTasks) * 100);

  return (
    <div className="flex-1 flex flex-col bg-background overflow-hidden">
      <div className="flex-1 overflow-y-auto no-scrollbar px-4 pt-5 pb-6 animate-screen-enter">
        {/* Header */}
        <header className="flex items-start justify-between gap-3 pt-safe">
          <div>
            <h1 className="font-display font-bold text-[22px] leading-[28px] text-on-surface">
              Project Overview
            </h1>
            <p className="text-[12.5px] text-on-surface-variant">{activeProject.team}</p>
          </div>
          <span className="mt-0.5 px-3 py-1 rounded-full bg-primary-container border border-primary/40 text-primary text-[11.5px] font-semibold">
            {activeProject.status}
          </span>
        </header>

        {/* Project Hero Card */}
        <section className="mt-5 rounded-[22px] bg-surface-container-low border border-outline-variant/80 p-5">
          <div className="flex items-center justify-between gap-2">
            <span className="px-3 py-1 rounded-full bg-secondary-container text-on-secondary-container text-[11.5px] font-semibold">
              {activeProject.team}
            </span>
            <span className="text-[12px] font-mono text-on-surface-variant">
              Due {formatShortDue(activeProject.dueDate)}
            </span>
          </div>

          <h2 className="mt-4 font-display font-bold text-[24px] leading-[29px] text-on-surface">
            {activeProject.name}
          </h2>
          <p className="mt-2 text-[13.5px] leading-[20px] text-on-surface-variant">
            {activeProject.description}
          </p>

          <div className="mt-5 flex items-center justify-between text-[12.5px]">
            <span className="font-semibold text-on-surface-variant">Project Progress</span>
            <span className="font-display font-bold text-primary">{pct}%</span>
          </div>
          <div className="mt-2 h-2.5 rounded-full bg-background/80 overflow-hidden">
            <div
              className="h-full rounded-full progress-fill"
              style={{
                width: `${pct}%`,
                background: 'linear-gradient(90deg, #19D3A2 0%, #5B8CFF 100%)',
              }}
            />
          </div>
        </section>

        {/* Subtle Project Switcher Pills */}
        {state.projects.length > 1 && (
          <div className="mt-3 flex gap-2 overflow-x-auto no-scrollbar pb-0.5">
            {state.projects.map((p) => {
              const selected = p.id === activeProject.id;
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setActiveProject(p.id)}
                  className={`shrink-0 px-3 py-1.5 rounded-full text-[11.5px] font-semibold border transition-colors ${
                    selected
                      ? 'bg-secondary-container border-secondary/50 text-on-secondary-container'
                      : 'bg-surface-container-low border-outline-variant/60 text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  {p.name}
                </button>
              );
            })}
          </div>
        )}

        {/* 3 Stat Cards */}
        <section className="mt-4 grid grid-cols-3 gap-2.5">
          <div className="rounded-[18px] bg-surface-container-low border border-outline-variant/70 p-4">
            <p className="text-[12px] text-on-surface-variant">Total</p>
            <p className="mt-1 font-display font-bold text-[26px] leading-none text-on-surface">
              {totalTasks}
            </p>
          </div>
          <div className="rounded-[18px] bg-surface-container-low border border-outline-variant/70 p-4">
            <p className="text-[12px] text-primary font-medium">Completed</p>
            <p className="mt-1 font-display font-bold text-[26px] leading-none text-primary">
              {doneCount}
            </p>
          </div>
          <div className="rounded-[18px] bg-surface-container-low border border-outline-variant/70 p-4">
            <p className="text-[12px] text-tertiary font-medium">Pending</p>
            <p className="mt-1 font-display font-bold text-[26px] leading-none text-tertiary">
              {pendingCount}
            </p>
          </div>
        </section>

        {/* Team Members Grid */}
        <section className="mt-6">
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-display font-bold text-[18px] text-on-surface">
              Team Members
            </h2>
            <button
              type="button"
              onClick={() => navigate('/members')}
              className="text-[13px] font-semibold text-secondary hover:underline"
            >
              Manage
            </button>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            {state.members.slice(0, 4).map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => navigate('/members')}
                className="rounded-[18px] bg-surface-container-low hover:bg-surface-container border border-outline-variant/70 p-3 flex items-center gap-2.5 text-left transition-colors min-w-0"
              >
                <Avatar initials={m.initials} tone={m.tone} size="sm" />
                <div className="min-w-0">
                  <p className="text-[13.5px] font-semibold text-on-surface truncate">
                    {m.shortName}
                  </p>
                  <p className="text-[11.5px] text-on-surface-variant truncate">
                    {m.shortRole}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* View Tasks CTA */}
        <button
          type="button"
          onClick={() => navigate('/tasks')}
          className="mt-6 w-full h-[52px] rounded-[16px] bg-primary hover:bg-primary/90 active:scale-[0.99] text-on-primary font-semibold text-[15px] flex items-center justify-center gap-2 transition-all shadow-glow-primary"
        >
          <Icon name="view_kanban" size={20} />
          <span>View Tasks</span>
        </button>

        {/* Quick link to Reports */}
        <button
          type="button"
          onClick={() => navigate('/reports')}
          className="mt-2.5 w-full h-[44px] rounded-[14px] bg-surface-container-low hover:bg-surface-container border border-outline-variant/70 text-on-surface-variant hover:text-on-surface font-semibold text-[13px] flex items-center justify-center gap-2 transition-colors"
        >
          <Icon name="bar_chart" size={18} className="text-tertiary" />
          <span>Open Progress &amp; Reports</span>
        </button>
      </div>

      <BottomNav />
    </div>
  );
}
