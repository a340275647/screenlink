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
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 px-4 py-2">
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
