import { useNavigate } from 'react-router-dom';
import { BottomNav } from '../components/BottomNav';
import { Icon } from '../components/Icon';
import { useApp } from '../context/AppContext';
import { formatShortDue } from '../data/seed';
import type { TaskStatus } from '../types';

const GROUPS: Array<{
  status: TaskStatus;
  title: string;
  pillLabel: string;
  dotCls: string;
  countCls: string;
  pillCls: string;
}> = [
  {
    status: 'todo',
    title: 'To Do',
    pillLabel: 'To Do',
    dotCls: 'bg-secondary',
    countCls: 'bg-secondary-container text-on-secondary-container',
    pillCls: 'bg-secondary-container text-on-secondary-container',
  },
  {
    status: 'doing',
    title: 'Doing',
    pillLabel: 'Doing',
    dotCls: 'bg-tertiary',
    countCls: 'bg-tertiary-container text-on-tertiary-container',
    pillCls: 'bg-tertiary-container text-on-tertiary-container',
  },
  {
    status: 'done',
    title: 'Done',
    pillLabel: 'Done',
    dotCls: 'bg-primary',
    countCls: 'bg-primary-container text-primary',
    pillCls: 'bg-primary-container text-primary',
  },
];

export function TaskBoardScreen() {
  const navigate = useNavigate();
  const { state, getMemberById } = useApp();

  const activeProject =
    state.projects.find((p) => p.id === state.activeProjectId) ?? state.projects[0];

  return (
    <div className="flex-1 flex flex-col bg-background overflow-hidden">
      <div className="flex-1 overflow-y-auto no-scrollbar px-4 pt-5 pb-6 animate-screen-enter">
        {/* Header */}
        <header className="flex items-start justify-between gap-3 pt-safe">
          <div>
            <h1 className="font-display font-bold text-[22px] leading-[28px] text-on-surface">
              Task Board
            </h1>
            <p className="text-[12.5px] text-on-surface-variant">{activeProject.name}</p>
          </div>
          <button
            type="button"
            onClick={() => navigate('/tasks/new')}
            className="shrink-0 h-[38px] px-4 rounded-full bg-primary hover:bg-primary/90 text-on-primary text-[13px] font-semibold flex items-center gap-1 transition-all"
          >
            <Icon name="add" size={18} />
            <span>Add Task</span>
          </button>
        </header>

        {/* Grouped Columns */}
        <div className="mt-5 flex flex-col gap-5">
          {GROUPS.map((group) => {
            const items = state.tasks.filter((t) => t.status === group.status);
            return (
              <section key={group.status}>
                <div className="flex items-center justify-between mb-2.5">
                  <div className="flex items-center gap-2">
                    <span className={`w-2.5 h-2.5 rounded-full ${group.dotCls}`} />
                    <h2 className="font-display font-bold text-[17px] text-on-surface">
                      {group.title}
                    </h2>
                  </div>
                  <span
                    className={`min-w-[26px] h-[22px] px-2 rounded-full text-[11.5px] font-bold flex items-center justify-center ${group.countCls}`}
                  >
                    {items.length}
                  </span>
                </div>

                <div className="flex flex-col gap-2.5">
                  {items.map((task) => {
                    const member = getMemberById(task.assigneeId);
                    return (
                      <button
                        key={task.id}
                        type="button"
                        onClick={() => navigate(`/tasks/${task.id}`)}
                        className="w-full text-left rounded-[18px] bg-surface-container-low hover:bg-surface-container border border-outline-variant/75 hover:border-outline p-4 transition-all"
                      >
                        <div className="flex items-start justify-between gap-2.5">
                          <h3 className="font-display font-bold text-[15.5px] leading-[21px] text-on-surface">
                            {task.title}
                          </h3>
                          <span
                            className={`shrink-0 px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${group.pillCls}`}
                          >
                            {group.pillLabel}
                          </span>
                        </div>

                        <div className="mt-3 flex items-center justify-between gap-2 text-[12px] text-on-surface-variant">
                          <span className="flex items-center gap-1.5 min-w-0 truncate">
                            <Icon name="person" size={15} />
                            <span className="truncate">{member?.name ?? 'Unassigned'}</span>
                          </span>
                          <span className="font-mono text-[11.5px] shrink-0">
                            Due {formatShortDue(task.dueDate)}
                          </span>
                        </div>
                      </button>
                    );
                  })}

                  {items.length === 0 && (
                    <div className="rounded-[16px] border border-dashed border-outline-variant/70 p-4 text-center text-[12.5px] text-on-surface-variant">
                      No tasks in {group.title}.
                    </div>
                  )}
                </div>
              </section>
            );
          })}
        </div>
      </div>

      <BottomNav />
    </div>
  );
}
