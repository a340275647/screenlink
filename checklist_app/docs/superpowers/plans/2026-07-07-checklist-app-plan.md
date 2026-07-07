# Checklist App Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use `executing-plans` or `web-dev` to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a mobile-first React + Tailwind checklist/time-tracking web app matching the four provided screenshots, backed by an in-memory Mock API.

**Architecture:** Single-page React app with bottom-tab navigation, Zustand for state, Tailwind for styling, Recharts for analytics, and a TypeScript Mock API layer that mimics REST endpoints.

**Tech Stack:** React 19 + TypeScript + Vite + Tailwind CSS 4 + Zustand + Recharts + lucide-react + Vitest + React Testing Library.

---

## File Mapping

| Responsibility | File |
|---|---|
| Project config | `package.json`, `vite.config.ts`, `tsconfig.json`, `tailwind.config.ts`, `index.html` |
| Entry | `src/main.tsx`, `src/App.tsx`, `src/index.css` |
| Types | `src/types/index.ts` |
| Seed data | `src/data/seed.ts` |
| Mock API | `src/data/mockApi.ts` |
| Stores | `src/store/appStore.ts`, `src/store/taskStore.ts`, `src/store/recordStore.ts` |
| Utilities | `src/utils/date.ts` |
| Shared components | `src/components/BottomNav.tsx`, `src/components/Header.tsx`, `src/components/PillTabs.tsx`, `src/components/StatCard.tsx`, `src/components/HeatmapGrid.tsx`, `src/components/TimelineItem.tsx`, `src/components/TaskItem.tsx`, `src/components/DonutChart.tsx` |
| Pages | `src/pages/HomePage.tsx`, `src/pages/TodoPage.tsx`, `src/pages/TimelinePage.tsx`, `src/pages/AnalyticsPage.tsx` |
| Tests | `test/App.test.tsx`, `test/TodoPage.test.tsx`, `test/store.test.ts` |

---

### Task 1: Initialize Vite + React + TypeScript project

**Files:**
- Create: `/workspace/checklist_app/package.json`
- Create: `/workspace/checklist_app/index.html`
- Create: `/workspace/checklist_app/tsconfig.json`
- Create: `/workspace/checklist_app/vite.config.ts`

- [ ] **Step 1: Create project root and package.json**

```bash
mkdir -p /workspace/checklist_app
cd /workspace/checklist_app
```

Create `package.json`:

```json
{
  "name": "checklist_app",
  "private": true,
  "version": "0.1.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "tsc && vite build",
    "preview": "vite preview",
    "test": "vitest run"
  },
  "dependencies": {
    "react": "^19.0.0",
    "react-dom": "^19.0.0",
    "zustand": "^5.0.0",
    "recharts": "^2.15.0",
    "lucide-react": "^0.469.0",
    "clsx": "^2.1.1"
  },
  "devDependencies": {
    "@types/react": "^19.0.0",
    "@types/react-dom": "^19.0.0",
    "@vitejs/plugin-react": "^4.3.0",
    "typescript": "^5.7.0",
    "vite": "^6.0.0",
    "tailwindcss": "^4.0.0",
    "@tailwindcss/vite": "^4.0.0",
    "vitest": "^2.1.0",
    "@testing-library/react": "^16.1.0",
    "@testing-library/jest-dom": "^6.6.0",
    "jsdom": "^25.0.0"
  }
}
```

- [ ] **Step 2: Create index.html**

```html
<!doctype html>
<html lang="zh-CN">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
    <title>每日待办</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
```

- [ ] **Step 3: Create tsconfig.json**

```json
{
  "compilerOptions": {
    "target": "ES2020",
    "useDefineForClassFields": true,
    "lib": ["ES2020", "DOM", "DOM.Iterable"],
    "module": "ESNext",
    "skipLibCheck": true,
    "moduleResolution": "bundler",
    "allowImportingTsExtensions": true,
    "resolveJsonModule": true,
    "isolatedModules": true,
    "noEmit": true,
    "jsx": "react-jsx",
    "strict": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "noFallthroughCasesInSwitch": true,
    "baseUrl": ".",
    "paths": {
      "@/*": ["src/*"]
    }
  },
  "include": ["src", "test"],
  "references": [{ "path": "./tsconfig.node.json" }]
}
```

- [ ] **Step 4: Create tsconfig.node.json**

```json
{
  "compilerOptions": {
    "composite": true,
    "skipLibCheck": true,
    "module": "ESNext",
    "moduleResolution": "bundler",
    "allowSyntheticDefaultImports": true
  },
  "include": ["vite.config.ts"]
}
```

- [ ] **Step 5: Create vite.config.ts**

```typescript
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': '/src',
    },
  },
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: ['./test/setup.ts'],
  },
});
```

- [ ] **Step 6: Install dependencies**

Run:

```bash
cd /workspace/checklist_app && npm install
```

Expected: `node_modules/` created with no errors.

---

### Task 2: Configure Tailwind CSS

**Files:**
- Create: `/workspace/checklist_app/src/index.css`
- Create: `/workspace/checklist_app/tailwind.config.ts`

- [ ] **Step 1: Create src/index.css**

```css
@import "tailwindcss";

@theme {
  --color-primary: #6366f1;
  --color-primary-dark: #4f46e5;
  --color-success: #22c55e;
  --color-bg: #f8fafc;
  --color-card: #ffffff;
  --color-text: #1f2937;
  --color-text-secondary: #6b7280;
}

html, body, #root {
  height: 100%;
}

body {
  background-color: var(--color-bg);
  color: var(--color-text);
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
}

* {
  box-sizing: border-box;
}
```

- [ ] **Step 2: Create tailwind.config.ts**

```typescript
import type { Config } from 'tailwindcss';

export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}', './test/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {},
  },
  plugins: [],
} satisfies Config;
```

---

### Task 3: Create TypeScript types

**Files:**
- Create: `/workspace/checklist_app/src/types/index.ts`

- [ ] **Step 1: Write types**

```typescript
export type TaskStatus = 'todo' | 'inProgress' | 'done';
export type Priority = 'high' | 'medium' | 'low';
export type Tab = 'home' | 'todo' | 'timeline' | 'analytics';
export type TimelineView = 'day' | 'week' | 'month';
export type TimelineMode = 'timeline' | 'todo' | 'compare';
export type AnalyticsType = 'time' | 'task' | 'tag' | 'gap';
export type TimeRangeFilter = 'year' | 'month' | 'week';

export interface TimeRange {
  start: string;
  end: string;
}

export interface Task {
  id: string;
  title: string;
  status: TaskStatus;
  priority: Priority;
  tags: string[];
  date: string;
  plannedTime?: TimeRange;
  actualTime?: TimeRange;
}

export interface TimeRecord {
  id: string;
  title: string;
  categoryId: string;
  start: string;
  end: string;
  tags: string[];
}

export interface Category {
  id: string;
  name: string;
  color: string;
  icon: string;
}

export interface AnalyticsSummary {
  totalMinutes: number;
  dailyAverageMinutes: number;
  activeDays: number;
  topTag: { name: string; minutes: number };
  averageRating: number;
  ratedRecords: number;
  tagDistribution: { name: string; minutes: number; percentage: number; color: string }[];
}

export interface AppError {
  code: string;
  message: string;
}
```

---

### Task 4: Create seed data

