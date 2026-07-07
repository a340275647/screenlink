import { render, screen, fireEvent } from '@testing-library/react';
import { App } from '../src/App';

describe('App', () => {
  it('renders bottom navigation and switches tabs', () => {
    render(<App />);
    expect(screen.getByText('今日时间分布')).toBeInTheDocument();
    fireEvent.click(screen.getByText('待办'));
    expect(screen.getByText('今日待办')).toBeInTheDocument();
    fireEvent.click(screen.getByText('数据分析'));
    expect(screen.getByText('时间范围')).toBeInTheDocument();
  });
});
