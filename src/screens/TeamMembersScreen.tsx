import { useState, type FormEvent } from 'react';
import { Avatar } from '../components/Avatar';
import { BottomNav } from '../components/BottomNav';
import { Icon } from '../components/Icon';
import { useApp } from '../context/AppContext';

export function TeamMembersScreen() {
  const { state, addMember } = useApp();
  const [query, setQuery] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const [name, setName] = useState('');
  const [role, setRole] = useState('');
  const [email, setEmail] = useState('');

  const filtered = state.members.filter((m) => {
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return (
      m.name.toLowerCase().includes(q) ||
      m.role.toLowerCase().includes(q) ||
      m.email.toLowerCase().includes(q)
    );
  });

  const handleAdd = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    addMember({
      name,
      role: role || 'AI & DS Contributor',
      email: email || `${name.trim().toLowerCase().replace(/\s+/g, '.')}@aids.edu`,
    });
    setName('');
    setRole('');
    setEmail('');
    setShowAddModal(false);
  };

  const badgeTone = {
    primary: 'bg-primary-container text-primary',
    secondary: 'bg-secondary-container text-on-secondary-container',
    tertiary: 'bg-tertiary-container text-on-tertiary-container',
    neutral: 'bg-surface-container-high text-on-surface-variant',
  };

  return (
    <div className="flex-1 flex flex-col bg-background overflow-hidden relative">
      <div className="flex-1 overflow-y-auto no-scrollbar px-4 pt-5 pb-6 animate-screen-enter">
        {/* Header */}
        <header className="flex items-start justify-between gap-3 pt-safe">
          <div>
            <h1 className="font-display font-bold text-[22px] leading-[28px] text-on-surface">
              Team Members
            </h1>
            <p className="text-[12.5px] text-on-surface-variant">
              AI &amp; DS Team • {state.members.length} Members
            </p>
          </div>
          <button
            type="button"
            onClick={() => setShowAddModal(true)}
            className="shrink-0 h-[38px] px-3.5 rounded-full bg-primary hover:bg-primary/90 text-on-primary text-[12.5px] font-semibold flex items-center gap-1.5 transition-all"
          >
            <Icon name="person_add" size={17} />
            <span>Add Member</span>
          </button>
        </header>

        {/* Search Input */}
        <div className="relative mt-5">
          <Icon
            name="search"
            size={20}
            className="text-on-surface-variant absolute left-3.5 top-1/2 -translate-y-1/2"
          />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search members by name or role..."
            className="w-full h-[48px] pl-11 pr-4 rounded-[14px] bg-surface-container-low border border-outline-variant/80 text-[14px] text-on-surface placeholder:text-outline focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
          />
        </div>

        {/* Member Cards */}
        <section className="mt-4 flex flex-col gap-3">
          {filtered.map((member) => {
            const taskCount = state.tasks.filter((t) => t.assigneeId === member.id).length;
            return (
              <div
                key={member.id}
                className="rounded-[20px] bg-surface-container-low border border-outline-variant/70 p-4 flex items-center gap-3.5"
              >
                <Avatar initials={member.initials} tone={member.tone} size="lg" />
                <div className="min-w-0 flex-1">
                  <h2 className="font-display font-bold text-[16px] leading-tight text-on-surface truncate">
                    {member.name}
                  </h2>
                  <p className="mt-0.5 text-[12.5px] text-on-surface-variant truncate">
                    {member.role}
                  </p>
                </div>
                <span className={`shrink-0 px-3 py-1 rounded-full text-[11.5px] font-semibold ${badgeTone[member.tone]}`}>
                  {taskCount} {taskCount === 1 ? 'Task' : 'Tasks'}
                </span>
              </div>
            );
          })}

          {filtered.length === 0 && (
            <div className="rounded-[20px] bg-surface-container-low border border-outline-variant/60 p-8 text-center">
              <Icon name="person_search" size={32} className="text-on-surface-variant mx-auto" />
              <p className="mt-2 text-[14px] text-on-surface-variant">
                No members match "{query}".
              </p>
            </div>
          )}
        </section>
      </div>

      {/* Add Member Modal Sheet */}
      {showAddModal && (
        <div
          className="absolute inset-0 z-40 bg-black/60 backdrop-blur-sm flex items-end animate-fade-in"
          onClick={() => setShowAddModal(false)}
        >
          <form
            onClick={(e) => e.stopPropagation()}
            onSubmit={handleAdd}
            className="w-full rounded-t-[28px] bg-surface-container-low border-t border-outline-variant p-5 flex flex-col gap-3.5 animate-slide-up"
          >
            <div className="w-10 h-1 rounded-full bg-outline-variant mx-auto mb-1" />
            <div className="flex items-center justify-between">
              <h2 className="font-display font-bold text-[19px] text-on-surface">
                Add Team Member
              </h2>
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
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
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g., Kabir Patel"
                className="w-full h-[46px] px-3.5 rounded-[12px] bg-background border border-outline-variant/80 text-[14px] text-on-surface placeholder:text-outline focus:outline-none focus:border-primary"
              />
            </div>

            <div>
              <label className="block text-[12.5px] font-semibold text-on-surface mb-1.5">
                Role
              </label>
              <input
                type="text"
                value={role}
                onChange={(e) => setRole(e.target.value)}
                placeholder="e.g., Data Engineer • Pipelines"
                className="w-full h-[46px] px-3.5 rounded-[12px] bg-background border border-outline-variant/80 text-[14px] text-on-surface placeholder:text-outline focus:outline-none focus:border-primary"
              />
            </div>

            <div>
              <label className="block text-[12.5px] font-semibold text-on-surface mb-1.5">
                College Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="kabir.patel@aids.edu"
                className="w-full h-[46px] px-3.5 rounded-[12px] bg-background border border-outline-variant/80 text-[14px] text-on-surface placeholder:text-outline focus:outline-none focus:border-primary"
              />
            </div>

            <button
              type="submit"
              className="mt-1 w-full h-[48px] rounded-[14px] bg-primary text-on-primary font-semibold text-[14.5px] flex items-center justify-center gap-2 shadow-glow-primary"
            >
              <Icon name="person_add" size={18} />
              <span>Add to Team</span>
            </button>
          </form>
        </div>
      )}

      <BottomNav />
    </div>
  );
}
