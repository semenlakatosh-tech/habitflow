import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import StatCard from './StatCard.jsx';

describe('StatCard', () => {
  it('показує назву, значення і одиниці', () => {
    render(<StatCard label="Найдовша серія" value={9} unit="днів" />);

    expect(screen.getByText('Найдовша серія')).toBeInTheDocument();
    expect(screen.getByText('9')).toBeInTheDocument();
    expect(screen.getByText('днів')).toBeInTheDocument();
  });

  it('показує смугу прогресу потрібної ширини', () => {
    const { container } = render(
      <StatCard label="За тиждень" value="81%" progress={81} />,
    );

    expect(container.querySelector('[style]')).toHaveStyle({ width: '81%' });
  });

  it('не показує смугу, якщо прогрес не переданий', () => {
    const { container } = render(<StatCard label="Серія" value={1} />);

    expect(container.querySelector('[style]')).toBeNull();
  });
});
