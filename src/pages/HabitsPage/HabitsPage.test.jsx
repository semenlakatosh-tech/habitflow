import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import HabitsPage from './HabitsPage.jsx';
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
    goal: '2 л',
    doneDates: ['2026-11-30', '2026-12-01'],
  },
  { id: 'b', title: 'Зарядка', goal: '', doneDates: [] },
];

function mockServer(initialHabits) {
  let saved = initialHabits;
  return vi.spyOn(globalThis, 'fetch').mockImplementation((url, options) => {
    if (options?.method === 'PUT') {
      saved = JSON.parse(options.body).habits;
    }
    return jsonResponse({ ...testUser, habits: saved });
  });
}

describe('HabitsPage', () => {
  beforeEach(() => {
    vi.useFakeTimers({ toFake: ['Date'] });
    vi.setSystemTime(new Date(2026, 11, 1, 12));
    loginAs(testUser);
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('показує звички, серії і прогрес за сьогодні', async () => {
    mockServer(habits);
    renderPage(<HabitsPage />, '/habits');

    expect(await screen.findByText('Вода')).toBeInTheDocument();
    expect(screen.getByText('Сьогодні, 1 грудня')).toBeInTheDocument();
    expect(screen.getByText('2 д')).toBeInTheDocument();
    expect(screen.getByText('1 з 2 виконано (50%)')).toBeInTheDocument();
  });

  it('показує повідомлення, якщо звичок немає', async () => {
    mockServer([]);
    renderPage(<HabitsPage />, '/habits');

    expect(
      await screen.findByText('Звичок ще немає. Додай першу.'),
    ).toBeInTheDocument();
  });

  it('показує список як порожній, якщо в користувача немає поля habits', async () => {
    vi.spyOn(globalThis, 'fetch').mockReturnValue(jsonResponse(testUser));
    renderPage(<HabitsPage />, '/habits');

    expect(
      await screen.findByText('Звичок ще немає. Додай першу.'),
    ).toBeInTheDocument();
  });

  it('показує помилку завантаження', async () => {
    vi.spyOn(globalThis, 'fetch').mockRejectedValue(new TypeError('fail'));
    renderPage(<HabitsPage />, '/habits');

    expect(await screen.findByText('Сервер недоступний')).toBeInTheDocument();
  });

  it('додає нову звичку', async () => {
    const fetchMock = mockServer(habits);
    renderPage(<HabitsPage />, '/habits');
    await screen.findByText('Вода');

    await userEvent.click(screen.getByText('+ додати звичку'));
    await userEvent.type(screen.getByPlaceholderText('Назва звички'), 'Читати');
    await userEvent.type(
      screen.getByPlaceholderText("Мета (необов'язково)"),
      '20 хв',
    );
    await userEvent.click(screen.getByText('Додати'));

    expect(await screen.findByText('Читати')).toBeInTheDocument();
    expect(screen.queryByPlaceholderText('Назва звички')).toBeNull();
    const body = JSON.parse(fetchMock.mock.lastCall[1].body);
    expect(body.habits).toHaveLength(3);
  });

  it('закриває форму кнопкою «Скасувати»', async () => {
    mockServer(habits);
    renderPage(<HabitsPage />, '/habits');
    await screen.findByText('Вода');

    await userEvent.click(screen.getByText('+ додати звичку'));
    await userEvent.click(screen.getByText('Скасувати'));

    expect(screen.queryByPlaceholderText('Назва звички')).toBeNull();
  });

  it('відмічає і знімає відмітку звички', async () => {
    mockServer(habits);
    renderPage(<HabitsPage />, '/habits');
    await screen.findByText('Вода');

    await userEvent.click(screen.getByLabelText('Відмітити'));
    expect(
      await screen.findByText('2 з 2 виконано (100%)'),
    ).toBeInTheDocument();

    await userEvent.click(screen.getAllByLabelText('Зняти відмітку')[0]);
    expect(await screen.findByText('1 з 2 виконано (50%)')).toBeInTheDocument();
  });

  it('видаляє звичку', async () => {
    mockServer(habits);
    renderPage(<HabitsPage />, '/habits');
    await screen.findByText('Вода');

    await userEvent.click(screen.getAllByText('видалити')[1]);

    expect(
      await screen.findByText('1 з 1 виконано (100%)'),
    ).toBeInTheDocument();
    expect(screen.queryByText('Зарядка')).not.toBeInTheDocument();
  });
});
