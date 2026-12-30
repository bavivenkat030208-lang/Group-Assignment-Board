import { useState, type FormEvent } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Icon } from '../components/Icon';
import { useApp } from '../context/AppContext';
import type { TaskPriority, TaskStatus } from '../types';

export function AddTaskScreen() {
  const navigate = useNavigate();
  const location = useLocation();
  const { state, addTask, updateTask } = useApp();

  const editTaskId = (location.state as { editTaskId?: string } | null)?.editTaskId;
  const existingTask = editTaskId ? state.tasks.find((t) => t.id === editTaskId) : undefined;
  const isEditing = Boolean(existingTask);

  const [title, setTitle] = useState(existingTask?.title ?? '');
  const [description, setDescription] = useState(existingTask?.description ?? '');
  const [assigneeId, setAssigneeId] = useState(existingTask?.assigneeId ?? state.members[0]?.id ?? '');
  const [dueDate, setDueDate] = useState(existingTask?.dueDate ?? '2027-01-04');
  const [priority, setPriority] = useState<TaskPriority>(existingTask?.priority ?? 'medium');
  const [status, setStatus] = useState<TaskStatus>(existingTask?.status ?? 'todo');
  const [error, setError] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      setError('Please enter a task title.');
      return;
    }
    setError('');
    if (isEditing && existingTask) {
      updateTask(existingTask.id, {
        title: title.trim(),
        description: description.trim(),
        assigneeId,
        dueDate,
        priority,
        status,
      });
      navigate(`/tasks/${existingTask.id}`, { replace: true });
    } else {
      const created = addTask({
        projectId: state.activeProjectId,
        title: title.trim(),
        description:
          description.trim() ||
          'Deliverable created for College Assignment sprint.',
        assigneeId,
        dueDate,
        priority,
        status,
      });
      navigate(`/tasks/${created.id}`, { replace: true });
    }
  };

  return (
    <div className="flex-1 flex flex-col bg-background overflow-hidden">
      {/* Header */}
      <header className="shrink-0 flex items-center gap-3 px-4 pt-5 pb-3 pt-safe">
        <button
          type="button"
          aria-label="Go back"
          onClick={() => navigate(-1)}
          className="w-10 h-10 rounded-full bg-surface-container border border-outline-variant/60 flex items-center justify-center text-on-surface hover:bg-surface-container-high transition-colors shrink-0"
        >
          <Icon name="arrow_back" size={20} />
        </button>
        <div>
          <h1 className="font-display font-bold text-[21px] leading-[26px] text-on-surface">
            {isEditing ? 'Edit Task' : 'Add New Task'}
          </h1>
          <p className="text-[12px] text-on-surface-variant">
            College Assignment • AI &amp; DS Team
          </p>
        </div>
      </header>

      {/* Form Body */}
      <form
        id="task-form"
        onSubmit={handleSubmit}
        className="flex-1 overflow-y-auto no-scrollbar px-4 pt-2 pb-6 flex flex-col gap-4 animate-screen-enter"
      >
        {/* Title */}
        <div>
          <label htmlFor="task-title" className="block text-[13.5px] font-semibold text-on-surface mb-2">
            Task Title
          </label>
          <input
            id="task-title"
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g., Prepare Appathon Live Demo"
            className="w-full h-[48px] px-4 rounded-[14px] bg-surface-container-low border border-outline-variant/80 text-[14px] text-on-surface placeholder:text-outline focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
          />
        </div>

        {/* Description */}
        <div>
          <label htmlFor="task-desc" className="block text-[13.5px] font-semibold text-on-surface mb-2">
            Description
          </label>
          <textarea
            id="task-desc"
            rows={4}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Add acceptance criteria, dataset notes, or deliverables..."
            className="w-full px-4 py-3 rounded-[14px] bg-surface-container-low border border-outline-variant/80 text-[14px] leading-[20px] text-on-surface placeholder:text-outline focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all resize-none"
          />
        </div>

        {/* Assign Member */}
        <div>
          <label htmlFor="task-assignee" className="block text-[13.5px] font-semibold text-on-surface mb-2">
            Assign Team Member
          </label>
          <div className="relative">
            <select
              id="task-assignee"
              value={assigneeId}
              onChange={(e) => setAssigneeId(e.target.value)}
              className="w-full h-[48px] pl-4 pr-10 rounded-[14px] bg-surface-container-low border border-outline-variant/80 text-[14px] text-on-surface focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 appearance-none cursor-pointer"
            >
              {state.members.map((m) => (
                <option key={m.id} value={m.id} className="bg-background text-on-surface">
                  {m.name} ({m.shortRole})
                </option>
              ))}
            </select>
            <Icon
              name="expand_more"
              size={20}
              className="text-on-surface-variant absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
            />
          </div>
        </div>

        {/* Due Date */}
        <div>
          <label htmlFor="task-due" className="block text-[13.5px] font-semibold text-on-surface mb-2">
            Due Date
          </label>
          <div className="relative">
            <Icon
              name="calendar_today"
              size={18}
              className="text-on-surface-variant absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
            />
            <input
              id="task-due"
              type="date"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
              className="w-full h-[48px] pl-11 pr-4 rounded-[14px] bg-surface-container-low border border-outline-variant/80 text-[14px] text-on-surface focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
            />
          </div>
        </div>

        {/* Priority */}
        <div>
          <span className="block text-[13.5px] font-semibold text-on-surface mb-2">
            Priority
          </span>
          <div className="grid grid-cols-3 gap-2">
            {(
              [
                { value: 'low', label: 'Low', activeCls: 'bg-primary-container border-primary text-primary' },
                { value: 'medium', label: 'Medium', activeCls: 'bg-tertiary-container border-tertiary text-on-tertiary-container' },
                { value: 'high', label: 'High', activeCls: 'bg-error-container border-error text-error' },
              ] as const
            ).map((opt) => {
              const active = priority === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => setPriority(opt.value)}
                  className={`h-[42px] rounded-full border text-[13px] font-semibold transition-all ${
                    active
                      ? opt.activeCls
                      : 'bg-surface-container-low border-outline-variant/80 text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Task Status */}
        <div>
          <span className="block text-[13.5px] font-semibold text-on-surface mb-2">
            Task Status
          </span>
          <div className="grid grid-cols-3 gap-2">
            {(
              [
                { value: 'todo', label: 'To Do', dot: 'bg-secondary', activeCls: 'bg-secondary-container border-secondary text-on-surface' },
                { value: 'doing', label: 'Doing', dot: 'bg-tertiary', activeCls: 'bg-tertiary-container border-tertiary text-on-surface' },
                { value: 'done', label: 'Done', dot: 'bg-primary', activeCls: 'bg-primary-container border-primary text-on-surface' },
              ] as const
            ).map((opt) => {
              const active = status === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => setStatus(opt.value)}
                  className={`h-[42px] rounded-full border text-[13px] font-semibold flex items-center justify-center gap-1.5 transition-all ${
                    active
                      ? opt.activeCls
                      : 'bg-surface-container-low border-outline-variant/80 text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  <span className={`w-2 h-2 rounded-full ${opt.dot}`} />
                  <span>{opt.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {error && (
          <p className="text-[12px] font-medium text-error bg-error-container/60 border border-error/40 rounded-[10px] px-3 py-2">
            {error}
          </p>
        )}
      </form>

      {/* Sticky Footer Action */}
      <div className="shrink-0 px-4 pt-3 pb-5 pb-safe bg-background border-t border-outline-variant/40">
        <button
          type="submit"
          form="task-form"
          className="w-full h-[52px] rounded-[16px] bg-primary hover:bg-primary/90 active:scale-[0.99] text-on-primary font-semibold text-[15px] flex items-center justify-center gap-2 transition-all shadow-glow-primary"
        >
          <Icon name="save" size={19} />
          <span>{isEditing ? 'Save Changes' : 'Save Task'}</span>
        </button>
      </div>
    </div>
  );
}