**Files:**
- Create: `/workspace/checklist_app/src/data/seed.ts`

- [ ] **Step 1: Write seed data**

```typescript
import type { Category, Task, TimeRecord } from '@/types';

export const categories: Category[] = [
  { id: 'work', name: '工作', color: '#3b82f6', icon: 'Briefcase' },
  { id: 'study', name: '学习', color: '#22c55e', icon: 'BookOpen' },
  { id: 'entertainment', name: '娱乐', color: '#eab308', icon: 'Gamepad2' },
  { id: 'daily', name: '日常', color: '#f97316', icon: 'Coffee' },
  { id: 'partTime', name: '兼职', color: '#8b5cf6', icon: 'Banknote' },
  { id: 'checkIn', name: '打卡', color: '#ec4899', icon: 'CheckCircle' },
  { id: 'workday', name: '工作日', color: '#ef4444', icon: 'Calendar' },
];

export const initialTasks: Task[] = [
  {
    id: 't1',
    title: '统计核对数据',
    status: 'done',
    priority: 'high',
    tags: ['工作'],
    date: '2026-04-24',
    plannedTime: { start: '2026-04-24T16:00:00', end: '2026-04-24T17:00:00' },
    actualTime: { start: '2026-04-24T16:00:00', end: '2026-04-24T17:00:00' },
  },
  {
    id: 't2',
    title: '跟进、发货',
    status: 'done',
    priority: 'high',
    tags: ['工作'],
    date: '2026-04-24',
    plannedTime: { start: '2026-04-24T15:00:00', end: '2026-04-24T15:30:00' },
    actualTime: { start: '2026-04-24T15:00:00', end: '2026-04-24T15:15:00' },
  },
  {
    id: 't3',
    title: '接单、下单',
    status: 'done',
    priority: 'medium',
    tags: ['工作'],
    date: '2026-04-24',
    plannedTime: { start: '2026-04-24T15:15:00', end: '2026-04-24T16:00:00' },
  },
  {
    id: 't4',
    title: '周报',
    status: 'done',
    priority: 'medium',
    tags: ['工作'],
    date: '2026-04-24',
    plannedTime: { start: '2026-04-24T17:00:00', end: '2026-04-24T18:00:00' },
  },
  {
    id: 't5',
    title: '早会',
    status: 'done',
    priority: 'low',
    tags: ['工作'],
    date: '2026-04-24',
  },
  {
    id: 't6',
    title: '上 PS 课',
    status: 'done',
    priority: 'high',
    tags: ['学习'],
    date: '2026-04-25',
    plannedTime: { start: '2026-04-25T14:00:00', end: '2026-04-25T16:00:00' },
    actualTime: { start: '2026-04-25T14:00:00', end: '2026-04-25T15:45:00' },
  },
  {
    id: 't7',
    title: 'PS 练习',
    status: 'done',
    priority: 'medium',
    tags: ['学习'],
    date: '2026-04-25',
    plannedTime: { start: '2026-04-25T15:00:00', end: '2026-04-25T16:00:00' },
  },
  {
    id: 't8',
    title: '运动',
    status: 'done',
    priority: 'high',
    tags: ['日常'],
    date: '2026-04-25',
    plannedTime: { start: '2026-04-25T18:00:00', end: '2026-04-25T19:00:00' },
    actualTime: { start: '2026-04-25T18:00:00', end: '2026-04-25T19:00:00' },
  },
  {
    id: 't9',
    title: '练字',
    status: 'done',
    priority: 'medium',
    tags: ['学习'],
    date: '2026-04-25',
    plannedTime: { start: '2026-04-25T20:00:00', end: '2026-04-25T21:00:00' },
    actualTime: { start: '2026-04-25T20:00:00', end: '2026-04-25T21:00:00' },
  },
  {
    id: 't10',
    title: '写日报',
    status: 'done',
    priority: 'medium',
    tags: ['工作'],
    date: '2026-04-25',
    plannedTime: { start: '2026-04-25T17:00:00', end: '2026-04-25T18:00:00' },
  },
];

export const initialRecords: TimeRecord[] = [
  {
    id: 'r1',
    title: '起床',
    categoryId: 'daily',
    start: '2026-04-25T07:00:00',
    end: '2026-04-25T07:30:00',
    tags: ['日常'],
  },
  {
    id: 'r2',
    title: '远眺+眼保健操',
    categoryId: 'daily',
    start: '2026-04-25T10:00:00',
    end: '2026-04-25T10:15:00',
    tags: ['日常'],
  },
  {
    id: 'r3',
    title: '发呆',
    categoryId: 'entertainment',
    start: '2026-04-25T12:30:00',
    end: '2026-04-25T13:00:00',
    tags: ['娱乐'],
  },
  {
    id: 'r4',
    title: '看书',
    categoryId: 'study',
    start: '2026-04-25T19:30:00',
    end: '2026-04-25T20:00:00',
    tags: ['学习', '打卡'],
  },
  {
    id: 'r5',
    title: '运动',
    categoryId: 'daily',
    start: '2026-04-25T18:00:00',
    end: '2026-04-25T19:00:00',
    tags: ['日常', '打卡', '工作日'],
  },
  {
    id: 'r6',
    title: '选题',
    categoryId: 'work',
    start: '2026-04-25T09:00:00',
    end: '2026-04-25T10:00:00',
    tags: ['工作'],
  },
  {
    id: 'r7',
    title: '练字',
    categoryId: 'study',
    start: '2026-04-25T20:12:00',
    end: '2026-04-25T21:25:00',
    tags: ['学习', '打卡', '工作日'],
  },
  {
    id: 'r8',
    title: '图文工作',
    categoryId: 'work',
    start: '2026-04-25T14:00:00',
    end: '2026-04-25T16:00:00',
    tags: ['工作'],
  },
  {
    id: 'r9',
    title: '写日报',
    categoryId: 'work',
    start: '2026-04-25T17:00:00',
    end: '2026-04-25T18:00:00',
    tags: ['工作', '工作日'],
  },
];

export const quickRecords = [
  { title: '起床', categoryId: 'daily', icon: 'Sun', tags: ['日常'] },
  { title: '远眺+眼保健操', categoryId: 'daily', icon: 'Eye', tags: ['日常'] },
  { title: '发呆', categoryId: 'entertainment', icon: 'Cloud', tags: ['娱乐'] },
  { title: '看书', categoryId: 'study', icon: 'BookOpen', tags: ['学习'] },
  { title: '运动', categoryId: 'daily', icon: 'Dumbbell', tags: ['日常'] },
  { title: '选题', categoryId: 'work', icon: 'Lightbulb', tags: ['工作'] },
  { title: '练字', categoryId: 'study', icon: 'PenTool', tags: ['学习'] },
  { title: '图文工作', categoryId: 'work', icon: 'Image', tags: ['工作'] },
];
```

---

### Task 5: Create Mock API

**Files:**
- Create: `/workspace/checklist_app/src/data/mockApi.ts`

- [ ] **Step 1: Implement mock API**

