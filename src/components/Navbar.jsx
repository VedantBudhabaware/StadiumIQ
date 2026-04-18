import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  FaFootballBall, FaBars, FaTimes, FaMoon, FaSun,
  FaHome, FaMapMarkedAlt, FaClock, FaCompass, FaUtensils,
  FaTachometerAlt
} from 'react-icons/fa';
import './Navbar.css';

/**
 * Navbar — Responsive top navigation bar with dark-mode toggle.
 * Props:
 *   darkMode {boolean}  — current theme state
 *   toggleDark {fn}     — callback to flip theme
 */
const Navbar = ({ darkMode, toggleDark }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled]  = useState(false);
  const location = useLocation();

  /* Collapse mobile menu on route change */
  useEffect(() => { setMenuOpen(false); }, [location]);

  /* Add backdrop-blur class after scroll */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinks = [
    { to: '/',           label: 'Home',        icon: <FaHome /> },
    { to: '/crowd-map',  label: 'Crowd Map',   icon: <FaMapMarkedAlt /> },
    { to: '/queue',      label: 'Queue Status', icon: <FaClock /> },
    { to: '/navigation', label: 'Navigation',  icon: <FaCompass /> },
    { to: '/order',      label: 'Order Food',  icon: <FaUtensils /> },
    { to: '/dashboard',  label: 'Dashboard',   icon: <FaTachometerAlt /> },
  ];

  return (
    <nav className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="container nav-inner">
        {/* Logo */}
        <Link to="/" className="nav-logo">
          <span className="nav-logo-icon"><FaFootballBall /></span>
          <span className="nav-logo-text">StadiumIQ</span>
        </Link>

        {/* Desktop links */}
        <ul className="nav-links">
          {navLinks.map(({ to, label, icon }) => (
            <li key={to}>
              <Link
                to={to}
                className={`nav-link ${location.pathname === to ? 'nav-link--active' : ''}`}
              >
                <span className="nav-link-icon">{icon}</span>
                {label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Controls */}
        <div className="nav-controls">
          <button
            className="btn btn-ghost dark-toggle"
            onClick={toggleDark}
            title={darkMode ? 'Switch to Light' : 'Switch to Dark'}
            aria-label="Toggle dark mode"
          >
            {darkMode ? <FaSun /> : <FaMoon />}
          </button>

          {/* Hamburger */}
          <button
            className="hamburger"
            onClick={() => setMenuOpen(v => !v)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div className={`mobile-menu ${menuOpen ? 'mobile-menu--open' : ''}`}>
        {navLinks.map(({ to, label, icon }) => (
          <Link
            key={to}
            to={to}
            className={`mobile-link ${location.pathname === to ? 'mobile-link--active' : ''}`}
          >
            {icon} {label}
          </Link>
        ))}
      </div>
    </nav>
  );
};

export default Navbar;
