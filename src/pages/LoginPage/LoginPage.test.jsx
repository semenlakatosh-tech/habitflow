import { describe, expect, it, vi } from 'vitest';
import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import LoginPage from './LoginPage.jsx';
import { jsonResponse, renderPage } from '../../test/utils.jsx';

const users = [
  {
    id: '1',
    name: 'Семен Лакатош',
    email: 'semen@example.com',
    password: '123456',
  },
];

async function fillForm(email, password) {
  await userEvent.type(screen.getByLabelText('Електронна пошта'), email);
  await userEvent.type(screen.getByLabelText('Пароль'), password);
  await userEvent.click(screen.getByRole('button', { name: 'Увійти →' }));
}

describe('LoginPage', () => {
  it('показує помилку при неправильному паролі', async () => {
    vi.spyOn(globalThis, 'fetch').mockReturnValue(jsonResponse(users));
    renderPage(<LoginPage />, '/login');

    await fillForm('semen@example.com', 'wrong');

    expect(
      await screen.findByText('Невірний email або пароль'),
    ).toBeInTheDocument();
  });

  it('входить і переходить до звичок', async () => {
    vi.spyOn(globalThis, 'fetch').mockReturnValue(jsonResponse(users));
    renderPage(<LoginPage />, '/login');

    await fillForm('semen@example.com', '123456');

    expect(await screen.findByText('Сторінка звичок')).toBeInTheDocument();
    expect(JSON.parse(localStorage.getItem('user'))).toEqual({
      id: '1',
      name: 'Семен Лакатош',
      email: 'semen@example.com',
    });
  });

  it('показує помилку, якщо сервер недоступний', async () => {
    vi.spyOn(globalThis, 'fetch').mockRejectedValue(new TypeError('fail'));
    renderPage(<LoginPage />, '/login');

    await fillForm('semen@example.com', '123456');

    expect(await screen.findByText('Сервер недоступний')).toBeInTheDocument();
  });

  it('має посилання на реєстрацію', () => {
    renderPage(<LoginPage />, '/login');
    expect(screen.getByText('Реєстрація')).toHaveAttribute('href', '/register');
  });
});
