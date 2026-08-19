import React, { useState, useEffect } from 'react';
import { FiSun, FiMoon, FiMenu, FiX } from 'react-icons/fi';
import { useTheme } from '../context/ThemeContext';
import './Navbar.css';

const LINKS = [
  { href: '#home',    label: 'Home' },
  { href: '#about',   label: 'About' },
  { href: '#work',    label: 'Work' },
  { href: '#skills',  label: 'Skills' },
  { href: '#contact', label: 'Contact' },
];

const Navbar = () => {
  const { isDark, toggleTheme } = useTheme();
  const [menuOpen, setMenuOpen]   = useState(false);
  const [scrolled, setScrolled]   = useState(false);
  const [active, setActive]       = useState('home');

  /* ── Scroll spy + shrink ──────────────────────────────────────────────── */
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);

      // find the section closest to the top of the viewport
      const sectionIds = LINKS.map((l) => l.href.slice(1));
      let current = 'home';
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 100) current = id;
      }
      setActive(current);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  /* ── Smooth scroll to section ─────────────────────────────────────────── */
  const handleNav = (e, href) => {
    e.preventDefault();
    const id  = href.slice(1);
    const el  = document.getElementById(id);
    if (el) {
      const offset = 72; // navbar height
      const top = el.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
    setMenuOpen(false);
  };

  return (
    <nav className={`navbar${scrolled ? ' navbar--scrolled' : ''}`}>
      <div className="navbar__container">

        {/* Logo */}
        <a href="#home" className="navbar__logo" onClick={(e) => handleNav(e, '#home')}>
          <span className="navbar__logo-vs">VS</span>
          <span className="navbar__logo-dot">.</span>
        </a>

        {/* Links */}
        <ul className={`navbar__links${menuOpen ? ' navbar__links--open' : ''}`}>
          {LINKS.map(({ href, label }) => (
            <li key={href}>
              <a
                href={href}
                className={`navbar__link${active === href.slice(1) ? ' navbar__link--active' : ''}`}
                onClick={(e) => handleNav(e, href)}
              >
                {label}
              </a>
            </li>
          ))}
        </ul>

        {/* Actions */}
        <div className="navbar__actions">
          <button className="navbar__theme-btn" onClick={toggleTheme} aria-label="Toggle theme">
            {isDark ? <FiSun size={18} /> : <FiMoon size={18} />}
          </button>
          <button
            className="navbar__burger"
            onClick={() => setMenuOpen((p) => !p)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <FiX size={22} /> : <FiMenu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile overlay */}
      {menuOpen && (
        <div className="navbar__overlay" onClick={() => setMenuOpen(false)} />
      )}
    </nav>
  );
};

export default Navbar;