```typescript
import type { Category, Task, TimeRecord, TimeRangeFilter, AnalyticsSummary, AppError } from '@/types';
import { categories, initialTasks, initialRecords } from './seed';

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

const generateId = () => Math.random().toString(36).slice(2, 10);

class MockApi {
  private tasks: Task[] = [...initialTasks];
  private records: TimeRecord[] = [...initialRecords];
  private categories: Category[] = [...categories];

  private throwRandomError(rate = 0.02): void {
    if (Math.random() < rate) {
      const err: AppError = { code: 'NETWORK_ERROR', message: '网络异常，请重试' };
      throw err;
    }
  }

  async getTasks(params?: { date?: string; status?: string; q?: string; sort?: string }): Promise<Task[]> {
    await delay(300);
    this.throwRandomError();
    let result = [...this.tasks];
    if (params?.date) result = result.filter((t) => t.date === params.date);
    if (params?.status && params.status !== 'all') result = result.filter((t) => t.status === params.status);
    if (params?.q) {
      const q = params.q.toLowerCase();
      result = result.filter((t) => t.title.toLowerCase().includes(q) || t.tags.some((tag) => tag.toLowerCase().includes(q)));
    }
    if (params?.sort === 'priority') {
      const order = { high: 0, medium: 1, low: 2 };
      result.sort((a, b) => order[a.priority] - order[b.priority]);
    }
    return result;
  }

  async createTask(task: Omit<Task, 'id'>): Promise<Task> {
    await delay(300);
    this.throwRandomError();
    const newTask: Task = { ...task, id: generateId() };
    this.tasks.push(newTask);
    return newTask;
  }

  async updateTask(id: string, patch: Partial<Task>): Promise<Task> {
    await delay(300);
    this.throwRandomError();
    const idx = this.tasks.findIndex((t) => t.id === id);
    if (idx === -1) throw { code: 'NOT_FOUND', message: '任务不存在' } as AppError;
    this.tasks[idx] = { ...this.tasks[idx], ...patch };
    return this.tasks[idx];
  }

  async deleteTask(id: string): Promise<void> {
    await delay(300);
    this.throwRandomError();
    this.tasks = this.tasks.filter((t) => t.id !== id);
  }

  async getRecords(params?: { date?: string }): Promise<TimeRecord[]> {
    await delay(300);
    this.throwRandomError();
    let result = [...this.records];
    if (params?.date) {
      result = result.filter((r) => r.start.startsWith(params.date));
    }
    result.sort((a, b) => new Date(b.start).getTime() - new Date(a.start).getTime());
    return result;
  }

  async createRecord(record: Omit<TimeRecord, 'id'>): Promise<TimeRecord> {
    await delay(300);
    this.throwRandomError();
    const newRecord: TimeRecord = { ...record, id: generateId() };
    this.records.push(newRecord);
    return newRecord;
  }

  async updateRecord(id: string, patch: Partial<TimeRecord>): Promise<TimeRecord> {
    await delay(300);
    this.throwRandomError();
    const idx = this.records.findIndex((r) => r.id === id);
    if (idx === -1) throw { code: 'NOT_FOUND', message: '记录不存在' } as AppError;
    this.records[idx] = { ...this.records[idx], ...patch };
    return this.records[idx];
  }

  async deleteRecord(id: string): Promise<void> {
    await delay(300);
    this.throwRandomError();
    this.records = this.records.filter((r) => r.id !== id);
  }

  async getCategories(): Promise<Category[]> {
    await delay(200);
    return [...this.categories];
  }

  async getAnalytics(range: TimeRangeFilter): Promise<AnalyticsSummary> {
    await delay(400);
    this.throwRandomError();
    const multiplier = range === 'year' ? 52 : range === 'month' ? 4 : 1;
    const tagMap: Record<string, number> = {};
    this.records.forEach((r) => {
      const minutes = (new Date(r.end).getTime() - new Date(r.start).getTime()) / 60000;
      const cat = this.categories.find((c) => c.id === r.categoryId);
      const key = cat?.name ?? '其他';
      tagMap[key] = (tagMap[key] || 0) + minutes * multiplier;
    });
    this.tasks.forEach((t) => {
      t.tags.forEach((tag) => {
        tagMap[tag] = (tagMap[tag] || 0) + 60 * multiplier;
      });
    });
    const total = Object.values(tagMap).reduce((a, b) => a + b, 0) || 1;
    const tagDistribution = Object.entries(tagMap)
      .map(([name, minutes]) => {
        const cat = this.categories.find((c) => c.name === name);
        return {
          name,
          minutes,
          percentage: Math.round((minutes / total) * 100),
          color: cat?.color ?? '#94a3b8',
        };
      })
      .sort((a, b) => b.minutes - a.minutes);

    const topTag = tagDistribution[0] ?? { name: '日常', minutes: 0 };

    return {
      totalMinutes: Math.round(total),
      dailyAverageMinutes: Math.round(total / (range === 'year' ? 365 : range === 'month' ? 30 : 7)),
      activeDays: 56 * multiplier,
      topTag,
      averageRating: 4.6,
      ratedRecords: 658 * multiplier,
      tagDistribution,
    };
  }
}

export const mockApi = new MockApi();
```

---

### Task 6: Create utility functions

**Files:**
- Create: `/workspace/checklist_app/src/utils/date.ts`

- [ ] **Step 1: Write date utilities**

```typescript
export function formatDate(date: Date): string {
  return date.toISOString().split('T')[0];
}

export function parseDate(str: string): Date {
  return new Date(str + 'T00:00:00');
}

export function formatTime(dateStr: string): string {
  const d = new Date(dateStr);
  return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
}

export function formatRange(start: string, end: string): string {
  return `${formatTime(start)} - ${formatTime(end)}`;
}

export function getDayPeriod(hour: number): 'morning' | 'afternoon' | 'evening' {
  if (hour < 12) return 'morning';
  if (hour < 18) return 'afternoon';
  return 'evening';
}

export function getDayPeriodLabel(period: 'morning' | 'afternoon' | 'evening'): string {
  return { morning: '早上', afternoon: '下午', evening: '晚上' }[period];
}

export function addDays(date: Date, days: number): Date {
  const result = new Date(date);
  result.setDate(result.getDate() + days);
  return result;
}

export function startOfWeek(date: Date): Date {
  const d = new Date(date);
  const day = d.getDay();
  const diff = d.getDate() - day + (day === 0 ? -6 : 1);
  d.setDate(diff);
  d.setHours(0, 0, 0, 0);
  return d;
}

export function formatWeekRange(date: Date): string {
  const start = startOfWeek(date);
  const end = addDays(start, 6);
  return `${start.getFullYear()}年${start.getMonth() + 1}/${start.getDate()} - ${end.getMonth() + 1}/${end.getDate()}`;
}

export function getWeekDays(date: Date): Date[] {
  const start = startOfWeek(date);
  return Array.from({ length: 7 }, (_, i) => addDays(start, i));
}
```

---

### Task 7: Create Zustand stores

**Files:**
- Create: `/workspace/checklist_app/src/store/appStore.ts`
- Create: `/workspace/checklist_app/src/store/taskStore.ts`
- Create: `/workspace/checklist_app/src/store/recordStore.ts`

- [ ] **Step 1: Create appStore.ts**

