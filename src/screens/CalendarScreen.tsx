import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { BottomNav } from '../components/BottomNav';
import { Icon } from '../components/Icon';
import { useApp } from '../context/AppContext';
import { MONTH_LONG, MONTH_SHORT } from '../data/seed';
import type { TaskStatus } from '../types';

const DAY_HEADERS = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
const TODAY_ISO = '2026-12-30';

function toIsoDate(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function getMonday(date: Date): Date {
  const copy = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  const day = copy.getDay();
  const diff = day === 0 ? -6 : 1 - day;
  copy.setDate(copy.getDate() + diff);
  return copy;
}

export function CalendarScreen() {
  const navigate = useNavigate();
  const { state, getMemberById } = useApp();

  // Default 2-week strip starting Mon Dec 21, 2026 (matches Stitch Screen 12 exactly!)
  const [windowStart, setWindowStart] = useState(() => new Date(2026, 11, 21));
  const [selectedIso, setSelectedIso] = useState(TODAY_ISO);

  const days = useMemo(() => {
    const arr: Date[] = [];
    for (let i = 0; i < 14; i++) {
      const d = new Date(windowStart.getFullYear(), windowStart.getMonth(), windowStart.getDate() + i);
      arr.push(d);
    }
    return arr;
  }, [windowStart]);

  const headerDate = days[9] ?? windowStart; // Shows "December 2026"
  const monthLabel = `${MONTH_LONG[headerDate.getMonth()]} ${headerDate.getFullYear()}`;
  const pillLabel = `${MONTH_SHORT[headerDate.getMonth()]} ${headerDate.getFullYear()}`;

  const shiftWeeks = (deltaWeeks: number) => {
    setWindowStart((prev) => {
      const next = new Date(prev.getFullYear(), prev.getMonth(), prev.getDate() + deltaWeeks * 7);
      return getMonday(next);
    });
  };

  const dotColorForStatus = (status: TaskStatus) => {
    if (status === 'done') return 'bg-primary';
    if (status === 'doing') return 'bg-tertiary';
    return 'bg-secondary';
  };

  const upcomingTasks = useMemo(() => {
    return [...state.tasks]
      .filter((t) => t.status !== 'done' || t.dueDate === selectedIso)
      .sort((a, b) => a.dueDate.localeCompare(b.dueDate))
      .slice(0, 6);
  }, [state.tasks, selectedIso]);

  const selectedDayTasks = useMemo(
    () => state.tasks.filter((t) => t.dueDate === selectedIso),
    [state.tasks, selectedIso]
  );

  const displayedDeadlines =
    selectedIso !== TODAY_ISO && selectedDayTasks.length > 0
      ? selectedDayTasks
      : upcomingTasks.slice(0, 3);

  return (
    <div className="flex-1 flex flex-col bg-background overflow-hidden">
      <div className="flex-1 overflow-y-auto no-scrollbar px-4 pt-5 pb-6 animate-screen-enter">
        {/* Header */}
        <header className="flex items-start justify-between gap-3 pt-safe">
          <div>
            <h1 className="font-display font-bold text-[22px] leading-[28px] text-on-surface">
              Calendar
            </h1>
            <p className="text-[12.5px] text-on-surface-variant">Deadlines &amp; Milestones</p>
          </div>
          <span className="mt-0.5 px-3 py-1 rounded-full bg-secondary-container text-on-secondary-container text-[11.5px] font-semibold">
            {pillLabel}
          </span>
        </header>

        {/* Calendar Card */}
        <section className="mt-5 rounded-[22px] bg-surface-container-low border border-outline-variant/80 p-4">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-display font-bold text-[18px] text-on-surface">
              {monthLabel}
            </h2>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                aria-label="Previous week"
                onClick={() => shiftWeeks(-1)}
                className="w-8 h-8 rounded-full bg-surface-container hover:bg-surface-container-high border border-outline-variant/60 flex items-center justify-center text-on-surface transition-colors"
              >
                <Icon name="chevron_left" size={18} />
              </button>
              <button
                type="button"
                aria-label="Next week"
                onClick={() => shiftWeeks(1)}
                className="w-8 h-8 rounded-full bg-surface-container hover:bg-surface-container-high border border-outline-variant/60 flex items-center justify-center text-on-surface transition-colors"
              >
                <Icon name="chevron_right" size={18} />
              </button>
            </div>
          </div>

          {/* Weekday Headers */}
          <div className="grid grid-cols-7 text-center mb-2">
            {DAY_HEADERS.map((d, idx) => (
              <span key={idx} className="text-[12px] font-semibold text-on-surface-variant">
                {d}
              </span>
            ))}
          </div>

          {/* 2-Week Date Grid */}
          <div className="grid grid-cols-7 gap-y-2 text-center">
            {days.map((dateObj) => {
              const iso = toIsoDate(dateObj);
              const isSelected = iso === selectedIso;
              const isToday = iso === TODAY_ISO;
              const dayTasks = state.tasks.filter((t) => t.dueDate === iso);
              const primaryStatus = dayTasks.some((t) => t.status === 'doing')
                ? 'doing'
                : dayTasks.some((t) => t.status === 'todo')
                  ? 'todo'
                  : dayTasks.length > 0
                    ? 'done'
                    : null;
              const inCurrentMonth = dateObj.getMonth() === headerDate.getMonth();

              return (
                <button
                  key={iso}
                  type="button"
                  onClick={() => setSelectedIso(iso)}
                  className={`mx-auto w-[40px] h-[44px] rounded-[12px] flex flex-col items-center justify-center gap-0.5 transition-all ${
                    isSelected
                      ? 'bg-primary text-on-primary font-bold shadow-glow-primary'
                      : primaryStatus === 'doing'
                        ? 'bg-tertiary-container/90 text-on-surface font-semibold border border-tertiary/40'
                        : isToday
                          ? 'bg-surface-container-high text-primary font-bold'
                          : inCurrentMonth
                            ? 'text-on-surface hover:bg-surface-container'
                            : 'text-on-surface-variant/60 hover:bg-surface-container'
                  }`}
                >
                  <span className="text-[13px] leading-none">{dateObj.getDate()}</span>
                  <span
                    className={`w-1.5 h-1.5 rounded-full ${
                      primaryStatus
                        ? isSelected
                          ? 'bg-on-primary'
                          : dotColorForStatus(primaryStatus)
                        : 'opacity-0'
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </section>

        {/* Upcoming Deadlines */}
        <section className="mt-6">
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-display font-bold text-[18px] text-on-surface">
              {selectedIso !== TODAY_ISO && selectedDayTasks.length > 0
                ? 'Selected Date Deadlines'
                : 'Upcoming Deadlines'}
            </h2>
            {selectedIso !== TODAY_ISO && (
              <button
                type="button"
                onClick={() => setSelectedIso(TODAY_ISO)}
                className="text-[12px] font-semibold text-primary hover:underline"
              >
                Reset
              </button>
            )}
          </div>

          <div className="flex flex-col gap-2.5">
            {displayedDeadlines.map((task) => {
              const [, m, d] = task.dueDate.split('-').map(Number);
              const member = getMemberById(task.assigneeId);
              const statusLabel =
                task.status === 'done' ? 'Done' : task.status === 'doing' ? 'Doing' : 'To Do';
              const badgeCls =
                task.status === 'done'
                  ? 'bg-primary-container text-primary'
                  : task.status === 'doing'
                    ? 'bg-tertiary-container text-on-tertiary-container'
                    : 'bg-secondary-container text-on-secondary-container';
              const dotCls = dotColorForStatus(task.status);

              return (
                <button
                  key={task.id}
                  type="button"
                  onClick={() => navigate(`/tasks/${task.id}`)}
                  className="w-full text-left rounded-[18px] bg-surface-container-low hover:bg-surface-container border border-outline-variant/75 p-3.5 flex items-center gap-3.5 transition-colors"
                >
                  <div
                    className={`w-[46px] h-[46px] rounded-[13px] flex flex-col items-center justify-center shrink-0 ${badgeCls}`}
                  >
                    <span className="font-display font-bold text-[14px] leading-none">
                      {String(d).padStart(2, '0')}
                    </span>
                    <span className="text-[10px] font-bold uppercase tracking-[0.4px] mt-0.5">
                      {MONTH_SHORT[m - 1]}
                    </span>
                  </div>

                  <div className="min-w-0 flex-1">
                    <h3 className="font-display font-bold text-[15px] leading-tight text-on-surface truncate">
                      {task.title}
                    </h3>
                    <p className="mt-1 text-[12px] text-on-surface-variant truncate">
                      {member?.name ?? 'Unassigned'} • {statusLabel}
                    </p>
                  </div>

                  <span className={`w-2.5 h-2.5 rounded-full shrink-0 ${dotCls}`} />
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
