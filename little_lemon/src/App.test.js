import { render, screen } from '@testing-library/react';
import App from './App';

test('renders restaurant name', () => {
  render(<App />);
  expect(screen.getByRole('heading', { name: /little lemon/i })).toBeInTheDocument();
});
