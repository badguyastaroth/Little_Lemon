import { Link } from 'react-router-dom';

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <img className="footer-logo" src="/lemon.svg" alt="Little Lemon logo" />

        <div>
          <h4>Navigation</h4>
          <nav aria-label="Footer navigation">
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/about">About</Link></li>
              <li><Link to="/menu">Menu</Link></li>
              <li><Link to="/reservations">Reservations</Link></li>
              <li><Link to="/order-online">Order Online</Link></li>
              <li><Link to="/login">Login</Link></li>
            </ul>
          </nav>
        </div>

        <div>
          <h4>Contact</h4>
          <address>
            <p>123 Example Street, Chicago, IL</p>
            <p><a href="tel:+13125550100">(312) 555-0100</a></p>
            <p><a href="mailto:hello@example.com">hello@example.com</a></p>
          </address>
        </div>

        <div>
          <h4>Social Media</h4>
          <ul>
            <li><a href="https://www.facebook.com/">Facebook</a></li>
            <li><a href="https://www.instagram.com/">Instagram</a></li>
            <li><a href="https://x.com/">X</a></li>
          </ul>
        </div>
      </div>
      <p className="footer-copy">&copy; {new Date().getFullYear()} Little Lemon</p>
    </footer>
  );
}

export default Footer;
