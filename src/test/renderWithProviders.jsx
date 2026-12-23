import { render } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import HealthProvider from '../context/HealthProvider';
import ToastProvider from '../context/ToastProvider';

export function renderWithProviders(ui, { route = '/' } = {}) {
  return render(
    <HealthProvider>
      <ToastProvider>
        <MemoryRouter initialEntries={[route]}>{ui}</MemoryRouter>
      </ToastProvider>
    </HealthProvider>,
  );
}