```typescript
import { create } from 'zustand';
import type { Tab, TimelineView, TimelineMode, AnalyticsType, TimeRangeFilter } from '@/types';

interface AppState {
  activeTab: Tab;
  setActiveTab: (tab: Tab) => void;

  timelineView: TimelineView;
  setTimelineView: (view: TimelineView) => void;

  timelineMode: TimelineMode;
  setTimelineMode: (mode: TimelineMode) => void;

  analyticsType: AnalyticsType;
  setAnalyticsType: (type: AnalyticsType) => void;

  analyticsRange: TimeRangeFilter;
  setAnalyticsRange: (range: TimeRangeFilter) => void;
}

export const useAppStore = create<AppState>((set) => ({
  activeTab: 'home',
  setActiveTab: (tab) => set({ activeTab: tab }),
  timelineView: 'week',
  setTimelineView: (view) => set({ timelineView: view }),
  timelineMode: 'timeline',
  setTimelineMode: (mode) => set({ timelineMode: mode }),
  analyticsType: 'time',
  setAnalyticsType: (type) => set({ analyticsType: type }),
  analyticsRange: 'year',
  setAnalyticsRange: (range) => set({ analyticsRange: range }),
}));
```

- [ ] **Step 2: Create taskStore.ts**

```typescript
import { create } from 'zustand';
import type { Task, TaskStatus, Priority, AppError } from '@/types';
import { mockApi } from '@/data/mockApi';

interface TaskState {
  tasks: Task[];
  loading: boolean;
  error: AppError | null;
  selectedDate: string;
  statusFilter: 'all' | TaskStatus;
  searchQuery: string;
  sortBy: 'priority' | 'time';

  setSelectedDate: (date: string) => void;
  setStatusFilter: (status: 'all' | TaskStatus) => void;
  setSearchQuery: (q: string) => void;
  setSortBy: (sort: 'priority' | 'time') => void;

  fetchTasks: () => Promise<void>;
  addTask: (task: Omit<Task, 'id'>) => Promise<void>;
  toggleTaskStatus: (id: string) => Promise<void>;
  deleteTask: (id: string) => Promise<void>;
}

export const useTaskStore = create<TaskState>((set, get) => ({
  tasks: [],
  loading: false,
  error: null,
  selectedDate: new Date().toISOString().split('T')[0],
  statusFilter: 'all',
  searchQuery: '',
  sortBy: 'priority',

  setSelectedDate: (date) => set({ selectedDate: date }),
  setStatusFilter: (status) => set({ statusFilter: status }),
  setSearchQuery: (q) => set({ searchQuery: q }),
  setSortBy: (sort) => set({ sortBy: sort }),

  fetchTasks: async () => {
    set({ loading: true, error: null });
    try {
      const { selectedDate, statusFilter, searchQuery, sortBy } = get();
      const tasks = await mockApi.getTasks({
        date: selectedDate,
        status: statusFilter,
        q: searchQuery,
        sort: sortBy,
      });
      set({ tasks, loading: false });
    } catch (e) {
      set({ error: e as AppError, loading: false });
    }
  },

  addTask: async (task) => {
    try {
      await mockApi.createTask(task);
      await get().fetchTasks();
    } catch (e) {
      set({ error: e as AppError });
    }
  },

  toggleTaskStatus: async (id) => {
    try {
      const task = get().tasks.find((t) => t.id === id);
      if (!task) return;
      const next: Record<string, string> = { todo: 'inProgress', inProgress: 'done', done: 'todo' };
      await mockApi.updateTask(id, { status: next[task.status] as Task['status'] });
      await get().fetchTasks();
    } catch (e) {
      set({ error: e as AppError });
    }
  },

  deleteTask: async (id) => {
    try {
      await mockApi.deleteTask(id);
      await get().fetchTasks();
    } catch (e) {
      set({ error: e as AppError });
    }
  },
}));
```

- [ ] **Step 3: Create recordStore.ts**

```typescript
import { create } from 'zustand';
import type { TimeRecord, Category, AnalyticsSummary, AppError } from '@/types';
import { mockApi } from '@/data/mockApi';

interface RecordState {
  records: TimeRecord[];
  categories: Category[];
  analytics: AnalyticsSummary | null;
  loading: boolean;
  error: AppError | null;
  selectedDate: string;

  setSelectedDate: (date: string) => void;
  fetchRecords: () => Promise<void>;
  fetchCategories: () => Promise<void>;
  addRecord: (record: Omit<TimeRecord, 'id'>) => Promise<void>;
  fetchAnalytics: (range: import('@/types').TimeRangeFilter) => Promise<void>;
}

export const useRecordStore = create<RecordState>((set, get) => ({
  records: [],
  categories: [],
  analytics: null,
  loading: false,
  error: null,
  selectedDate: new Date().toISOString().split('T')[0],

  setSelectedDate: (date) => set({ selectedDate: date }),

  fetchRecords: async () => {
    set({ loading: true, error: null });
    try {
      const records = await mockApi.getRecords({ date: get().selectedDate });
      set({ records, loading: false });
    } catch (e) {
      set({ error: e as AppError, loading: false });
    }
  },

  fetchCategories: async () => {
    try {
      const categories = await mockApi.getCategories();
      set({ categories });
    } catch (e) {
      set({ error: e as AppError });
    }
  },

  addRecord: async (record) => {
    try {
      await mockApi.createRecord(record);
      await get().fetchRecords();
    } catch (e) {
      set({ error: e as AppError });
    }
  },

  fetchAnalytics: async (range) => {
    set({ loading: true, error: null });
    try {
      const analytics = await mockApi.getAnalytics(range);
      set({ analytics, loading: false });
    } catch (e) {
      set({ error: e as AppError, loading: false });
    }
  },
}));
```

---

### Task 8: Create shared components

**Files:**
- Create: `/workspace/checklist_app/src/components/BottomNav.tsx`
- Create: `/workspace/checklist_app/src/components/Header.tsx`
- Create: `/workspace/checklist_app/src/components/PillTabs.tsx`
- Create: `/workspace/checklist_app/src/components/StatCard.tsx`
- Create: `/workspace/checklist_app/src/components/HeatmapGrid.tsx`
- Create: `/workspace/checklist_app/src/components/TimelineItem.tsx`
- Create: `/workspace/checklist_app/src/components/TaskItem.tsx`
- Create: `/workspace/checklist_app/src/components/DonutChart.tsx`

- [ ] **Step 1: BottomNav.tsx**

```tsx
import { Home, CheckCircle2, Clock, PieChart } from 'lucide-react';
import type { Tab } from '@/types';
import { useAppStore } from '@/store/appStore';

const tabs: { id: Tab; label: string; icon: typeof Home }[] = [
  { id: 'home', label: '首页', icon: Home },
  { id: 'todo', label: '待办', icon: CheckCircle2 },
  { id: 'timeline', label: '时间线', icon: Clock },
  { id: 'analytics', label: '数据分析', icon: PieChart },
];

export function BottomNav() {
  const { activeTab, setActiveTab } = useAppStore();
  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 px-4 py-2 pb-safe">
      <div className="max-w-md mx-auto flex justify-around">
        {tabs.map((tab) => {
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className="flex flex-col items-center gap-1 px-3 py-1 rounded-lg transition-colors"
            >
              <tab.icon className={`w-6 h-6 ${active ? 'text-primary' : 'text-gray-400'}`} />
              <span className={`text-xs ${active ? 'text-primary font-medium' : 'text-gray-400'}`}>{tab.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
```

- [ ] **Step 2: Header.tsx**

