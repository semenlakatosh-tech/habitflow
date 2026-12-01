import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import StatsPage from './StatsPage.jsx';
import {
  jsonResponse,
  loginAs,
  renderPage,
  testUser,
} from '../../test/utils.jsx';

const habits = [
  {
    id: 'a',
    title: 'Вода',
    goal: '',
    doneDates: [
      '2026-11-25',
      '2026-11-26',
      '2026-11-27',
      '2026-11-28',
      '2026-11-29',
      '2026-11-30',
      '2026-12-01',
    ],
  },
  { id: 'b', title: 'Зарядка', goal: '', doneDates: ['2026-12-01'] },
];

describe('StatsPage', () => {
  beforeEach(() => {
    vi.useFakeTimers({ toFake: ['Date'] });
    vi.setSystemTime(new Date(2026, 11, 1, 12));
    loginAs(testUser);
    vi.spyOn(globalThis, 'fetch').mockReturnValue(
      jsonResponse({ ...testUser, habits }),
    );
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('рахує відсоток за тиждень і найдовшу серію для всіх звичок', async () => {
    renderPage(<StatsPage />, '/stats');

    expect(await screen.findByText('57%')).toBeInTheDocument();
    expect(screen.getByText('Найдовша серія').parentElement).toHaveTextContent(
      '7днів',
    );
    expect(screen.getByText('грудень 2026')).toBeInTheDocument();
  });

  it('показує статистику однієї звички', async () => {
    renderPage(<StatsPage />, '/stats');
    await screen.findByText('57%');

    await userEvent.selectOptions(screen.getByRole('combobox'), 'b');

    expect(screen.getByText('14%')).toBeInTheDocument();
  });

  it('перемикає місяці календаря', async () => {
    renderPage(<StatsPage />, '/stats');
    await screen.findByText('57%');

    await userEvent.click(screen.getByLabelText('Попередній місяць'));
    expect(screen.getByText('листопад 2026')).toBeInTheDocument();

    await userEvent.click(screen.getByLabelText('Наступний місяць'));
    await userEvent.click(screen.getByLabelText('Наступний місяць'));
    expect(screen.getByText('січень 2027')).toBeInTheDocument();
  });

  it('показує нулі, якщо звичок немає', async () => {
    vi.spyOn(globalThis, 'fetch').mockReturnValue(
      jsonResponse({ ...testUser, habits: [] }),
    );
    renderPage(<StatsPage />, '/stats');

    expect(await screen.findByText('0%')).toBeInTheDocument();
    expect(screen.getByText('Найдовша серія').parentElement).toHaveTextContent(
      '0днів',
    );
  });
});
