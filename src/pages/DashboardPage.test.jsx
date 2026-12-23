import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { renderWithProviders } from '../test/renderWithProviders';
import DashboardPage from './DashboardPage';

describe('DashboardPage', () => {
  it('shows a friendly empty state when nothing has been logged', () => {
    renderWithProviders(<DashboardPage />);

    expect(screen.getByRole('heading', { name: 'No entries yet' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Log your first entry' })).toHaveAttribute(
      'href',
      '/log',
    );
    expect(screen.queryByRole('heading', { name: 'Trends' })).not.toBeInTheDocument();
  });

  it('loads sample data from the empty state', async () => {
    const user = userEvent.setup();
    renderWithProviders(<DashboardPage />);

    await user.click(screen.getByRole('button', { name: 'Load sample data' }));

    expect(screen.queryByRole('heading', { name: 'No entries yet' })).not.toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Today' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Trends' })).toBeInTheDocument();
    expect(await screen.findByRole('heading', { name: 'Blood pressure' })).toBeInTheDocument();
    expect(screen.getByRole('status')).toHaveTextContent('Sample data loaded.');
  });
});
