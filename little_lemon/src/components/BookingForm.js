import { useState } from 'react';

function BookingForm({ availableTimes, dispatch, submitForm }) {
  const [date, setDate] = useState('');
  const [time, setTime] = useState('17:00');
  const [guests, setGuests] = useState(2);
  const [occasion, setOccasion] = useState('Birthday');
  const [failed, setFailed] = useState(false);

  // If the chosen time is not offered on the new date, use the first one.
  const selectedTime = availableTimes.includes(time) ? time : availableTimes[0] || '';

  const handleDateChange = (e) => {
    setDate(e.target.value);
    dispatch({ date: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setFailed(!submitForm({ date, time: selectedTime, guests, occasion }));
  };

  return (
    <form onSubmit={handleSubmit}>
      <label htmlFor="res-date">Choose date</label>
      <input type="date" id="res-date" required value={date} onChange={handleDateChange} />

      <label htmlFor="res-time">Choose time</label>
      <select id="res-time" required value={selectedTime} onChange={(e) => setTime(e.target.value)}>
        {availableTimes.map((t) => <option key={t}>{t}</option>)}
      </select>

      <label htmlFor="guests">Number of guests</label>
      <input type="number" id="guests" min="1" max="10" required value={guests} onChange={(e) => setGuests(e.target.value)} />

      <label htmlFor="occasion">Occasion</label>
      <select id="occasion" value={occasion} onChange={(e) => setOccasion(e.target.value)}>
        <option>Birthday</option>
        <option>Anniversary</option>
      </select>

      {failed && <p role="alert">Your reservation could not be submitted. Please try again.</p>}

      <button className="btn" type="submit">Make Your reservation</button>
    </form>
  );
}

export default BookingForm;
