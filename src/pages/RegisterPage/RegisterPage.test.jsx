import { describe, expect, it, vi } from 'vitest';
import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import RegisterPage from './RegisterPage.jsx';
import { jsonResponse, renderPage } from '../../test/utils.jsx';

async function fillForm(email) {
  await userEvent.type(screen.getByLabelText("Ім'я"), 'Тест Тестович');
  await userEvent.type(screen.getByLabelText('Електронна пошта'), email);
  await userEvent.type(screen.getByLabelText('Пароль'), '123456');
  await userEvent.click(
    screen.getByRole('button', { name: 'Зареєструватися →' }),
  );
}

describe('RegisterPage', () => {
  it('показує помилку, якщо email уже зайнятий', async () => {
    vi.spyOn(globalThis, 'fetch').mockReturnValue(
      jsonResponse([{ id: '1', email: 'test@example.com' }]),
    );
    renderPage(<RegisterPage />, '/register');

    await fillForm('test@example.com');

    expect(
      await screen.findByText('Цей email уже зареєстровано'),
    ).toBeInTheDocument();
  });

  it('створює користувача і переходить до звичок', async () => {
    const fetchMock = vi
      .spyOn(globalThis, 'fetch')
      .mockReturnValueOnce(jsonResponse([]))
      .mockReturnValueOnce(
        jsonResponse({
          id: '2',
          name: 'Тест Тестович',
          email: 'new@example.com',
        }),
      );
    renderPage(<RegisterPage />, '/register');

    await fillForm('new@example.com');

    expect(await screen.findByText('Сторінка звичок')).toBeInTheDocument();
    expect(JSON.parse(fetchMock.mock.calls[1][1].body)).toEqual({
      name: 'Тест Тестович',
      email: 'new@example.com',
      password: '123456',
      habits: [],
    });
  });

  it('має посилання на вхід', () => {
    renderPage(<RegisterPage />, '/register');
    expect(screen.getByText('Увійти')).toHaveAttribute('href', '/login');
  });
});
