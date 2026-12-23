import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { addDays, todayKey } from '../../utils/dates';
import LogForm from './LogForm';

const WEIGHT_RANGE_ERROR = 'Weight must be between 20 and 300 kg.';

function renderLogForm({ entries = [], initialDate = todayKey() } = {}) {
  const onSubmit = vi.fn();
  const user = userEvent.setup();

  render(
    <LogForm entries={entries} initialDate={initialDate} onSubmit={onSubmit} onCancel={vi.fn()} />,
  );

  return { onSubmit, user };
}

describe('LogForm', () => {
  it('asks for at least one measurement before saving', async () => {
    const { onSubmit, user } = renderLogForm();

    await user.click(screen.getByRole('button', { name: 'Save entry' }));

    expect(screen.getByRole('alert')).toHaveTextContent(
      'Add at least one measurement or your mood.',
    );
    expect(onSubmit).not.toHaveBeenCalled();
  });

  it('shows inline errors for invalid values and focuses the first one', async () => {
    const { onSubmit, user } = renderLogForm();

    await user.type(screen.getByLabelText('Weight'), '500');
    await user.type(screen.getByLabelText('Systolic'), '80');
    await user.type(screen.getByLabelText('Diastolic'), '95');
    await user.click(screen.getByRole('button', { name: 'Save entry' }));

    const weightInput = screen.getByLabelText('Weight');
    expect(weightInput).toHaveAttribute('aria-invalid', 'true');
    expect(weightInput).toHaveAccessibleDescription(expect.stringContaining(WEIGHT_RANGE_ERROR));
    expect(weightInput).toHaveFocus();
    expect(screen.getByText('Systolic must be higher than diastolic.')).toBeInTheDocument();
    expect(onSubmit).not.toHaveBeenCalled();
  });

  it('rejects dates in the future', async () => {
    const { onSubmit, user } = renderLogForm();

    fireEvent.change(screen.getByLabelText('Date'), {
      target: { value: addDays(todayKey(), 1) },
    });
    await user.type(screen.getByLabelText('Steps'), '8000');
    await user.click(screen.getByRole('button', { name: 'Save entry' }));

    expect(screen.getByText('Date cannot be in the future.')).toBeInTheDocument();
    expect(onSubmit).not.toHaveBeenCalled();
  });

  it('clears an error once the value is fixed and submits parsed values', async () => {
    const { onSubmit, user } = renderLogForm({ initialDate: '2026-03-10' });
    const weightInput = screen.getByLabelText('Weight');

    await user.type(weightInput, '5');
    await user.click(screen.getByRole('button', { name: 'Save entry' }));
    expect(screen.getByText(WEIGHT_RANGE_ERROR)).toBeInTheDocument();

    await user.clear(weightInput);
    await user.type(weightInput, '72.5');
    expect(screen.queryByText(WEIGHT_RANGE_ERROR)).not.toBeInTheDocument();

    await user.type(screen.getByLabelText('Steps'), '9500');
    await user.click(screen.getByRole('radio', { name: 'Good' }));
    await user.type(screen.getByLabelText('Notes'), 'Evening walk ');
    await user.click(screen.getByRole('button', { name: 'Save entry' }));

    expect(onSubmit).toHaveBeenCalledWith({
      date: '2026-03-10',
      weight: 72.5,
      steps: 9500,
      sleep: null,
      water: null,
      heartRate: null,
      systolic: null,
      diastolic: null,
      mood: 4,
      notes: 'Evening walk',
    });
  });

  it('prefills an existing entry and switches to update mode', () => {
    const entry = {
      date: '2026-03-10',
      weight: 71,
      steps: 6000,
      sleep: null,
      water: null,
      heartRate: null,
      systolic: null,
      diastolic: null,
      mood: 3,
      notes: 'Rest day',
    };

    renderLogForm({ entries: [entry], initialDate: entry.date });

    expect(screen.getByLabelText('Weight')).toHaveValue(71);
    expect(screen.getByRole('radio', { name: 'Okay' })).toBeChecked();
    expect(screen.getByText(/Saving will update it/)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Update entry' })).toBeInTheDocument();
  });
});
