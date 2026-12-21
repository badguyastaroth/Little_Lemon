import { Link } from 'react-router-dom';

function CallToAction() {
  return (
    <section className="hero">
      <div className="hero-inner">
        <div className="hero-text">
          <h1>Little Lemon</h1>
          <h2>Chicago</h2>
          <p>
            We are a family owned Mediterranean restaurant, focused on
            traditional recipes served with a modern twist.
          </p>
          <Link to="/reservations" className="btn">Reserve a Table</Link>
        </div>
        <img className="hero-img" src="/images/hero.svg" alt="Bruschetta served on a slate board" />
      </div>
    </section>
  );
}

export default CallToAction;
