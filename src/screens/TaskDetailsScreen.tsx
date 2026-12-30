import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Avatar } from '../components/Avatar';
import { Icon } from '../components/Icon';
import { useApp } from '../context/AppContext';
import { formatLongDue } from '../data/seed';
import type { TaskStatus } from '../types';

export function TaskDetailsScreen() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { state, getMemberById, updateTaskStatus, deleteTask } = useApp();

  const task = state.tasks.find((t) => t.id === id) ?? state.tasks[0];
  const [selectedStatus, setSelectedStatus] = useState<TaskStatus>(task?.status ?? 'doing');
  const [confirmDelete, setConfirmDelete] = useState(false);

  useEffect(() => {
    if (task) setSelectedStatus(task.status);
  }, [task?.id, task?.status]);

  if (!task) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center bg-background p-6 text-center">
        <Icon name="task_alt" size={40} className="text-on-surface-variant" />
        <p className="mt-3 text-[15px] text-on-surface-variant">Task not found.</p>
        <button
          type="button"
          onClick={() => navigate('/tasks')}
          className="mt-4 px-5 py-2.5 rounded-full bg-primary text-on-primary text-sm font-semibold"
        >
          Back to Task Board
        </button>
      </div>
    );
  }

  const member = getMemberById(task.assigneeId);

  const statusMeta = {
    todo: { label: 'To Do', cls: 'bg-secondary-container border-secondary/50 text-on-secondary-container' },
    doing: { label: 'Doing', cls: 'bg-tertiary-container border-tertiary/50 text-on-tertiary-container' },
    done: { label: 'Done', cls: 'bg-primary-container border-primary/50 text-primary' },
  }[task.status];

  const priorityMeta = {
    low: { label: 'Low Priority', cls: 'bg-primary-container border-primary/40 text-primary' },
    medium: { label: 'Medium Priority', cls: 'bg-tertiary-container border-tertiary/40 text-on-tertiary-container' },
    high: { label: 'High Priority', cls: 'bg-error-container border-error/40 text-error' },
  }[task.priority];

  return (
    <div className="flex-1 flex flex-col bg-background overflow-hidden relative">
      {/* Header */}
      <header className="shrink-0 flex items-center justify-between gap-3 px-4 pt-5 pb-3 pt-safe">
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            aria-label="Go back"
            onClick={() => navigate('/tasks')}
            className="w-10 h-10 rounded-full bg-surface-container border border-outline-variant/60 flex items-center justify-center text-on-surface hover:bg-surface-container-high transition-colors shrink-0"
          >
            <Icon name="arrow_back" size={20} />
          </button>
          <div className="min-w-0">
            <h1 className="font-display font-bold text-[21px] leading-[26px] text-on-surface truncate">
              Task Details
            </h1>
            <p className="text-[12px] text-on-surface-variant">College Assignment</p>
          </div>
        </div>
        <span className={`shrink-0 px-3 py-1 rounded-full border text-[11.5px] font-semibold ${statusMeta.cls}`}>
          {statusMeta.label}
        </span>
      </header>

      {/* Scrollable Body */}
      <div className="flex-1 overflow-y-auto no-scrollbar px-4 pt-2 pb-6 flex flex-col gap-3.5 animate-screen-enter">
        {/* Main Task Card */}
        <section className="rounded-[22px] bg-surface-container-low border border-outline-variant/75 p-5">
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono text-[12px] font-semibold text-primary">
              {task.id}
            </span>
            <span className={`px-3 py-1 rounded-full border text-[11.5px] font-semibold ${priorityMeta.cls}`}>
              {priorityMeta.label}
            </span>
          </div>

          <h2 className="mt-3 font-display font-bold text-[24px] leading-[30px] text-on-surface">
            {task.title}
          </h2>

          <p className="mt-2.5 text-[14px] leading-[21px] text-on-surface-variant">
            {task.description}
          </p>
        </section>

        {/* Assigned To & Due Date Row */}
        <section className="grid grid-cols-2 gap-2.5">
          <div className="rounded-[18px] bg-surface-container-low border border-outline-variant/70 p-3.5 flex items-center gap-2.5 min-w-0">
            <Avatar initials={member?.initials ?? 'TT'} tone={member?.tone ?? 'primary'} size="sm" />
            <div className="min-w-0">
              <p className="text-[11px] text-on-surface-variant">Assigned To</p>
              <p className="text-[13.5px] font-semibold text-on-surface truncate">
                {member?.shortName ?? 'Unassigned'}
              </p>
            </div>
          </div>

          <div className="rounded-[18px] bg-surface-container-low border border-outline-variant/70 p-3.5 flex items-center gap-2.5 min-w-0">
            <div className="w-9 h-9 rounded-full bg-secondary-container text-secondary flex items-center justify-center shrink-0">
              <Icon name="calendar_today" size={17} />
            </div>
            <div className="min-w-0">
              <p className="text-[11px] text-on-surface-variant">Due Date</p>
              <p className="text-[13px] font-mono font-semibold text-on-surface truncate">
                {formatLongDue(task.dueDate)}
              </p>
            </div>
          </div>
        </section>

        {/* Current Status Picker Card */}
        <section className="rounded-[22px] bg-surface-container-low border border-outline-variant/75 p-5">
          <h3 className="font-display font-bold text-[16px] text-on-surface mb-3.5">
            Current Status
          </h3>
          <div className="grid grid-cols-3 gap-2">
            {(
              [
                { value: 'todo', label: 'To Do', dot: 'bg-secondary', activeCls: 'bg-secondary-container border-secondary text-on-surface' },
                { value: 'doing', label: 'Doing', dot: 'bg-tertiary', activeCls: 'bg-tertiary-container border-tertiary text-on-surface' },
                { value: 'done', label: 'Done', dot: 'bg-primary', activeCls: 'bg-primary-container border-primary text-on-surface' },
              ] as const
            ).map((opt) => {
              const active = selectedStatus === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => setSelectedStatus(opt.value)}
                  className={`h-[42px] rounded-full border text-[13px] font-semibold flex items-center justify-center gap-1.5 transition-all ${
                    active
                      ? opt.activeCls
                      : 'bg-background border-outline-variant/75 text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  <span className={`w-2 h-2 rounded-full ${opt.dot}`} />
                  <span>{opt.label}</span>
                </button>
              );
            })}
          </div>
        </section>
      </div>

      {/* Bottom Actions */}
      <div className="shrink-0 px-4 pt-3 pb-5 pb-safe bg-background border-t border-outline-variant/40 flex flex-col gap-2.5">
        <button
          type="button"
          onClick={() => updateTaskStatus(task.id, selectedStatus)}
          className="w-full h-[50px] rounded-[16px] bg-primary hover:bg-primary/90 active:scale-[0.99] text-on-primary font-semibold text-[15px] flex items-center justify-center gap-2 transition-all shadow-glow-primary"
        >
          <Icon name="check_circle" size={19} />
          <span>Update Status</span>
        </button>

        <div className="grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={() => navigate('/tasks/new', { state: { editTaskId: task.id } })}
            className="h-[46px] rounded-[14px] bg-surface-container hover:bg-surface-container-high border border-outline-variant/80 text-on-surface font-semibold text-[13.5px] flex items-center justify-center gap-1.5 transition-colors"
          >
            <Icon name="edit" size={17} />
            <span>Edit Task</span>
          </button>
          <button
            type="button"
            onClick={() => setConfirmDelete(true)}
            className="h-[46px] rounded-[14px] bg-error-container/80 hover:bg-error-container border border-error/50 text-error font-semibold text-[13.5px] flex items-center justify-center gap-1.5 transition-colors"
          >
            <Icon name="delete" size={17} />
            <span>Delete Task</span>
          </button>
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      {confirmDelete && (
        <div
          className="absolute inset-0 z-40 bg-black/65 backdrop-blur-sm flex items-center justify-center p-5 animate-fade-in"
          onClick={() => setConfirmDelete(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[330px] rounded-[24px] bg-surface-container-low border border-outline-variant p-5 text-center animate-slide-up"
          >
            <div className="w-12 h-12 rounded-full bg-error-container text-error mx-auto flex items-center justify-center">
              <Icon name="delete_forever" size={26} />
            </div>
            <h3 className="mt-3 font-display font-bold text-[19px] text-on-surface">
              Delete this task?
            </h3>
            <p className="mt-1.5 text-[13px] leading-[19px] text-on-surface-variant">
              "{task.title}" will be permanently removed from the task board.
            </p>
            <div className="mt-5 grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => setConfirmDelete(false)}
                className="h-[44px] rounded-[12px] bg-surface-container border border-outline-variant text-on-surface font-semibold text-[13.5px]"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  deleteTask(task.id);
                  setConfirmDelete(false);
                  navigate('/tasks', { replace: true });
                }}
                className="h-[44px] rounded-[12px] bg-error text-on-error font-semibold text-[13.5px]"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
