import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import HabitCard from './HabitCard.jsx';

describe('HabitCard', () => {
  it('показує назву, мету і серію', () => {
    render(<HabitCard title="Читати" goal="20 хв" streak={5} done={false} />);

    expect(screen.getByText('Читати')).toBeInTheDocument();
    expect(screen.getByText('20 хв')).toBeInTheDocument();
    expect(screen.getByText('5 д')).toBeInTheDocument();
  });

  it('показує галочку для виконаної звички', () => {
    render(<HabitCard title="Читати" streak={1} done />);

    expect(screen.getByLabelText('Зняти відмітку')).toHaveTextContent('✓');
  });

  it('не показує мету, якщо її немає', () => {
    render(<HabitCard title="Читати" goal="" streak={0} done={false} />);

    expect(screen.getByLabelText('Відмітити')).toHaveTextContent('');
    expect(screen.queryByText('20 хв')).not.toBeInTheDocument();
  });

  it('викликає onToggle і onDelete', async () => {
    const onToggle = vi.fn();
    const onDelete = vi.fn();
    render(
      <HabitCard
        title="Читати"
        streak={0}
        done={false}
        onToggle={onToggle}
        onDelete={onDelete}
      />,
    );

    await userEvent.click(screen.getByLabelText('Відмітити'));
    await userEvent.click(screen.getByText('видалити'));

    expect(onToggle).toHaveBeenCalledTimes(1);
    expect(onDelete).toHaveBeenCalledTimes(1);
  });
});
