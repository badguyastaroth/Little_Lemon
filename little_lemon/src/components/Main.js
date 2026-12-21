import { useReducer } from 'react';
import { Routes, Route, useNavigate } from 'react-router-dom';
import Homepage from './Homepage';
import Chicago from './Chicago';
import Specials from './Specials';
import BookingPage from './BookingPage';
import ConfirmedBooking from './ConfirmedBooking';

const Placeholder = ({ title }) => (
  <section className="booking"><h2>{title}</h2><p>Coming soon.</p></section>
);

// Used only if the API script did not load.
const defaultTimes = ['17:00', '18:00', '19:00', '20:00', '21:00', '22:00'];

const fetchTimes = (date) => (window.fetchAPI ? window.fetchAPI(date) : defaultTimes);

export const initializeTimes = () => fetchTimes(new Date());

export const updateTimes = (state, action) => {
  if (!action.date) return state;
  // Adding the time keeps the selected day in the local time zone.
  return fetchTimes(new Date(`${action.date}T00:00`));
};

function Main() {
  const [availableTimes, dispatch] = useReducer(updateTimes, undefined, initializeTimes);
  const navigate = useNavigate();

  const submitForm = (formData) => {
    const submitted = Boolean(window.submitAPI && window.submitAPI(formData));
    if (submitted) navigate('/confirmed');
    return submitted;
  };

  return (
    <main>
      <Routes>
        <Route path="/" element={<Homepage />} />
        <Route path="/about" element={<Chicago />} />
        <Route path="/menu" element={<Specials />} />
        <Route path="/reservations" element={<BookingPage availableTimes={availableTimes} dispatch={dispatch} submitForm={submitForm} />} />
        <Route path="/confirmed" element={<ConfirmedBooking />} />
        <Route path="/order-online" element={<Placeholder title="Order Online" />} />
        <Route path="/login" element={<Placeholder title="Login" />} />
      </Routes>
    </main>
  );
}

export default Main;
