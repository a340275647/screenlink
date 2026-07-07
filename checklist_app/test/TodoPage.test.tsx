import { render, screen, waitFor } from '@testing-library/react';
import { TodoPage } from '../src/pages/TodoPage';
import { useTaskStore } from '../src/store/taskStore';

describe('TodoPage', () => {
  it('renders task list from mock API', async () => {
    useTaskStore.setState({ selectedDate: '2026-04-24', tasks: [] });
    render(<TodoPage />);
    await waitFor(() => {
      expect(screen.getByText('统计核对数据')).toBeInTheDocument();
    });
  });
});
