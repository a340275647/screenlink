import { create } from 'zustand';
import type { Task, TaskStatus, AppError } from '@/types';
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
      const next: Record<Task['status'], Task['status']> = { todo: 'inProgress', inProgress: 'done', done: 'todo' };
      await mockApi.updateTask(id, { status: next[task.status] });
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
