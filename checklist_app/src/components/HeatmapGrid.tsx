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
