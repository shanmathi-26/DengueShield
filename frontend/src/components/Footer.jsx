import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

export default function Footer() {
  const { t } = useTranslation();
  return (
    <footer className="mt-5 pt-5 pb-4 shadow-lg" style={{ backgroundColor: 'var(--theme-surface)', color: 'var(--theme-text-primary)', borderTop: '4px solid var(--brand-primary)' }}>
      <div className="container">
        <div className="row gy-4">
          <div className="col-lg-4 col-md-6 mb-4 mb-lg-0">
            <Link className="d-flex align-items-center mb-3 text-decoration-none" to="/">
              <i className="bi bi-shield-shaded me-2 text-primary fs-4"></i>
              <span className="fw-bold fs-5" style={{ color: 'var(--theme-text-primary)' }}>{t('app_title')}</span>
            </Link>
            <p className="text-muted small mb-4">
              {t('home_hero_desc')}
            </p>
            <div className="d-flex gap-3">
              <a href="https://twitter.com/dengueshield" target="_blank" rel="noreferrer" className="text-muted text-decoration-none fs-5" aria-label="Twitter/X"><i className="bi bi-twitter-x"></i></a>
              <a href="https://facebook.com/dengueshield" target="_blank" rel="noreferrer" className="text-muted text-decoration-none fs-5" aria-label="Facebook"><i className="bi bi-facebook"></i></a>
              <a href="https://instagram.com/dengueshield" target="_blank" rel="noreferrer" className="text-muted text-decoration-none fs-5" aria-label="Instagram"><i className="bi bi-instagram"></i></a>
              <a href="https://linkedin.com/company/dengueshield" target="_blank" rel="noreferrer" className="text-muted text-decoration-none fs-5" aria-label="LinkedIn"><i className="bi bi-linkedin"></i></a>
            </div>
          </div>
          
          <div className="col-lg-2 col-md-6 mb-4 mb-lg-0">
            <h6 className="fw-bold mb-3">{t('quick_links', 'Quick Links')}</h6>
            <ul className="list-unstyled d-flex flex-column gap-2 mb-0">
              <li><Link to="/about" className="text-muted text-decoration-none small">{t('about_us', 'About Us')}</Link></li>
              <li><Link to="/contact" className="text-muted text-decoration-none small">{t('contact_us', 'Contact Us')}</Link></li>
              <li><Link to="/login" className="text-muted text-decoration-none small">{t('login_btn', 'Login')}</Link></li>
              <li><Link to="/register" className="text-muted text-decoration-none small">{t('register_btn', 'Register')}</Link></li>
            </ul>
          </div>
          
          <div className="col-lg-3 col-md-6 mb-4 mb-lg-0">
            <h6 className="fw-bold mb-3">{t('resources', 'Resources')}</h6>
            <ul className="list-unstyled d-flex flex-column gap-2 mb-0">
              <li><Link to="/how-it-works" className="text-muted text-decoration-none small">{t('how_it_works', 'How It Works')}</Link></li>
              <li><Link to="/prevention" className="text-muted text-decoration-none small">{t('dengue_prevention', 'Dengue Prevention')}</Link></li>
              <li><Link to="/guidelines" className="text-muted text-decoration-none small">{t('city_health_guidelines', 'Health Guidelines')}</Link></li>
            </ul>
          </div>
          
          <div className="col-lg-3 col-md-6">
            <h6 className="fw-bold mb-3">{t('legal', 'Legal')}</h6>
            <ul className="list-unstyled d-flex flex-column gap-2 mb-0">
              <li><Link to="/privacy" className="text-muted text-decoration-none small">{t('privacy_policy', 'Privacy Policy')}</Link></li>
              <li><Link to="/terms" className="text-muted text-decoration-none small">{t('terms_of_service', 'Terms of Service')}</Link></li>
              <li><Link to="/cookies" className="text-muted text-decoration-none small">{t('cookie_policy', 'Cookie Policy')}</Link></li>
            </ul>
          </div>
        </div>
        
      </div>
    </footer>
  );
}
