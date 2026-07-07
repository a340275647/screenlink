import { describe, it, expect } from 'vitest';
import { useTaskStore } from '../src/store/taskStore';

describe('taskStore', () => {
  it('filters tasks by status', async () => {
    useTaskStore.setState({ tasks: [], selectedDate: '2026-04-24' });
    useTaskStore.getState().setStatusFilter('done');
    await useTaskStore.getState().fetchTasks();
    const tasks = useTaskStore.getState().tasks;
    expect(tasks.every((t) => t.status === 'done')).toBe(true);
  });
});
