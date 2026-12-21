import { useState } from 'react';

const occasions = ['Birthday', 'Anniversary'];

// Today as YYYY-MM-DD in the local time zone.
const getToday = () => {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${now.getFullYear()}-${month}-${day}`;
};

function BookingForm({ availableTimes, dispatch, submitForm }) {
  const [date, setDate] = useState('');
  const [time, setTime] = useState('17:00');
  const [guests, setGuests] = useState(2);
  const [occasion, setOccasion] = useState('Birthday');
  const [failed, setFailed] = useState(false);

  // If the chosen time is not offered on the new date, use the first one.
  const selectedTime = availableTimes.includes(time) ? time : availableTimes[0] || '';

  const [touched, setTouched] = useState({});

  const today = getToday();
  const errors = {
    date: !date ? 'Please choose a date.' : date < today ? 'The date cannot be in the past.' : '',
    time: availableTimes.includes(selectedTime) ? '' : 'Please choose an available time.',
    guests: Number.isInteger(Number(guests)) && guests >= 1 && guests <= 10
      ? '' : 'Guests must be a whole number from 1 to 10.',
    occasion: occasions.includes(occasion) ? '' : 'Please choose an occasion.',
  };
  const isValid = Object.values(errors).every((error) => !error);

  const touch = (field) => () => setTouched((current) => ({ ...current, [field]: true }));

  const showError = (field) => touched[field] && errors[field] && (
    <p className="error" id={`${field}-error`} role="alert">{errors[field]}</p>
  );

  const errorProps = (field) => ({
    onBlur: touch(field),
    'aria-invalid': Boolean(touched[field] && errors[field]),
    'aria-describedby': touched[field] && errors[field] ? `${field}-error` : undefined,
  });

  const handleDateChange = (e) => {
    setDate(e.target.value);
    touch('date')();
    dispatch({ date: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!isValid) return;
    setFailed(!submitForm({ date, time: selectedTime, guests, occasion }));
  };

  return (
    <form onSubmit={handleSubmit}>
      <label htmlFor="res-date">Choose date</label>
      <input type="date" id="res-date" required min={today} value={date} onChange={handleDateChange} {...errorProps('date')} />
      {showError('date')}

      <label htmlFor="res-time">Choose time</label>
      <select id="res-time" required value={selectedTime} onChange={(e) => setTime(e.target.value)} {...errorProps('time')}>
        {availableTimes.map((t) => <option key={t}>{t}</option>)}
      </select>
      {showError('time')}

      <label htmlFor="guests">Number of guests</label>
      <input type="number" id="guests" min="1" max="10" step="1" required value={guests} onChange={(e) => { setGuests(e.target.value); touch('guests')(); }} {...errorProps('guests')} />
      {showError('guests')}

      <label htmlFor="occasion">Occasion</label>
      <select id="occasion" required value={occasion} onChange={(e) => setOccasion(e.target.value)} {...errorProps('occasion')}>
        {occasions.map((o) => <option key={o}>{o}</option>)}
      </select>
      {showError('occasion')}

      {failed && <p role="alert">Your reservation could not be submitted. Please try again.</p>}

      <button className="btn" type="submit" disabled={!isValid} aria-label="On Click">Make Your reservation</button>
    </form>
  );
}

export default BookingForm;
