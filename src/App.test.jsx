import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import App from './App.jsx';
import AuthProvider from './context/AuthProvider.jsx';

function renderApp(path) {
  render(
    <MemoryRouter initialEntries={[path]}>
      <AuthProvider>
        <App />
      </AuthProvider>
    </MemoryRouter>,
  );
}

describe('App', () => {
  it('показує головну сторінку за адресою /', () => {
    renderApp('/');
    expect(
      screen.getByRole('heading', { name: 'Маленькі звички, великі зміни' }),
    ).toBeInTheDocument();
  });

  it('показує сторінку реєстрації за адресою /register', () => {
    renderApp('/register');
    expect(
      screen.getByRole('heading', { name: 'Реєстрація' }),
    ).toBeInTheDocument();
  });

  it.each(['/habits', '/stats', '/profile'])(
    'перенаправляє гостя з %s на вхід',
    (path) => {
      renderApp(path);
      expect(screen.getByRole('heading', { name: 'Вхід' })).toBeInTheDocument();
    },
  );
});
