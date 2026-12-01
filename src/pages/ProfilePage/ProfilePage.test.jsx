import { beforeEach, describe, expect, it, vi } from 'vitest';
import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import ProfilePage from './ProfilePage.jsx';
import {
  jsonResponse,
  loginAs,
  renderPage,
  testUser,
} from '../../test/utils.jsx';

const habits = [
  { id: 'a', title: 'Вода', goal: '', doneDates: [] },
  { id: 'b', title: 'Зарядка', goal: '', doneDates: [] },
];

describe('ProfilePage', () => {
  beforeEach(() => {
    loginAs(testUser);
  });

  it('показує дані користувача і кількість звичок', async () => {
    vi.spyOn(globalThis, 'fetch').mockReturnValue(
      jsonResponse({ ...testUser, habits }),
    );
    renderPage(<ProfilePage />, '/profile');

    expect(
      screen.getByRole('heading', { name: 'Семен Лакатош' }),
    ).toBeInTheDocument();
    expect(screen.getByLabelText("Ім'я")).toHaveValue('Семен Лакатош');
    expect(await screen.findByText('2')).toBeInTheDocument();
  });

  it('зберігає нове ім’я', async () => {
    const fetchMock = vi
      .spyOn(globalThis, 'fetch')
      .mockReturnValueOnce(jsonResponse({ ...testUser, habits }))
      .mockReturnValueOnce(
        jsonResponse({ ...testUser, name: 'Іван Петренко', habits }),
      );
    renderPage(<ProfilePage />, '/profile');

    const nameInput = screen.getByLabelText("Ім'я");
    await userEvent.clear(nameInput);
    await userEvent.type(nameInput, 'Іван Петренко');
    await userEvent.click(screen.getByText('Зберегти'));

    expect(await screen.findByText('Збережено')).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: 'Іван Петренко' }),
    ).toBeInTheDocument();
    expect(JSON.parse(fetchMock.mock.calls[1][1].body)).toEqual({
      name: 'Іван Петренко',
      email: 'semen@example.com',
    });
  });

  it('показує помилку, якщо зберегти не вдалося', async () => {
    vi.spyOn(globalThis, 'fetch')
      .mockReturnValueOnce(jsonResponse({ ...testUser, habits }))
      .mockReturnValueOnce(jsonResponse({}, false));
    renderPage(<ProfilePage />, '/profile');

    await userEvent.click(screen.getByText('Зберегти'));

    expect(await screen.findByText('Помилка сервера')).toBeInTheDocument();
  });
});
