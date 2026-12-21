import { render, screen } from '@testing-library/react';
import BookingForm from './BookingForm';

test('renders the "Choose date" label', () => {
  render(<BookingForm availableTimes={['17:00']} dispatch={jest.fn()} />);
  const labelElement = screen.getByText('Choose date');
  expect(labelElement).toBeInTheDocument();
});
