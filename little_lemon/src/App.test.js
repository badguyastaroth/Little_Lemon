import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import App from './App';

test('renders restaurant name', () => {
  render(<MemoryRouter><App /></MemoryRouter>);
  expect(screen.getAllByRole('heading', { name: /little lemon/i }).length).toBeGreaterThan(0);
});
