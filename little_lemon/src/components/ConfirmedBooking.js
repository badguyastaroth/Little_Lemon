import { Link } from 'react-router-dom';

function ConfirmedBooking() {
  return (
    <section className="booking">
      <h2>Booking confirmed!</h2>
      <p>Thank you. Your table at Little Lemon has been reserved.</p>
      <Link to="/" className="btn">Back to Home</Link>
    </section>
  );
}

export default ConfirmedBooking;
