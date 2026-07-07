import { create } from 'zustand';
import type { TimeRecord, Category, AnalyticsSummary, AppError, TimeRangeFilter } from '@/types';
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
  fetchAnalytics: (range: TimeRangeFilter) => Promise<void>;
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
