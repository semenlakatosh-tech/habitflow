import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import Footer from './Footer.jsx';

describe('Footer', () => {
  it('показує рік і назву', () => {
    render(<Footer />);
    expect(screen.getByText('© 2026 habitflow')).toBeInTheDocument();
  });
});
