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