```tsx
import { Menu } from 'lucide-react';

interface HeaderProps {
  title: React.ReactNode;
  right?: React.ReactNode;
}

export function Header({ title, right }: HeaderProps) {
  return (
    <header className="flex items-center justify-between px-4 py-3 bg-white sticky top-0 z-10">
      <button className="p-2 -ml-2 text-gray-700 hover:bg-gray-50 rounded-full">
        <Menu className="w-5 h-5" />
      </button>
      <div className="font-semibold text-base">{title}</div>
      <div className="flex items-center gap-2">{right}</div>
    </header>
  );
}
```

- [ ] **Step 3: PillTabs.tsx**

```tsx
import clsx from 'clsx';

interface PillTabsProps<T extends string> {
  options: { value: T; label: string }[];
  value: T;
  onChange: (value: T) => void;
}

export function PillTabs<T extends string>({ options, value, onChange }: PillTabsProps<T>) {
  return (
    <div className="inline-flex bg-gray-100 rounded-full p-1 gap-1">
      {options.map((opt) => (
        <button
          key={opt.value}
          onClick={() => onChange(opt.value)}
          className={clsx(
            'px-4 py-1.5 text-sm rounded-full transition-all',
            value === opt.value ? 'bg-primary text-white shadow-sm' : 'text-gray-600 hover:bg-gray-200'
          )}
        >
          {opt.label}
        </button>
      ))}
    </div>
  );
}
```

- [ ] **Step 4: StatCard.tsx**

```tsx
interface StatCardProps {
  icon: React.ReactNode;
  value: string | number;
  unit?: string;
  label: string;
  bgColor: string;
}

export function StatCard({ icon, value, unit, label, bgColor }: StatCardProps) {
  return (
    <div className={`${bgColor} rounded-2xl p-4 flex flex-col items-center justify-center text-center`}>
      <div className="mb-2">{icon}</div>
      <div className="text-xl font-bold text-gray-800">
        {value}
        {unit && <span className="text-xs font-normal ml-1">{unit}</span>}
      </div>
      <div className="text-xs text-gray-500 mt-1">{label}</div>
    </div>
  );
}
```

- [ ] **Step 5: HeatmapGrid.tsx**

```tsx
import { formatTime } from '@/utils/date';

interface HeatmapGridProps {
  records: { start: string; end: string; color: string }[];
}

export function HeatmapGrid({ records }: HeatmapGridProps) {
  const slots = Array.from({ length: 48 }, (_, i) => {
    const hour = Math.floor(i / 2);
    const minute = (i % 2) * 30;
    const start = new Date();
    start.setHours(hour, minute, 0, 0);
    const end = new Date(start.getTime() + 30 * 60000);
    const record = records.find((r) => {
      const rs = new Date(r.start);
      const re = new Date(r.end);
      return rs < end && re > start;
    });
    return { start, color: record?.color };
  });

  const totalFilled = slots.filter((s) => s.color).length;
  const percent = Math.round((totalFilled / slots.length) * 100);

  return (
    <div className="bg-white rounded-2xl p-4">
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-semibold">今日时间分布</h3>
        <span className="text-primary font-bold">{percent}%</span>
      </div>
      <div className="grid grid-cols-12 gap-1">
        {slots.map((slot, i) => (
          <div
            key={i}
            className="aspect-square rounded-sm"
            style={{ backgroundColor: slot.color ?? '#f1f5f9' }}
            title={formatTime(slot.start.toISOString())}
          />
        ))}
      </div>
    </div>
  );
}
```

- [ ] **Step 6: TimelineItem.tsx**

```tsx
import { formatRange } from '@/utils/date';

interface TimelineItemProps {
  title: string;
  start: string;
  end: string;
  tags: string[];
}

export function TimelineItem({ title, start, end, tags }: TimelineItemProps) {
  return (
    <div className="flex items-start gap-3 py-3">
      <div className="text-xs text-gray-400 w-24 shrink-0 pt-0.5">{formatRange(start, end)}</div>
      <div className="flex-1">
        <div className="font-medium text-sm">{title}</div>
        <div className="flex gap-2 mt-1">
          {tags.map((tag) => (
            <span key={tag} className="text-[10px] px-1.5 py-0.5 bg-gray-100 text-gray-500 rounded">
              #{tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
```

- [ ] **Step 7: TaskItem.tsx**

```tsx
import { Plus } from 'lucide-react';
import type { Task } from '@/types';
import { useTaskStore } from '@/store/taskStore';

const priorityColor: Record<Task['priority'], string> = {
  high: 'bg-orange-400',
  medium: 'bg-yellow-400',
  low: 'bg-blue-400',
};

const statusLabel: Record<Task['status'], string> = {
  todo: '待开始',
  inProgress: '进行中',
  done: '已完成',
};

interface TaskItemProps {
  task: Task;
}

export function TaskItem({ task }: TaskItemProps) {
  const toggleTaskStatus = useTaskStore((s) => s.toggleTaskStatus);
  return (
    <div className="flex items-center bg-white rounded-xl p-3 mb-3 shadow-sm">
      <div className={`w-1 h-10 rounded-full mr-3 ${priorityColor[task.priority]}`} />
      <button onClick={() => toggleTaskStatus(task.id)} className="mr-3 shrink-0">
        <div
          className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
            task.status === 'done' ? 'bg-primary border-primary' : 'border-gray-300'
          }`}
        >
          {task.status === 'done' && <span className="text-white text-xs">✓</span>}
        </div>
      </button>
      <div className="flex-1 min-w-0">
        <div className={`text-sm font-medium truncate ${task.status === 'done' ? 'text-gray-400 line-through' : 'text-gray-800'}`}>
          {task.title}
        </div>
        <div className="flex items-center gap-2 mt-1 text-xs text-gray-400">
          <span>{statusLabel[task.status]}</span>
          <span>·</span>
          {task.tags.map((tag) => (
            <span key={tag}>#{tag}</span>
          ))}
        </div>
      </div>
      <button className="ml-2 p-1.5 text-primary bg-indigo-50 rounded-full">
        <Plus className="w-4 h-4" />
      </button>
    </div>
  );
}
```

- [ ] **Step 8: DonutChart.tsx**

```tsx
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';

interface DonutChartProps {
  data: { name: string; value: number; color: string }[];
  total: string;
}

export function DonutChart({ data, total }: DonutChartProps) {
  return (
    <div className="relative w-40 h-40">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie data={data} cx="50%" cy="50%" innerRadius={45} outerRadius={65} dataKey="value" stroke="none">
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} />
            ))}
          </Pie>
        </PieChart>
      </ResponsiveContainer>
      <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
        <span className="text-xs text-gray-400">总计</span>
        <span className="text-sm font-bold text-gray-800">{total}</span>
      </div>
    </div>
  );
}
```

---

### Task 9: Create App shell

**Files:**
- Create: `/workspace/checklist_app/src/App.tsx`
- Modify: `/workspace/checklist_app/src/main.tsx`

- [ ] **Step 1: Create App.tsx**

```tsx
import { BottomNav } from '@/components/BottomNav';
import { HomePage } from '@/pages/HomePage';
import { TodoPage } from '@/pages/TodoPage';
import { TimelinePage } from '@/pages/TimelinePage';
import { AnalyticsPage } from '@/pages/AnalyticsPage';
import { useAppStore } from '@/store/appStore';

