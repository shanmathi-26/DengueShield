import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

export default function PublicNavbar() {
  const { t, i18n } = useTranslation();

  return (
    <nav className="navbar navbar-expand-lg border-bottom sticky-top animate__animated animate__fadeIn" style={{ backgroundColor: 'var(--theme-surface)', zIndex: 1020 }}>
      <div className="container-fluid px-4 py-2">
        <Link className="navbar-brand fw-bold brand-text d-flex align-items-center" to="/">
          <i className="bi bi-shield-shaded me-2 text-primary fs-4"></i>{t('app_title')}
        </Link>
        <div className="d-flex align-items-center ms-auto gap-3">
          
          {/* Language Toggle */}
          <div className="dropdown">
            <button className="btn btn-sm btn-outline-secondary dropdown-toggle" type="button" data-bs-toggle="dropdown">
              {(i18n.language || 'en').split('-')[0].toUpperCase()}
            </button>
            <ul className="dropdown-menu dropdown-menu-end">
              <li><button className="dropdown-item" onClick={() => i18n.changeLanguage('en')}>English</button></li>
              <li><button className="dropdown-item" onClick={() => i18n.changeLanguage('ta')}>தமிழ் (Tamil)</button></li>
            </ul>
          </div>

          <Link to="/login" className="btn btn-sm btn-outline-secondary">Login</Link>
          <Link to="/register" className="btn btn-sm btn-primary px-3">Register</Link>
        </div>
      </div>
    </nav>
  );
}
