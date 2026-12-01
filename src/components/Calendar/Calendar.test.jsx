import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Calendar from './Calendar.jsx';

describe('Calendar', () => {
  it('показує назву місяця, дні тижня і всі дні', () => {
    render(
      <Calendar title="листопад 2026" emptyDays={6} days={[true, false]} />,
    );

    expect(screen.getByText('листопад 2026')).toBeInTheDocument();
    expect(screen.getByText('ПН')).toBeInTheDocument();
    expect(screen.getByText('1')).toBeInTheDocument();
    expect(screen.getByText('2')).toBeInTheDocument();
  });

  it('позначає виконані і пропущені дні, а майбутні залишає без позначки', () => {
    render(
      <Calendar title="грудень" emptyDays={0} days={[true, false, null]} />,
    );

    expect(screen.getAllByText('✓')).toHaveLength(1);
    expect(screen.getAllByText('—')).toHaveLength(1);
  });

  it('викликає перемикання місяців', async () => {
    const onPrev = vi.fn();
    const onNext = vi.fn();
    render(
      <Calendar
        title="грудень"
        emptyDays={0}
        days={[]}
        onPrev={onPrev}
        onNext={onNext}
      />,
    );

    await userEvent.click(screen.getByLabelText('Попередній місяць'));
    await userEvent.click(screen.getByLabelText('Наступний місяць'));

    expect(onPrev).toHaveBeenCalledTimes(1);
    expect(onNext).toHaveBeenCalledTimes(1);
  });
});
