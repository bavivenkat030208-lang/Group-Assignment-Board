import type { AppState } from '../types';

export const SEED_STATE: AppState = {
  isAuthenticated: true,
  theme: 'dark',
  notificationsEnabled: true,
  activeProjectId: 'proj-1',
  user: {
    name: 'Aarav Sharma',
    email: 'aarav.sharma@aids.edu',
    initials: 'AS',
    roleBadge: 'AI & DS Team Lead',
    accountMeta: 'B.Tech AI & DS • Semester 6',
    semester: 'Semester 6',
    department: 'B.Tech Artificial Intelligence & Data Science',
  },
  projects: [
    {
      id: 'proj-1',
      name: 'College Assignment',
      team: 'AI & DS Team',
      description:
        'End-to-end Predictive Analytics & ML Pipeline with interactive evaluation dashboard and Appathon presentation.',
      dueDate: '2027-01-05',
      status: 'In Progress',
    },
    {
      id: 'proj-2',
      name: 'Appathon Backend API',
      team: 'AI & DS Team',
      description:
        'FastAPI inference service with model versioning, batch prediction endpoints, and automated pytest checks.',
      dueDate: '2027-01-12',
      status: 'In Progress',
    },
    {
      id: 'proj-3',
      name: 'Data Pipeline Docs',
      team: 'AI & DS Team',
      description:
        'Reproducible ETL architecture diagram, feature dictionary, and final methodology report for jury review.',
      dueDate: '2027-01-18',
      status: 'Planning',
    },
  ],
  members: [
    {
      id: 'm-aarav',
      name: 'Aarav Sharma',
      shortName: 'Aarav S.',
      initials: 'AS',
      role: 'Team Lead • Data Modeling',
      shortRole: 'Team Lead',
      email: 'aarav.sharma@aids.edu',
      tone: 'primary',
    },
    {
      id: 'm-priya',
      name: 'Priya Nair',
      shortName: 'Priya N.',
      initials: 'PN',
      role: 'ML Engineer • Evaluation',
      shortRole: 'ML Eng',
      email: 'priya.nair@aids.edu',
      tone: 'secondary',
    },
    {
      id: 'm-rohan',
      name: 'Rohan Verma',
      shortName: 'Rohan V.',
      initials: 'RV',
      role: 'Backend & API Integration',
      shortRole: 'Backend',
      email: 'rohan.verma@aids.edu',
      tone: 'tertiary',
    },
    {
      id: 'm-meera',
      name: 'Meera Iyer',
      shortName: 'Meera I.',
      initials: 'MI',
      role: 'UI Design & Pitch Deck',
      shortRole: 'UI & Deck',
      email: 'meera.iyer@aids.edu',
      tone: 'neutral',
    },
  ],
  // Exact counts matching Stitch screens: 12 total -> 5 Done (42%), 3 Doing, 4 To Do
  // Member breakdown: Aarav 2/3, Priya 2/4, Rohan 1/3, Meera 0/2
  tasks: [
    // TO DO (4)
    {
      id: 'TASK-01',
      projectId: 'proj-1',
      title: 'Design Appathon Pitch Deck',
      description:
        'Create a crisp 10-slide presentation highlighting problem framing, dataset insights, model metrics, and live app demo flow.',
      assigneeId: 'm-meera',
      dueDate: '2027-01-03',
      priority: 'high',
      status: 'todo',
    },
    {
      id: 'TASK-02',
      projectId: 'proj-1',
      title: 'Write Unit Tests for API',
      description:
        'Cover inference endpoint validation, missing-feature handling, and response schema checks using pytest.',
      assigneeId: 'm-rohan',
      dueDate: '2027-01-04',
      priority: 'medium',
      status: 'todo',
    },
    {
      id: 'TASK-03',
      projectId: 'proj-1',
      title: 'Draft Architecture Diagram',
      description:
        'Illustrate data ingestion, preprocessing pipeline, Random Forest training loop, and React mobile client flow.',
      assigneeId: 'm-meera',
      dueDate: '2027-01-05',
      priority: 'low',
      status: 'todo',
    },
    {
      id: 'TASK-08',
      projectId: 'proj-1',
      title: 'Benchmark XGBoost Baseline',
      description:
        'Run quick baseline comparison against Random Forest on identical validation folds and log F1 and ROC-AUC.',
      assigneeId: 'm-priya',
      dueDate: '2027-01-02',
      priority: 'medium',
      status: 'todo',
    },

    // DOING (3)
    {
      id: 'TASK-04',
      projectId: 'proj-1',
      title: 'Train Random Forest Model',
      description:
        'Run 5-fold cross-validation on the normalized student dataset, tune hyperparameters, and export feature importance metrics.',
      assigneeId: 'm-aarav',
      dueDate: '2026-12-31',
      priority: 'high',
      status: 'doing',
    },
    {
      id: 'TASK-05',
      projectId: 'proj-1',
      title: 'Build Evaluation Dashboard',
      description:
        'Visualize confusion matrix, precision-recall curve, and feature importance charts inside the interactive evaluation view.',
      assigneeId: 'm-priya',
      dueDate: '2027-01-02',
      priority: 'high',
      status: 'doing',
    },
    {
      id: 'TASK-06',
      projectId: 'proj-1',
      title: 'Integrate FastAPI Endpoint',
      description:
        'Connect the trained scikit-learn pipeline artifact to the REST prediction endpoint with CORS and request logging.',
      assigneeId: 'm-rohan',
      dueDate: '2027-01-03',
      priority: 'medium',
      status: 'doing',
    },

    // DONE (5)
    {
      id: 'TASK-07',
      projectId: 'proj-1',
      title: 'Clean & Normalize Dataset',
      description:
        'Remove duplicate student records, impute missing numeric values using median strategy, and apply standard scaling.',
      assigneeId: 'm-priya',
      dueDate: '2026-12-28',
      priority: 'high',
      status: 'done',
    },
    {
      id: 'TASK-09',
      projectId: 'proj-1',
      title: 'Exploratory Data Analysis',
      description:
        'Generate correlation heatmaps, class balance reports, and outlier box plots for the raw academic performance dataset.',
      assigneeId: 'm-aarav',
      dueDate: '2026-12-26',
      priority: 'medium',
      status: 'done',
    },
    {
      id: 'TASK-10',
      projectId: 'proj-1',
      title: 'Feature Selection Pipeline',
      description:
        'Select top predictive indicators via mutual information and recursive feature elimination to reduce overfitting.',
      assigneeId: 'm-aarav',
      dueDate: '2026-12-28',
      priority: 'medium',
      status: 'done',
    },
    {
      id: 'TASK-11',
      projectId: 'proj-1',
      title: 'Confusion Matrix Script',
      description:
        'Automate export of normalized confusion matrix PNGs and per-class precision/recall JSON summaries.',
      assigneeId: 'm-priya',
      dueDate: '2026-12-26',
      priority: 'low',
      status: 'done',
    },
    {
      id: 'TASK-12',
      projectId: 'proj-1',
      title: 'Set Up Repository & CI',
      description:
        'Configure GitHub branch rules, lint checks, pre-commit hooks, and shared environment requirements file.',
      assigneeId: 'm-rohan',
      dueDate: '2026-12-25',
      priority: 'low',
      status: 'done',
    },
  ],
  activities: [
    {
      id: 'act-1',
      actor: 'Priya Nair',
      action: 'completed',
      target: 'Clean Dataset',
      timeAgo: '15 mins ago',
      tone: 'primary',
      icon: 'task_alt',
      taskId: 'TASK-07',
    },
    {
      id: 'act-2',
      actor: 'Rohan Verma',
      action: 'joined',
      target: 'API Unit Tests',
      timeAgo: '1 hour ago',
      tone: 'secondary',
      icon: 'assignment_ind',
      taskId: 'TASK-02',
    },
    {
      id: 'act-3',
      actor: 'Aarav Sharma',
      action: 'started',
      target: 'Train Random Forest Model',
      timeAgo: '3 hours ago',
      tone: 'tertiary',
      icon: 'play_circle',
      taskId: 'TASK-04',
    },
  ],
  notifications: [
    {
      id: 'notif-1',
      type: 'assigned',
      title: 'New Task Assigned',
      message: 'You were assigned Train Random Forest Model in College Assignment.',
      highlight: 'Train Random Forest Model',
      timeAgo: '5m ago',
      unread: true,
      tone: 'secondary',
      icon: 'assignment_ind',
      taskId: 'TASK-04',
    },
    {
      id: 'notif-2',
      type: 'deadline',
      title: 'Deadline Reminder',
      message: 'Train Random Forest Model is due on Dec 31, 2026.',
      highlight: 'Train Random Forest Model',
      timeAgo: '1h ago',
      unread: true,
      tone: 'tertiary',
      icon: 'schedule',
      taskId: 'TASK-04',
    },
    {
      id: 'notif-3',
      type: 'completed',
      title: 'Task Completed',
      message: 'Priya Nair marked Clean & Normalize Dataset as Done.',
      highlight: 'Clean & Normalize Dataset',
      timeAgo: '3h ago',
      unread: true,
      tone: 'primary',
      icon: 'task_alt',
      taskId: 'TASK-07',
    },
    {
      id: 'notif-4',
      type: 'activity',
      title: 'Activity Update',
      message: 'Meera Iyer uploaded wireframes for the Appathon pitch deck.',
      timeAgo: 'Yesterday',
      unread: false,
      tone: 'neutral',
      icon: 'chat',
      taskId: 'TASK-01',
    },
  ],
};

export const MONTH_SHORT = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
export const MONTH_LONG = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

export function formatShortDue(isoDate: string): string {
  const [y, m, d] = isoDate.split('-').map(Number);
  if (!y || !m || !d) return isoDate;
  return `${MONTH_SHORT[m - 1]} ${String(d).padStart(2, '0')}`;
}

export function formatLongDue(isoDate: string): string {
  const [y, m, d] = isoDate.split('-').map(Number);
  if (!y || !m || !d) return isoDate;
  return `${MONTH_SHORT[m - 1]} ${String(d).padStart(2, '0')}, ${y}`;
}

export function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'TT';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

export function getShortName(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length <= 1) return name.trim();
  return `${parts[0]} ${parts[parts.length - 1][0]}.`;
}
