import { render, screen, fireEvent } from '@testing-library/react';
import BookingForm from './BookingForm';

const renderForm = (availableTimes = ['17:00', '18:00']) => {
  const submitForm = jest.fn(() => true);
  render(<BookingForm availableTimes={availableTimes} dispatch={jest.fn()} submitForm={submitForm} />);
  return {
    submitForm,
    date: screen.getByLabelText('Choose date'),
    time: screen.getByLabelText('Choose time'),
    guests: screen.getByLabelText('Number of guests'),
    occasion: screen.getByLabelText('Occasion'),
    button: screen.getByRole('button'),
  };
};

const change = (element, value) => fireEvent.change(element, { target: { value } });

test('renders the "Choose date" label', () => {
  renderForm();
  expect(screen.getByText('Choose date')).toBeInTheDocument();
});

describe('HTML5 validation attributes', () => {
  test('date field', () => {
    const { date } = renderForm();
    expect(date).toHaveAttribute('type', 'date');
    expect(date).toBeRequired();
    expect(date.getAttribute('min')).toMatch(/^\d{4}-\d{2}-\d{2}$/);
  });

  test('time field', () => {
    const { time } = renderForm();
    expect(time).toBeRequired();
  });

  test('guests field', () => {
    const { guests } = renderForm();
    expect(guests).toHaveAttribute('type', 'number');
    expect(guests).toBeRequired();
    expect(guests).toHaveAttribute('min', '1');
    expect(guests).toHaveAttribute('max', '10');
    expect(guests).toHaveAttribute('step', '1');
  });

  test('occasion field', () => {
    const { occasion } = renderForm();
    expect(occasion).toBeRequired();
  });
});

describe('JavaScript validation', () => {
  test('accepts a future date', () => {
    const { date, button } = renderForm();
    change(date, '2999-01-01');
    expect(date).toHaveAttribute('aria-invalid', 'false');
    expect(button).toBeEnabled();
  });

  test('rejects a past or empty date', () => {
    const { date, button } = renderForm();
    change(date, '2000-01-01');
    expect(screen.getByText('The date cannot be in the past.')).toBeInTheDocument();
    expect(button).toBeDisabled();

    change(date, '');
    expect(screen.getByText('Please choose a date.')).toBeInTheDocument();
    expect(button).toBeDisabled();
  });

  test('accepts an available time', () => {
    const { date, time, button } = renderForm();
    change(date, '2999-01-01');
    change(time, '18:00');
    fireEvent.blur(time);
    expect(time).toHaveAttribute('aria-invalid', 'false');
    expect(button).toBeEnabled();
  });

  test('rejects the form when there are no available times', () => {
    const { date, time, button } = renderForm([]);
    change(date, '2999-01-01');
    fireEvent.blur(time);
    expect(screen.getByText('Please choose an available time.')).toBeInTheDocument();
    expect(button).toBeDisabled();
  });

  test.each(['1', '10'])('accepts %s guests', (value) => {
    const { date, guests, button } = renderForm();
    change(date, '2999-01-01');
    change(guests, value);
    expect(guests).toHaveAttribute('aria-invalid', 'false');
    expect(button).toBeEnabled();
  });

  test.each(['0', '11', '2.5', ''])('rejects "%s" guests', (value) => {
    const { date, guests, button } = renderForm();
    change(date, '2999-01-01');
    change(guests, value);
    expect(screen.getByText('Guests must be a whole number from 1 to 10.')).toBeInTheDocument();
    expect(button).toBeDisabled();
  });

  test('accepts a listed occasion', () => {
    const { date, occasion, button } = renderForm();
    change(date, '2999-01-01');
    change(occasion, 'Anniversary');
    fireEvent.blur(occasion);
    expect(occasion).toHaveAttribute('aria-invalid', 'false');
    expect(button).toBeEnabled();
  });

  test('rejects an empty occasion', () => {
    const { date, occasion, button } = renderForm();
    change(date, '2999-01-01');
    change(occasion, '');
    fireEvent.blur(occasion);
    expect(screen.getByText('Please choose an occasion.')).toBeInTheDocument();
    expect(button).toBeDisabled();
  });

  test('submits the data only when the form is valid', () => {
    const { date, button, submitForm } = renderForm();
    fireEvent.click(button);
    expect(submitForm).not.toHaveBeenCalled();

    change(date, '2999-01-01');
    fireEvent.click(button);
    expect(submitForm).toHaveBeenCalledWith({
      date: '2999-01-01', time: '17:00', guests: 2, occasion: 'Birthday',
    });
  });
});
