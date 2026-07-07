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