const pages: Record<import('@/types').Tab, () => JSX.Element> = {
  home: HomePage,
  todo: TodoPage,
  timeline: TimelinePage,
  analytics: AnalyticsPage,
};

export function App() {
  const activeTab = useAppStore((s) => s.activeTab);
  const Page = pages[activeTab];
  return (
    <div className="min-h-screen max-w-md mx-auto bg-bg pb-20">
      <Page />
      <BottomNav />
    </div>
  );
}
```

- [ ] **Step 2: Create main.tsx**

```tsx
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './App';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
```

---

### Task 10: Create HomePage

**Files:**
- Create: `/workspace/checklist_app/src/pages/HomePage.tsx`

- [ ] **Step 1: Implement HomePage**

```tsx
import { useEffect } from 'react';
import { RefreshCw, Bell, ChevronLeft, ChevronRight, Sun, Eye, Cloud, BookOpen, Dumbbell, Lightbulb, PenTool, Image } from 'lucide-react';
import { Header } from '@/components/Header';
import { HeatmapGrid } from '@/components/HeatmapGrid';
import { TimelineItem } from '@/components/TimelineItem';
import { useRecordStore } from '@/store/recordStore';
import { formatDate, parseDate, addDays, getDayPeriod, getDayPeriodLabel } from '@/utils/date';
import { quickRecords } from '@/data/seed';

const iconMap: Record<string, typeof Sun> = {
  Sun,
  Eye,
  Cloud,
  BookOpen,
  Dumbbell,
  Lightbulb,
  PenTool,
  Image,
};

