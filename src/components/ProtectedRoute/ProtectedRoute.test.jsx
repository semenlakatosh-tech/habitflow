import { describe, expect, it } from 'vitest';
import { screen } from '@testing-library/react';
import ProtectedRoute from './ProtectedRoute.jsx';
import { loginAs, renderPage, testUser } from '../../test/utils.jsx';

describe('ProtectedRoute', () => {
  it('перенаправляє гостя на сторінку входу', () => {
    renderPage(
      <ProtectedRoute>
        <p>Секрет</p>
      </ProtectedRoute>,
      '/stats',
    );

    expect(screen.getByText('Сторінка входу')).toBeInTheDocument();
    expect(screen.queryByText('Секрет')).not.toBeInTheDocument();
  });

  it('показує сторінку користувачу, який увійшов', () => {
    loginAs(testUser);
    renderPage(
      <ProtectedRoute>
        <p>Секрет</p>
      </ProtectedRoute>,
      '/stats',
    );

    expect(screen.getByText('Секрет')).toBeInTheDocument();
  });
});
