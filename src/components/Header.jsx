import { NavLink } from 'react-router-dom';

export default function Header() {
  return (
    <header className="site-header">
      <nav className="nav container" aria-label="Main navigation">
        <NavLink className="brand" to="/" aria-label="Little Lemon home">
          <span className="brand-mark" aria-hidden="true">LL</span>
          <span>Little Lemon</span>
        </NavLink>
        <ul className="nav-links">
          <li><NavLink to="/">Home</NavLink></li>
          <li><a href="/#menu">Menu</a></li>
          <li><a href="/#about">About</a></li>
          <li><NavLink to="/booking">Reservations</NavLink></li>
        </ul>
      </nav>
    </header>
  );
}
