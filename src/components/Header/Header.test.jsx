import { describe, expect, it } from 'vitest';
import { fireEvent, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Header from './Header.jsx';
import ProtectedRoute from '../ProtectedRoute/ProtectedRoute.jsx';
import { loginAs, renderPage, testUser } from '../../test/utils.jsx';

describe('Header', () => {
  it('для гостя показує кнопки входу і реєстрації', () => {
    renderPage(<Header isGuest />, '/about');

    expect(screen.getByText('Увійти')).toHaveAttribute('href', '/login');
    expect(screen.getByText('Реєстрація')).toHaveAttribute('href', '/register');
    expect(screen.getByText('habitflow')).toHaveAttribute('href', '/');
  });

  it('для користувача показує меню і ініціали', () => {
    loginAs(testUser);
    renderPage(<Header />, '/stats');

    expect(screen.getByText('звички')).toHaveAttribute('href', '/habits');
    expect(screen.getByText('статистика')).toHaveAttribute('href', '/stats');
    expect(screen.getByText('СЛ')).toBeInTheDocument();
    expect(screen.getByText('habitflow')).toHaveAttribute('href', '/habits');
  });

  it('відкриває і закриває меню користувача', async () => {
    loginAs(testUser);
    renderPage(<Header />, '/stats');

    await userEvent.click(screen.getByLabelText('Меню користувача'));
    expect(screen.getByText('semen@example.com')).toBeInTheDocument();
    expect(screen.getByText('Налаштування')).toHaveAttribute(
      'href',
      '/profile',
    );

    fireEvent.mouseDown(screen.getByText('статистика'));
    expect(screen.queryByText('Налаштування')).not.toBeInTheDocument();
  });

  it('не закриває меню при кліку всередині нього', async () => {
    loginAs(testUser);
    renderPage(<Header />, '/stats');

    await userEvent.click(screen.getByLabelText('Меню користувача'));
    fireEvent.mouseDown(screen.getByText('semen@example.com'));

    expect(screen.getByText('Налаштування')).toBeInTheDocument();
  });

  it('закриває меню після переходу в налаштування', async () => {
    loginAs(testUser);
    renderPage(<Header />, '/stats');

    await userEvent.click(screen.getByLabelText('Меню користувача'));
    await userEvent.click(screen.getByText('Налаштування'));

    expect(screen.getByText('Сторінка профілю')).toBeInTheDocument();
  });

  it('кнопка «Вийти» виходить з акаунта', async () => {
    loginAs(testUser);
    renderPage(
      <ProtectedRoute>
        <Header />
      </ProtectedRoute>,
      '/stats',
    );

    await userEvent.click(screen.getByLabelText('Меню користувача'));
    await userEvent.click(screen.getByText('Вийти'));

    expect(localStorage.getItem('user')).toBeNull();
    expect(screen.getByText('Сторінка входу')).toBeInTheDocument();
  });
});
