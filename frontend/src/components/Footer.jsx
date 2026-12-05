import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../services/LanguageContext';

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <h4>NutriKids</h4>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.93rem', maxWidth: '380px' }}>
              {t.footer.desc}
            </p>
          </div>

          <div>
            <h4>{t.footer.explore}</h4>
            <div className="footer-links">
              <Link to="/education">{t.nav.education}</Link>
              <Link to="/plate">{t.nav.plate}</Link>
              <Link to="/games">{t.nav.games}</Link>
              <Link to="/planner">{t.nav.planner}</Link>
            </div>
          </div>

          <div>
            <h4>{t.footer.community}</h4>
            <div className="footer-links">
              <Link to="/parents">{t.nav.parents}</Link>
              <Link to="/dashboard">{t.nav.dashboard}</Link>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} {t.footer.copyright}</span>
          <span>{t.common.disclaimer}</span>
        </div>
      </div>
    </footer>
  );
}