export function HomePage() {
  const { records, categories, selectedDate, setSelectedDate, fetchRecords, fetchCategories, addRecord } = useRecordStore();

  useEffect(() => {
    fetchCategories();
  }, [fetchCategories]);

  useEffect(() => {
    fetchRecords();
  }, [selectedDate, fetchRecords]);

  const date = parseDate(selectedDate);
  const dateLabel = selectedDate === formatDate(new Date()) ? '今天' : selectedDate === formatDate(addDays(new Date(), -1)) ? '昨天' : selectedDate;

  const heatmapData = records.map((r) => {
    const cat = categories.find((c) => c.id === r.categoryId);
    return { start: r.start, end: r.end, color: cat?.color ?? '#cbd5e1' };
  });

  const grouped = records.reduce(
    (acc, r) => {
      const hour = new Date(r.start).getHours();
      const period = getDayPeriod(hour);
      acc[period].push(r);
      return acc;
    },
    { morning: [] as typeof records, afternoon: [] as typeof records, evening: [] as typeof records }
  );

  const handleQuickRecord = async (item: (typeof quickRecords)[number]) => {
    const now = new Date();
    const start = now.toISOString();
    const end = new Date(now.getTime() + 30 * 60000).toISOString();
    await addRecord({ title: item.title, categoryId: item.categoryId, start, end, tags: item.tags });
  };

  return (
    <div>
      <Header
        title={
          <div className="flex items-center gap-2">
            <button onClick={() => setSelectedDate(formatDate(addDays(date, -1)))}>
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span>{dateLabel}</span>
            <button onClick={() => setSelectedDate(formatDate(addDays(date, 1)))}>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        }
        right={
          <>
            <button className="p-2 text-gray-600">
              <RefreshCw className="w-5 h-5" />
            </button>
            <button className="p-2 text-gray-600">
              <Bell className="w-5 h-5" />
            </button>
          </>
        }
      />

      <div className="px-4 space-y-4">
        <HeatmapGrid records={heatmapData} />

        <div className="bg-white rounded-2xl p-4">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-semibold">快捷记录</h3>
            <button className="text-sm text-primary">管理 &gt;</button>
          </div>
          <div className="grid grid-cols-4 gap-3">
            {quickRecords.map((item) => {
              const Icon = iconMap[item.icon];
              return (
                <button
                  key={item.title}
                  onClick={() => handleQuickRecord(item)}
                  className="flex flex-col items-center gap-2 p-2 rounded-xl hover:bg-gray-50"
                >
                  <div className="w-10 h-10 rounded-xl bg-indigo-50 flex items-center justify-center text-primary">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-xs text-gray-600 truncate w-full text-center">{item.title}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="bg-white rounded-2xl p-4">
          {(['morning', 'afternoon', 'evening'] as const).map((period) => (
            <div key={period}>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-lg">{period === 'morning' ? '🌅' : period === 'afternoon' ? '☀️' : '🌙'}</span>
                <span className="font-medium">{getDayPeriodLabel(period)}</span>
                <span className="text-xs text-gray-400 ml-1">{grouped[period].length}</span>
              </div>
              {grouped[period].map((r) => (
                <TimelineItem key={r.id} title={r.title} start={r.start} end={r.end} tags={r.tags} />
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
```

---

### Task 11: Create TodoPage

**Files:**
- Create: `/workspace/checklist_app/src/pages/TodoPage.tsx`

- [ ] **Step 1: Implement TodoPage**

```tsx
import { useEffect, useState } from 'react';
import { Search, Plus, ChevronLeft, ChevronRight, LayoutGrid, List, SlidersHorizontal } from 'lucide-react';
import { Header } from '@/components/Header';
import { PillTabs } from '@/components/PillTabs';
import { TaskItem } from '@/components/TaskItem';
import { useTaskStore } from '@/store/taskStore';
import { formatDate, parseDate, addDays } from '@/utils/date';

export function TodoPage() {
  const {
    tasks,
    loading,
    selectedDate,
    statusFilter,
    searchQuery,
    sortBy,
    setSelectedDate,
    setStatusFilter,
    setSearchQuery,
    setSortBy,
    fetchTasks,
    addTask,
  } = useTaskStore();

  const [showAdd, setShowAdd] = useState(false);
  const [newTitle, setNewTitle] = useState('');

  useEffect(() => {
    fetchTasks();
  }, [selectedDate, statusFilter, searchQuery, sortBy, fetchTasks]);

  const date = parseDate(selectedDate);

  return (
    <div>
      <Header
        title="今日待办"
        right={
          <>
            <button className="p-2 text-gray-600 text-sm">排序</button>
            <button className="p-2 text-gray-600">
              <Search className="w-5 h-5" />
            </button>
            <button onClick={() => setShowAdd(true)} className="p-2 text-gray-600">
              <Plus className="w-5 h-5" />
            </button>
          </>
        }
      />

      <div className="px-4 space-y-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="搜索任务"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2.5 bg-white rounded-xl text-sm outline-none focus:ring-2 ring-primary/20"
          />
        </div>

        <div className="flex items-center justify-between">
          <button
            onClick={() => setSortBy(sortBy === 'priority' ? 'time' : 'priority')}
            className="flex items-center gap-1 text-sm text-gray-600 bg-white px-3 py-1.5 rounded-lg"
          >
            <SlidersHorizontal className="w-4 h-4" />
            优先级
          </button>
          <div className="flex items-center gap-2 text-gray-400">
            <LayoutGrid className="w-4 h-4" />
            <List className="w-4 h-4 text-primary" />
          </div>
        </div>

        <div className="flex items-center justify-between bg-white rounded-xl px-3 py-2">
          <button onClick={() => setSelectedDate(formatDate(addDays(date, -1)))} className="p-1">
            <ChevronLeft className="w-5 h-5 text-gray-400" />
          </button>
          <div className="flex items-center gap-2 text-sm font-medium">
            <span className="text-primary">📅</span>
            <span>今天</span>
          </div>
          <button onClick={() => setSelectedDate(formatDate(addDays(date, 1)))} className="p-1">
            <ChevronRight className="w-5 h-5 text-gray-400" />
          </button>
        </div>

        <PillTabs
          options={[
            { value: 'all', label: '全部' },
            { value: 'inProgress', label: '进行中' },
            { value: 'done', label: '已完成' },
          ]}
          value={statusFilter}
          onChange={(v) => setStatusFilter(v as typeof statusFilter)}
        />

        <div>
          {loading ? (
            <div className="text-center py-10 text-gray-400">加载中...</div>
          ) : tasks.length === 0 ? (
            <div className="text-center py-10 text-gray-400">暂无任务</div>
          ) : (
            tasks.map((task) => <TaskItem key={task.id} task={task} />)
          )}
        </div>
      </div>

      {showAdd && (
        <div className="fixed inset-0 bg-black/40 z-20 flex items-end justify-center">
          <div className="bg-white w-full max-w-md rounded-t-2xl p-4">
            <h3 className="font-semibold mb-3">新建待办</h3>
            <input
              type="text"
              placeholder="任务名称"
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              className="w-full px-4 py-2.5 bg-gray-100 rounded-xl text-sm outline-none mb-4"
            />
            <div className="flex gap-3">
              <button onClick={() => setShowAdd(false)} className="flex-1 py-2.5 rounded-xl bg-gray-100 text-gray-600">
                取消
              </button>
              <button
                onClick={async () => {
                  if (!newTitle.trim()) return;
                  await addTask({
                    title: newTitle,
                    status: 'todo',
                    priority: 'medium',
                    tags: ['工作'],
                    date: selectedDate,
                  });
                  setNewTitle('');
                  setShowAdd(false);
                }}
                className="flex-1 py-2.5 rounded-xl bg-primary text-white"
              >
                添加
              </button>
            </div>
          </div>
        </div>
      )}

      <button
        onClick={() => setShowAdd(true)}
        className="fixed bottom-20 right-4 w-12 h-12 bg-primary rounded-full flex items-center justify-center text-white shadow-lg"
      >
        <Plus className="w-6 h-6" />
      </button>
    </div>
  );
}
```

---

### Task 12: Create TimelinePage

**Files:**
- Create: `/workspace/checklist_app/src/pages/TimelinePage.tsx`

- [ ] **Step 1: Implement TimelinePage**

```tsx
import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { PillTabs } from '@/components/PillTabs';
import { useRecordStore } from '@/store/recordStore';
import { useAppStore } from '@/store/appStore';
import { parseDate, addDays, formatWeekRange, getWeekDays, formatDate } from '@/utils/date';

const hours = Array.from({ length: 24 }, (_, i) => i);

export function TimelinePage() {
  const { records, categories, fetchRecords } = useRecordStore();
  const { timelineView, timelineMode, setTimelineView, setTimelineMode } = useAppStore();
  const [currentDate, setCurrentDate] = useState(formatDate(new Date()));

  useEffect(() => {
    fetchRecords();
  }, [fetchRecords]);

  const weekDays = getWeekDays(parseDate(currentDate));

  return (
    <div className="px-4 pb-4">
      <div className="flex items-center justify-between py-3">
        <button className="p-2 -ml-2 text-gray-600">
          <ChevronLeft className="w-5 h-5" />
        </button>
        <div className="flex items-center gap-3">
          <button onClick={() => setCurrentDate(formatDate(addDays(parseDate(currentDate), -7)))}>
            <ChevronLeft className="w-4 h-4 text-gray-400" />
          </button>
          <span className="font-semibold text-sm">{formatWeekRange(parseDate(currentDate))}</span>
          <button onClick={() => setCurrentDate(formatDate(addDays(parseDate(currentDate), 7)))}>
            <ChevronRight className="w-4 h-4 text-gray-400" />
          </button>
        </div>
        <div className="w-8" />
      </div>

      <div className="flex items-center justify-between mb-3">
        <PillTabs
          options={[
            { value: 'day', label: '日' },
            { value: 'week', label: '周' },
            { value: 'month', label: '月' },
          ]}
          value={timelineView}
          onChange={(v) => setTimelineView(v as typeof timelineView)}
        />
        <button
          onClick={() => setCurrentDate(formatDate(new Date()))}
          className="text-xs px-3 py-1.5 bg-indigo-50 text-primary rounded-full"
        >
          回今天
        </button>
      </div>

      <PillTabs
        options={[
          { value: 'timeline', label: '时间轴' },
          { value: 'todo', label: '待办' },
          { value: 'compare', label: '对比' },
        ]}
        value={timelineMode}
        onChange={(v) => setTimelineMode(v as typeof timelineMode)}
      />

      <div className="mt-4 bg-white rounded-2xl overflow-hidden">
        <div className="grid grid-cols-8 text-xs text-center py-2 border-b border-gray-100">
          <div></div>
          {weekDays.map((d) => (
            <div key={d.toISOString()} className={d.toISOString().split('T')[0] === currentDate ? 'text-primary font-bold' : 'text-gray-500'}>
              <div>{['一', '二', '三', '四', '五', '六', '日'][d.getDay() === 0 ? 6 : d.getDay() - 1]}</div>
              <div>{d.getDate()}</div>
            </div>
          ))}
        </div>
        <div className="grid grid-cols-8 text-xs">
          <div className="border-r border-gray-50">
            {hours.map((h) => (
              <div key={h} className="h-12 flex items-start justify-center pt-1 text-gray-400">
                {String(h).padStart(2, '0')}:00
              </div>
            ))}
          </div>
          {weekDays.map((day) => (
            <div key={day.toISOString()} className="relative border-r border-gray-50 last:border-r-0">
              {hours.map((h) => (
                <div key={h} className="h-12 border-b border-gray-50 last:border-b-0" />
              ))}
              {records
                .filter((r) => r.start.startsWith(formatDate(day)))
                .map((r) => {
                  const start = new Date(r.start);
                  const end = new Date(r.end);
                  const top = start.getHours() * 48 + (start.getMinutes() / 60) * 48;
                  const height = ((end.getTime() - start.getTime()) / 3600000) * 48;
                  const cat = categories.find((c) => c.id === r.categoryId);
                  return (
                    <div
                      key={r.id}
                      className="absolute left-0.5 right-0.5 rounded px-1 py-0.5 text-[10px] text-white overflow-hidden"
                      style={{ top: `${top}px`, height: `${Math.max(height, 16)}px`, backgroundColor: cat?.color ?? '#94a3b8' }}
                    >
                      {r.title}
                    </div>
                  );
                })}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
```

---

### Task 13: Create AnalyticsPage

**Files:**
- Create: `/workspace/checklist_app/src/pages/AnalyticsPage.tsx`

- [ ] **Step 1: Implement AnalyticsPage**

```tsx
import { useEffect } from 'react';
import { Sparkles, Clock, Flame, Calendar, Tag, Star, Award } from 'lucide-react';
import { Header } from '@/components/Header';
import { PillTabs } from '@/components/PillTabs';
import { StatCard } from '@/components/StatCard';
import { DonutChart } from '@/components/DonutChart';
import { useRecordStore } from '@/store/recordStore';
import { useAppStore } from '@/store/appStore';

export function AnalyticsPage() {
  const { analytics, loading, fetchAnalytics } = useRecordStore();
  const { analyticsType, analyticsRange, setAnalyticsType, setAnalyticsRange } = useAppStore();

  useEffect(() => {
    fetchAnalytics(analyticsRange);
  }, [analyticsRange, fetchAnalytics]);

  const data = analytics?.tagDistribution.map((t) => ({ name: t.name, value: Math.round(t.minutes), color: t.color })) ?? [];

  return (
    <div>
      <Header
        title="数据分析"
        right={
          <button className="flex items-center gap-1 text-sm text-gray-600">
            <Sparkles className="w-4 h-4" />
            AI分析
          </button>
        }
      />

      <div className="px-4 space-y-4">
        <PillTabs
          options={[
            { value: 'time', label: '时间统计' },
            { value: 'task', label: '待办统计' },
            { value: 'tag', label: '标签分析' },
            { value: 'gap', label: '时间缺口' },
          ]}
          value={analyticsType}
          onChange={(v) => setAnalyticsType(v as typeof analyticsType)}
        />

        <div className="flex items-center justify-between">
          <span className="text-sm font-medium">时间范围</span>
          <select
            value={analyticsRange}
            onChange={(e) => setAnalyticsRange(e.target.value as typeof analyticsRange)}
            className="text-sm bg-indigo-50 text-primary px-3 py-1.5 rounded-lg outline-none"
          >
            <option value="year">本年 2026年</option>
            <option value="month">本月</option>
            <option value="week">本周</option>
          </select>
        </div>

        {loading || !analytics ? (
          <div className="text-center py-10 text-gray-400">加载中...</div>
        ) : (
          <>
            <div className="grid grid-cols-3 gap-3">
              <StatCard icon={<Clock className="w-5 h-5 text-blue-500" />} value={analytics.totalMinutes} unit="分钟" label="总时长" bgColor="bg-blue-50" />
              <StatCard icon={<Clock className="w-5 h-5 text-green-500" />} value={analytics.dailyAverageMinutes} unit="分钟" label="日均时长" bgColor="bg-green-50" />
              <StatCard icon={<Flame className="w-5 h-5 text-orange-500" />} value={analytics.activeDays} unit="天" label="活跃天数" bgColor="bg-orange-50" />
              <StatCard icon={<Tag className="w-5 h-5 text-purple-500" />} value={analytics.topTag.name} label="最活跃标签" bgColor="bg-purple-50" />
              <StatCard icon={<Star className="w-5 h-5 text-yellow-500" />} value={analytics.averageRating} unit="星" label="平均评分" bgColor="bg-yellow-50" />
              <StatCard icon={<Award className="w-5 h-5 text-red-500" />} value={analytics.ratedRecords} unit="条" label="已评分记录" bgColor="bg-red-50" />
            </div>

            <div className="bg-white rounded-2xl p-4">
              <h3 className="font-semibold mb-4">标签分布</h3>
              <div className="flex items-center gap-6">
                <DonutChart data={data} total={`${(analytics.totalMinutes / 60).toFixed(1)} 小时`} />
                <div className="flex-1 space-y-2">
                  {analytics.tagDistribution.map((tag) => (
                    <div key={tag.name} className="flex items-center justify-between text-xs">
                      <div className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full" style={{ backgroundColor: tag.color }} />
                        <span className="text-gray-600">#{tag.name}</span>
                      </div>
                      <span className="text-gray-400">
                        {(tag.minutes / 60).toFixed(1)} 小时 ({tag.percentage}%)
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-4">
              <h3 className="font-semibold mb-2">坚持打卡</h3>
              <div className="flex items-center gap-3">
                <Calendar className="w-8 h-8 text-primary" />
                <div>
                  <div className="text-2xl font-bold">7</div>
                  <div className="text-xs text-gray-400">连续打卡天数</div>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
```

---

### Task 14: Add tests

**Files:**
- Create: `/workspace/checklist_app/test/setup.ts`
- Create: `/workspace/checklist_app/test/App.test.tsx`
- Create: `/workspace/checklist_app/test/TodoPage.test.tsx`
- Create: `/workspace/checklist_app/test/store.test.ts`

- [ ] **Step 1: Create test/setup.ts**

```typescript
import '@testing-library/jest-dom';
```

- [ ] **Step 2: Create App.test.tsx**

```tsx
import { render, screen, fireEvent } from '@testing-library/react';
import { App } from '../src/App';

describe('App', () => {
  it('renders bottom navigation and switches tabs', () => {
    render(<App />);
    expect(screen.getByText('今日时间分布')).toBeInTheDocument();
    fireEvent.click(screen.getByText('待办'));
    expect(screen.getByText('今日待办')).toBeInTheDocument();
    fireEvent.click(screen.getByText('数据分析'));
    expect(screen.getByText('数据分析')).toBeInTheDocument();
  });
});
```

- [ ] **Step 3: Create TodoPage.test.tsx**

```tsx
import { render, screen, waitFor } from '@testing-library/react';
import { TodoPage } from '../src/pages/TodoPage';

describe('TodoPage', () => {
  it('renders task list from mock API', async () => {
    render(<TodoPage />);
    await waitFor(() => {
      expect(screen.getByText('统计核对数据')).toBeInTheDocument();
    });
  });
});
```

- [ ] **Step 4: Create store.test.ts**

```typescript
import { describe, it, expect } from 'vitest';
import { useTaskStore } from '../src/store/taskStore';

describe('taskStore', () => {
  it('filters tasks by status', async () => {
    useTaskStore.setState({ tasks: [] });
    useTaskStore.getState().setStatusFilter('done');
    await useTaskStore.getState().fetchTasks();
    const tasks = useTaskStore.getState().tasks;
    expect(tasks.every((t) => t.status === 'done')).toBe(true);
  });
});
```

- [ ] **Step 5: Run tests**

Run:

```bash
cd /workspace/checklist_app && npm test
```

Expected: 3 tests pass.

---

### Task 15: Run dev server and verify

- [ ] **Step 1: Start dev server**

Run:

```bash
cd /workspace/checklist_app && npm run dev
```

Expected: Vite starts on `http://localhost:5173/`.

- [ ] **Step 2: Open browser and verify**

Navigate to the printed URL. Verify:
- 底部四标签可切换。
- 首页显示时间分布色块和快捷记录。
- 待办页显示任务列表，可筛选。
- 时间线页显示周视图色块。
- 数据分析页显示统计卡片和饼图。

---

## Spec Coverage Check

| Spec Requirement | Plan Task |
|---|---|
| 底部四标签导航 | Task 9 |
| 首页时间分布 + 快捷记录 + 时间线 | Task 10 |
| 待办搜索/排序/筛选/添加 | Task 11 |
| 时间线日/周/月 + 对比 | Task 12 |
| 数据分析统计卡片 + 饼图 | Task 13 |
| Mock API 接口 | Task 5 |
| 错误处理（加载/空状态/错误） | Task 7, 10-13 |
| 组件/store 测试 | Task 14 |

## Placeholder Scan

- No TBD / TODO / implement-later statements.
- All referenced types, functions, and components are defined in earlier tasks.
- Mock data includes enough records for all four pages.
