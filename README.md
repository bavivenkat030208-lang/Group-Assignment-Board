# TeamTask — Mobile App (All 14 Screens)

A complete, interactive mobile-first web app (PWA) built from the 14 Stitch screens in `stitch_teamtask_mobile_ui_design`.

## Tech Stack
- **React 18** + **TypeScript** + **Vite 6**
- **Tailwind CSS 3** with exact TeamTask design tokens (Midnight Navy dark theme + Daylight Slate light theme)
- **React Router (HashRouter)** for smooth navigation across all 14 screens
- **LocalStorage persistence** for tasks, members, notifications, profile, and theme preferences
- **PWA manifest & SVG app icon** (`public/manifest.json`, `public/icon.svg`)

## All 14 Included Screens
1. **Splash Screen** (`#/`) — Animated branding, syncing status, auto-advances to Onboarding
2. **Welcome / Onboarding** (`#/onboarding`) — Extracted hero illustration, 3 interactive slides, Get Started / Login / Sign Up
3. **Login Screen** (`#/login`) — Email & password validation, visibility toggle, Forgot Password toast
4. **Sign Up Screen** (`#/signup`) — Full student registration with validation and password match check
5. **Home Dashboard** (`#/home`) — Live group overview (`42%`), quick actions, recent activities, notification badge
6. **Project Overview** (`#/projects`) — Project switcher, progress bar, Total/Completed/Pending stats, team preview grid
7. **Team Members** (`#/members`) — Live search, dynamic task counts, Add Member modal sheet
8. **Task Board** (`#/tasks`) — Grouped To Do / Doing / Done lanes with live task counts
9. **Add / Edit New Task** (`#/tasks/new`) — Full form for creating or editing tasks (member, due date, priority, status)
10. **Task Details** (`#/tasks/:id`) — Full task view, status switcher, Update Status, Edit Task, Delete confirmation
11. **Notifications** (`#/notifications`) — Unread indicators, Mark all read, tap to open linked task
12. **Calendar** (`#/calendar`) — Interactive 2-week calendar with colored deadline dots and upcoming list
13. **Progress & Reports** (`#/reports`) — Live SVG donut chart, stacked status breakdown, member-wise progress bars
14. **Profile & Settings** (`#/profile`) — Edit Profile modal, Account Information accordion, Dark/Light Theme toggle, Notifications toggle, Logout

## Run Locally
```bash
npm.cmd install
npm.cmd run dev
```

To build for production:
```bash
npm.cmd run build
npm.cmd run preview
```

> **Tip**: On mobile browsers (Chrome/Safari), use **Add to Home Screen** to install TeamTask as a standalone app. On desktop, the app renders inside a centered mobile frame alongside a collapsible **All 14 Screens** quick-switcher rail.
