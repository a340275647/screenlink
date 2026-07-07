import { formatRange } from '@/utils/date';

interface TimelineItemProps {
  title: string;
  start: string;
  end: string;
  tags: string[];
}

export function TimelineItem({ title, start, end, tags }: TimelineItemProps) {
  return (
    <div className="flex items-start gap-3 py-3">
      <div className="text-xs text-gray-400 w-24 shrink-0 pt-0.5">{formatRange(start, end)}</div>
      <div className="flex-1">
        <div className="font-medium text-sm">{title}</div>
        <div className="flex gap-2 mt-1">
          {tags.map((tag) => (
            <span key={tag} className="text-[10px] px-1.5 py-0.5 bg-gray-100 text-gray-500 rounded">
              #{tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
