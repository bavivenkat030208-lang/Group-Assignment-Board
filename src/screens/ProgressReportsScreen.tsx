import { BottomNav } from '../components/BottomNav';
import { useApp } from '../context/AppContext';

export function ProgressReportsScreen() {
  const { state } = useApp();

  const total = state.tasks.length;
  const done = state.tasks.filter((t) => t.status === 'done').length;
  const doing = state.tasks.filter((t) => t.status === 'doing').length;
  const todo = state.tasks.filter((t) => t.status === 'todo').length;
  const pending = total - done;
  const pct = total === 0 ? 0 : Math.round((done / total) * 100);

  const doneW = total === 0 ? 0 : (done / total) * 100;
  const doingW = total === 0 ? 0 : (doing / total) * 100;
  const todoW = total === 0 ? 0 : (todo / total) * 100;

  // SVG Donut ring geometry
  const radius = 34;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference * (1 - pct / 100);

  const barColors = {
    primary: 'bg-primary',
    secondary: 'bg-secondary',
    tertiary: 'bg-tertiary',
    neutral: 'bg-outline',
  };
  const labelColors = {
    primary: 'text-primary',
    secondary: 'text-secondary',
    tertiary: 'text-tertiary',
    neutral: 'text-on-surface-variant',
  };

  return (
    <div className="flex-1 flex flex-col bg-background overflow-hidden">
      <div className="flex-1 overflow-y-auto no-scrollbar px-4 pt-5 pb-6 animate-screen-enter">
        {/* Header */}
        <header className="flex items-start justify-between gap-3 pt-safe">
          <div>
            <h1 className="font-display font-bold text-[22px] leading-[28px] text-on-surface">
              Progress &amp; Reports
            </h1>
            <p className="text-[12.5px] text-on-surface-variant">
              College Assignment Analytics
            </p>
          </div>
          <span className="mt-0.5 px-3 py-1 rounded-full bg-primary-container border border-primary/40 text-primary text-[11.5px] font-semibold">
            Live
          </span>
        </header>

        {/* Overall Progress Donut Card */}
        <section className="mt-5 rounded-[22px] bg-surface-container-low border border-outline-variant/80 p-5 flex items-center justify-between gap-4">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.8px] text-primary">
              Overall Progress
            </p>
            <p className="mt-1 font-display font-bold text-[36px] leading-[40px] text-on-surface">
              {pct}%
            </p>
            <p className="mt-1 text-[12.5px] text-on-surface-variant">
              {done} completed • {pending} pending
            </p>
          </div>

          <div className="relative w-[84px] h-[84px] shrink-0">
            <svg viewBox="0 0 84 84" className="w-full h-full -rotate-90">
              <circle
                cx="42"
                cy="42"
                r={radius}
                fill="none"
                stroke="var(--color-surface-high)"
                strokeWidth="8"
              />
              <circle
                cx="42"
                cy="42"
                r={radius}
                fill="none"
                stroke="#19D3A2"
                strokeWidth="8"
                strokeLinecap="round"
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
                className="transition-all duration-500 ease-out"
              />
            </svg>
          </div>
        </section>

        {/* Completed vs Pending Stacked Bar Card */}
        <section className="mt-4 rounded-[22px] bg-surface-container-low border border-outline-variant/80 p-5">
          <h2 className="font-display font-bold text-[17px] text-on-surface">
            Completed vs Pending
          </h2>

          <div className="mt-3.5 h-3.5 rounded-full bg-surface-container-high overflow-hidden flex">
            <div className="h-full bg-primary progress-fill" style={{ width: `${doneW}%` }} />
            <div className="h-full bg-tertiary progress-fill" style={{ width: `${doingW}%` }} />
            <div className="h-full bg-secondary progress-fill" style={{ width: `${todoW}%` }} />
          </div>

          <div className="mt-4 flex items-center justify-between text-[12.5px] text-on-surface-variant">
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-primary" />
              Done ({done})
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-tertiary" />
              Doing ({doing})
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-secondary" />
              To Do ({todo})
            </span>
          </div>
        </section>

        {/* Member-Wise Task Summary */}
        <section className="mt-4 rounded-[22px] bg-surface-container-low border border-outline-variant/80 p-5">
          <h2 className="font-display font-bold text-[17px] text-on-surface mb-4">
            Member-Wise Task Summary
          </h2>

          <div className="flex flex-col gap-4">
            {state.members.slice(0, 4).map((member) => {
              const memberTasks = state.tasks.filter((t) => t.assigneeId === member.id);
              const memberDone = memberTasks.filter((t) => t.status === 'done').length;
              const ratio = memberTasks.length === 0 ? 0 : Math.round((memberDone / memberTasks.length) * 100);
              return (
                <div key={member.id}>
                  <div className="flex items-center justify-between text-[13.5px] mb-1.5">
                    <span className="font-semibold text-on-surface">{member.name}</span>
                    <span className={`font-mono text-[12px] font-semibold ${labelColors[member.tone]}`}>
                      {memberDone}/{memberTasks.length} done
                    </span>
                  </div>
                  <div className="h-2.5 rounded-full bg-background/80 overflow-hidden">
                    <div
                      className={`h-full rounded-full progress-fill ${barColors[member.tone]}`}
                      style={{ width: `${ratio}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>

      <BottomNav />
    </div>
  );
}
