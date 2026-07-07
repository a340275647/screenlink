import type { Category, Task, TimeRecord, TimeRangeFilter, AnalyticsSummary, AppError } from '@/types';
import { categories, initialTasks, initialRecords } from './seed';

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

const generateId = () => Math.random().toString(36).slice(2, 10);

class MockApi {
  private tasks: Task[] = [...initialTasks];
  private records: TimeRecord[] = [...initialRecords];
  private categories: Category[] = [...categories];
  private randomErrorRate = 0.02;

  setRandomErrorRate(rate: number): void {
    this.randomErrorRate = rate;
  }

  private throwRandomError(): void {
    if (Math.random() < this.randomErrorRate) {
      const err: AppError = { code: 'NETWORK_ERROR', message: '网络异常，请重试' };
      throw err;
    }
  }

  async getTasks(params?: { date?: string; status?: string; q?: string; sort?: string }): Promise<Task[]> {
    await delay(300);
    this.throwRandomError();
    let result = [...this.tasks];
    if (params?.date) result = result.filter((t) => t.date === params.date);
    if (params?.status && params.status !== 'all') result = result.filter((t) => t.status === params.status);
    if (params?.q) {
      const q = params.q.toLowerCase();
      result = result.filter((t) => t.title.toLowerCase().includes(q) || t.tags.some((tag) => tag.toLowerCase().includes(q)));
    }
    if (params?.sort === 'priority') {
      const order = { high: 0, medium: 1, low: 2 };
      result.sort((a, b) => order[a.priority] - order[b.priority]);
    }
    return result;
  }

  async createTask(task: Omit<Task, 'id'>): Promise<Task> {
    await delay(300);
    this.throwRandomError();
    const newTask: Task = { ...task, id: generateId() };
    this.tasks.push(newTask);
    return newTask;
  }

  async updateTask(id: string, patch: Partial<Task>): Promise<Task> {
    await delay(300);
    this.throwRandomError();
    const idx = this.tasks.findIndex((t) => t.id === id);
    if (idx === -1) throw { code: 'NOT_FOUND', message: '任务不存在' } as AppError;
    this.tasks[idx] = { ...this.tasks[idx], ...patch };
    return this.tasks[idx];
  }

  async deleteTask(id: string): Promise<void> {
    await delay(300);
    this.throwRandomError();
    this.tasks = this.tasks.filter((t) => t.id !== id);
  }

  async getRecords(params?: { date?: string }): Promise<TimeRecord[]> {
    await delay(300);
    this.throwRandomError();
    let result = [...this.records];
    const date = params?.date;
    if (date) {
      result = result.filter((r) => r.start.startsWith(date));
    }
    result.sort((a, b) => new Date(b.start).getTime() - new Date(a.start).getTime());
    return result;
  }

  async createRecord(record: Omit<TimeRecord, 'id'>): Promise<TimeRecord> {
    await delay(300);
    this.throwRandomError();
    const newRecord: TimeRecord = { ...record, id: generateId() };
    this.records.push(newRecord);
    return newRecord;
  }

  async updateRecord(id: string, patch: Partial<TimeRecord>): Promise<TimeRecord> {
    await delay(300);
    this.throwRandomError();
    const idx = this.records.findIndex((r) => r.id === id);
    if (idx === -1) throw { code: 'NOT_FOUND', message: '记录不存在' } as AppError;
    this.records[idx] = { ...this.records[idx], ...patch };
    return this.records[idx];
  }

  async deleteRecord(id: string): Promise<void> {
    await delay(300);
    this.throwRandomError();
    this.records = this.records.filter((r) => r.id !== id);
  }

  async getCategories(): Promise<Category[]> {
    await delay(200);
    return [...this.categories];
  }

  async getAnalytics(range: TimeRangeFilter): Promise<AnalyticsSummary> {
    await delay(400);
    this.throwRandomError();
    const multiplier = range === 'year' ? 52 : range === 'month' ? 4 : 1;
    const tagMap: Record<string, number> = {};
    this.records.forEach((r) => {
      const minutes = (new Date(r.end).getTime() - new Date(r.start).getTime()) / 60000;
      const cat = this.categories.find((c) => c.id === r.categoryId);
      const key = cat?.name ?? '其他';
      tagMap[key] = (tagMap[key] || 0) + minutes * multiplier;
    });
    this.tasks.forEach((t) => {
      t.tags.forEach((tag) => {
        tagMap[tag] = (tagMap[tag] || 0) + 60 * multiplier;
      });
    });
    const total = Object.values(tagMap).reduce((a, b) => a + b, 0) || 1;
    const tagDistribution = Object.entries(tagMap)
      .map(([name, minutes]) => {
        const cat = this.categories.find((c) => c.name === name);
        return {
          name,
          minutes,
          percentage: Math.round((minutes / total) * 100),
          color: cat?.color ?? '#94a3b8',
        };
      })
      .sort((a, b) => b.minutes - a.minutes);

    const topTag = tagDistribution[0] ?? { name: '日常', minutes: 0 };

    return {
      totalMinutes: Math.round(total),
      dailyAverageMinutes: Math.round(total / (range === 'year' ? 365 : range === 'month' ? 30 : 7)),
      activeDays: 56 * multiplier,
      topTag,
      averageRating: 4.6,
      ratedRecords: 658 * multiplier,
      tagDistribution,
    };
  }
}

export const mockApi = new MockApi();
