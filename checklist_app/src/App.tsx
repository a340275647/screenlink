import { BottomNav } from '@/components/BottomNav';
import { HomePage } from '@/pages/HomePage';
import { TodoPage } from '@/pages/TodoPage';
import { TimelinePage } from '@/pages/TimelinePage';
import { AnalyticsPage } from '@/pages/AnalyticsPage';
import { useAppStore } from '@/store/appStore';
import type { Tab } from '@/types';
import type { JSX } from 'react';

const pages: Record<Tab, () => JSX.Element> = {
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
