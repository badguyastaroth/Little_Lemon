import { Link } from 'react-router-dom';
import Nav from './Nav';

function Header() {
  return (
    <header className="site-header">
      <Link className="brand" to="/">
        <img className="brand-logo" src="/lemon.svg" alt="" />
        <span className="brand-name">LITTLE LEMON</span>
      </Link>
      <Nav />
    </header>
  );
}

export default Header;
