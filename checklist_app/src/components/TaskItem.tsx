import { Plus } from 'lucide-react';
import type { Task } from '@/types';
import { useTaskStore } from '@/store/taskStore';

const priorityColor: Record<Task['priority'], string> = {
  high: 'bg-orange-400',
  medium: 'bg-yellow-400',
  low: 'bg-blue-400',
};

const statusLabel: Record<Task['status'], string> = {
  todo: '待开始',
  inProgress: '进行中',
  done: '已完成',
};

interface TaskItemProps {
  task: Task;
}

export function TaskItem({ task }: TaskItemProps) {
  const toggleTaskStatus = useTaskStore((s) => s.toggleTaskStatus);
  return (
    <div className="flex items-center bg-white rounded-xl p-3 mb-3 shadow-sm">
      <div className={`w-1 h-10 rounded-full mr-3 ${priorityColor[task.priority]}`} />
      <button onClick={() => toggleTaskStatus(task.id)} className="mr-3 shrink-0">
        <div
          className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
            task.status === 'done' ? 'bg-primary border-primary' : 'border-gray-300'
          }`}
        >
          {task.status === 'done' && <span className="text-white text-xs">✓</span>}
        </div>
      </button>
      <div className="flex-1 min-w-0">
        <div className={`text-sm font-medium truncate ${task.status === 'done' ? 'text-gray-400 line-through' : 'text-gray-800'}`}>
          {task.title}
        </div>
        <div className="flex items-center gap-2 mt-1 text-xs text-gray-400">
          <span>{statusLabel[task.status]}</span>
          <span>·</span>
          {task.tags.map((tag) => (
            <span key={tag}>#{tag}</span>
          ))}
        </div>
      </div>
      <button className="ml-2 p-1.5 text-primary bg-indigo-50 rounded-full">
        <Plus className="w-4 h-4" />
      </button>
    </div>
  );
}
