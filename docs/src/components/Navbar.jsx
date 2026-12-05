import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { Globe, Menu, X } from 'lucide-react';
import { useLanguage } from '../services/LanguageContext';

export default function Navbar() {
  const { lang, toggleLanguage, t } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    { to: '/', label: t.nav.home },
    { to: '/education', label: t.nav.education },
    { to: '/plate', label: t.nav.plate },
    { to: '/games', label: t.nav.games },
    { to: '/planner', label: t.nav.planner },
    { to: '/parents', label: t.nav.parents },
    { to: '/dashboard', label: t.nav.dashboard }
  ];

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <NavLink to="/" className="brand-link" onClick={() => setMenuOpen(false)}>
          <svg width="42" height="42" viewBox="0 0 48 48" fill="none" aria-hidden="true">
            <circle cx="24" cy="24" r="22" fill="#E8F5E9" stroke="#43A047" strokeWidth="2.5" />
            <circle cx="24" cy="26" r="13" fill="#FFFDF7" stroke="#FFA149" strokeWidth="2.5" />
            <path d="M24 13C24 9 28 7 31 8C30 11 27 13 24 13Z" fill="#43A047" />
            <circle cx="19" cy="25" r="3.2" fill="#66BB6A" />
            <circle cx="29" cy="25" r="3.2" fill="#FFA149" />
            <circle cx="24" cy="31" r="3.2" fill="#FFD24C" />
          </svg>
          <div>
            <span className="brand-title">NutriKids</span>
            <span className="brand-subtitle">{t.brandSubtitle}</span>
          </div>
        </NavLink>

        <nav className={`nav-links ${menuOpen ? 'open' : ''}`} aria-label="Main navigation">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="nav-actions">
          <button
            type="button"
            className="lang-toggle"
            onClick={toggleLanguage}
            aria-label="Switch language between English and Kannada"
          >
            <Globe size={16} />
            <span>{lang === 'en' ? 'ಕನ್ನಡ' : 'English'}</span>
          </button>

          <button
            type="button"
            className="mobile-menu-btn"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>
    </header>
  );
}
