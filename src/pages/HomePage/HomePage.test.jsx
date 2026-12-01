import { describe, expect, it } from 'vitest';
import { screen } from '@testing-library/react';
import HomePage from './HomePage.jsx';
import { renderPage } from '../../test/utils.jsx';

describe('HomePage', () => {
  it('показує заголовок, кнопку і можливості', () => {
    renderPage(<HomePage />, '/home');

    expect(
      screen.getByRole('heading', { name: 'Маленькі звички, великі зміни' }),
    ).toBeInTheDocument();
    expect(screen.getByText('Почати')).toHaveAttribute('href', '/register');
    expect(screen.getByText('Щоденні відмітки')).toBeInTheDocument();
    expect(screen.getByText('Серії днів')).toBeInTheDocument();
  });

  it('показує таблицю прикладу звичок', () => {
    renderPage(<HomePage />, '/home');

    expect(screen.getAllByRole('row')).toHaveLength(4);
    expect(screen.getByText('Зарядка')).toBeInTheDocument();
  });
});
