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
