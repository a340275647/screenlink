import { useEffect, useState } from 'react';
import { Search, Plus, ChevronLeft, ChevronRight, LayoutGrid, List, SlidersHorizontal } from 'lucide-react';
import { Header } from '@/components/Header';
import { PillTabs } from '@/components/PillTabs';
import { TaskItem } from '@/components/TaskItem';
import { useTaskStore } from '@/store/taskStore';
import { formatDate, parseDate, addDays } from '@/utils/date';

export function TodoPage() {
  const {
    tasks,
    loading,
    selectedDate,
    statusFilter,
    searchQuery,
    sortBy,
    setSelectedDate,
    setStatusFilter,
    setSearchQuery,
    setSortBy,
    fetchTasks,
    addTask,
  } = useTaskStore();

  const [showAdd, setShowAdd] = useState(false);
  const [newTitle, setNewTitle] = useState('');

  useEffect(() => {
    fetchTasks();
  }, [selectedDate, statusFilter, searchQuery, sortBy, fetchTasks]);

  const date = parseDate(selectedDate);

  return (
    <div>
      <Header
        title="今日待办"
        right={
          <>
            <button className="p-2 text-gray-600 text-sm">排序</button>
            <button className="p-2 text-gray-600">
              <Search className="w-5 h-5" />
            </button>
            <button onClick={() => setShowAdd(true)} className="p-2 text-gray-600">
              <Plus className="w-5 h-5" />
            </button>
          </>
        }
      />

      <div className="px-4 space-y-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="搜索任务"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2.5 bg-white rounded-xl text-sm outline-none focus:ring-2 ring-primary/20"
          />
        </div>

        <div className="flex items-center justify-between">
          <button
            onClick={() => setSortBy(sortBy === 'priority' ? 'time' : 'priority')}
            className="flex items-center gap-1 text-sm text-gray-600 bg-white px-3 py-1.5 rounded-lg"
          >
            <SlidersHorizontal className="w-4 h-4" />
            优先级
          </button>
          <div className="flex items-center gap-2 text-gray-400">
            <LayoutGrid className="w-4 h-4" />
            <List className="w-4 h-4 text-primary" />
          </div>
        </div>

        <div className="flex items-center justify-between bg-white rounded-xl px-3 py-2">
          <button onClick={() => setSelectedDate(formatDate(addDays(date, -1)))} className="p-1">
            <ChevronLeft className="w-5 h-5 text-gray-400" />
          </button>
          <div className="flex items-center gap-2 text-sm font-medium">
            <span className="text-primary">📅</span>
            <span>今天</span>
          </div>
          <button onClick={() => setSelectedDate(formatDate(addDays(date, 1)))} className="p-1">
            <ChevronRight className="w-5 h-5 text-gray-400" />
          </button>
        </div>

        <PillTabs
          options={[
            { value: 'all', label: '全部' },
            { value: 'inProgress', label: '进行中' },
            { value: 'done', label: '已完成' },
          ]}
          value={statusFilter}
          onChange={(v) => setStatusFilter(v as typeof statusFilter)}
        />

        <div>
          {loading ? (
            <div className="text-center py-10 text-gray-400">加载中...</div>
          ) : tasks.length === 0 ? (
            <div className="text-center py-10 text-gray-400">暂无任务</div>
          ) : (
            tasks.map((task) => <TaskItem key={task.id} task={task} />)
          )}
        </div>
      </div>

      {showAdd && (
        <div className="fixed inset-0 bg-black/40 z-20 flex items-end justify-center">
          <div className="bg-white w-full max-w-md rounded-t-2xl p-4">
            <h3 className="font-semibold mb-3">新建待办</h3>
            <input
              type="text"
              placeholder="任务名称"
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              className="w-full px-4 py-2.5 bg-gray-100 rounded-xl text-sm outline-none mb-4"
            />
            <div className="flex gap-3">
              <button onClick={() => setShowAdd(false)} className="flex-1 py-2.5 rounded-xl bg-gray-100 text-gray-600">
                取消
              </button>
              <button
                onClick={async () => {
                  if (!newTitle.trim()) return;
                  await addTask({
                    title: newTitle,
                    status: 'todo',
                    priority: 'medium',
                    tags: ['工作'],
                    date: selectedDate,
                  });
                  setNewTitle('');
                  setShowAdd(false);
                }}
                className="flex-1 py-2.5 rounded-xl bg-primary text-white"
              >
                添加
              </button>
            </div>
          </div>
        </div>
      )}

      <button
        onClick={() => setShowAdd(true)}
        className="fixed bottom-20 right-4 w-12 h-12 bg-primary rounded-full flex items-center justify-center text-white shadow-lg"
      >
        <Plus className="w-6 h-6" />
      </button>
    </div>
  );
}
