import React, { useEffect, useState } from 'react';
import { FiMail, FiPhone, FiLinkedin } from 'react-icons/fi';
import { getProfile } from '../api';
import './Footer.css';

const NAV_LINKS = [
  { href: '#home',    label: 'Home'    },
  { href: '#about',   label: 'About'   },
  { href: '#work',    label: 'Work'    },
  { href: '#skills',  label: 'Skills'  },
  { href: '#contact', label: 'Contact' },
];

const Footer = () => {
  const [profile, setProfile] = useState({
    name:     'Vrushant Sheldiya',
    email:    'vrushantsheldiya@gmail.com',
    phone:    '9904184708',
    linkedin: 'https://www.linkedin.com/in/vrushant-sheldiya-a7b3aa2a6',
  });

  useEffect(() => {
    getProfile().then((res) => setProfile(res.data)).catch(() => {});
  }, []);

  const scrollTo = (e, href) => {
    e.preventDefault();
    const id = href.slice(1);
    const el = document.getElementById(id);
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 72;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  return (
    <footer className="footer">
      <div className="footer__container">

        <div className="footer__brand">
          <span className="footer__logo">VS<span className="accent">.</span></span>
          <p className="footer__tagline">Crafting stories, frame by frame.</p>
        </div>

        <div className="footer__nav">
          <h4 className="footer__heading">Quick Links</h4>
          <ul>
            {NAV_LINKS.map(({ href, label }) => (
              <li key={href}>
                <a href={href} onClick={(e) => scrollTo(e, href)}>{label}</a>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer__contact">
          <h4 className="footer__heading">Contact</h4>
          <a href={`mailto:${profile.email}`} className="footer__contact-item">
            <FiMail size={15} /><span>{profile.email}</span>
          </a>
          <a href={`tel:${profile.phone}`} className="footer__contact-item">
            <FiPhone size={15} /><span>+91 {profile.phone}</span>
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" className="footer__contact-item">
            <FiLinkedin size={15} /><span>LinkedIn</span>
          </a>
        </div>

      </div>

      <div className="footer__bottom">
        <p>© {new Date().getFullYear()} {profile.name}. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
