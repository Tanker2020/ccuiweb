import { Link, NavLink, useLocation } from 'react-router-dom';
import { useState, useEffect } from 'react';
import './Navbar.css';

export default function Navbar() {
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const links = [
    { to: '/',          label: 'Home' },
    { to: '/about',     label: 'About Us' },
    { to: '/services',  label: 'Services' },
    { to: '/literacy',  label: 'Financial Literacy' },
    { to: '/support',   label: 'Support Us' },
  ];

  return (
    <nav className={`site-nav${scrolled ? ' scrolled' : ''}`} id="site-nav">
      <div className="nav-inner container">
        <Link to="/" className="nav-logo" aria-label="CSCU Home">
          <img
            src="/cscuwhiteblacktexthl-transparent.png"
            alt="Carolina Students' Credit Union"
            className="nav-logo-img"
          />
        </Link>

        <ul className="nav-links" role="list">
          {links.map(l => (
            <li key={l.to}>
              <NavLink to={l.to} end={l.to === '/'} className={({ isActive }) => isActive ? 'active' : ''}>
                {l.label}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="nav-cta">
          <a href="#contact" className="btn nav-contact-btn">Contact Us</a>
        </div>

        <button
          className="nav-hamburger"
          id="nav-hamburger"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen(p => !p)}
        >
          <span style={{ transform: open ? 'rotate(45deg) translate(5px,5px)' : '' }} />
          <span style={{ opacity: open ? 0 : 1 }} />
          <span style={{ transform: open ? 'rotate(-45deg) translate(5px,-5px)' : '' }} />
        </button>
      </div>

      {open && (
        <div className="nav-mobile" role="menu">
          {links.map(l => (
            <NavLink key={l.to} to={l.to} end={l.to === '/'}>{l.label}</NavLink>
          ))}
          <a href="#contact">Contact Us</a>
        </div>
      )}
    </nav>
  );
}
