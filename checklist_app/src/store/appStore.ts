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
