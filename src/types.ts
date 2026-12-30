export type TaskStatus = 'todo' | 'doing' | 'done';
export type TaskPriority = 'low' | 'medium' | 'high';
export type AccentTone = 'primary' | 'secondary' | 'tertiary' | 'neutral';

export interface Member {
  id: string;
  name: string;
  shortName: string;
  initials: string;
  role: string;
  shortRole: string;
  email: string;
  tone: AccentTone;
}

export interface Project {
  id: string;
  name: string;
  team: string;
  description: string;
  dueDate: string; // YYYY-MM-DD
  status: 'In Progress' | 'Planning' | 'Completed';
}

export interface Task {
  id: string;
  projectId: string;
  title: string;
  description: string;
  assigneeId: string;
  dueDate: string; // YYYY-MM-DD
  priority: TaskPriority;
  status: TaskStatus;
}

export interface Activity {
  id: string;
  actor: string;
  action: string;
  target: string;
  timeAgo: string;
  tone: 'primary' | 'secondary' | 'tertiary';
  icon: string;
  taskId?: string;
}

export interface AppNotification {
  id: string;
  type: 'assigned' | 'deadline' | 'completed' | 'activity';
  title: string;
  message: string;
  highlight?: string;
  timeAgo: string;
  unread: boolean;
  tone: 'primary' | 'secondary' | 'tertiary' | 'neutral';
  icon: string;
  taskId?: string;
}

export interface UserProfile {
  name: string;
  email: string;
  initials: string;
  roleBadge: string;
  accountMeta: string;
  semester: string;
  department: string;
}

export interface AppState {
  isAuthenticated: boolean;
  theme: 'dark' | 'light';
  notificationsEnabled: boolean;
  activeProjectId: string;
  user: UserProfile;
  projects: Project[];
  members: Member[];
  tasks: Task[];
  activities: Activity[];
  notifications: AppNotification[];
}
