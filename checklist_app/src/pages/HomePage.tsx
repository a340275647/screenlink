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
  const today = formatDate(new Date());
  const dateLabel = selectedDate === today ? '今天' : selectedDate === formatDate(addDays(new Date(), -1)) ? '昨天' : selectedDate;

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
            <button className="p-2 text-gray-600" onClick={() => fetchRecords()}>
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
