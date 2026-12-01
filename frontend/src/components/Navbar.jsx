import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../context/AuthContext';
import api from '../api/axios';
import AINotificationBell from './AINotificationBell';

export default function Navbar({ onToggleSidebar, onToggleCollapse, isSidebarCollapsed }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const { t, i18n } = useTranslation();
  const [unread, setUnread] = useState(0);
  const [avatar, setAvatar] = useState(null);

  // Avatar Management
  useEffect(() => {
    if (!user) return;
    const loadAvatar = () => {
      const saved = localStorage.getItem(`avatar_${user.id}`);
      if (saved) setAvatar(saved);
    };
    loadAvatar();
    window.addEventListener('avatar-updated', loadAvatar);
    return () => window.removeEventListener('avatar-updated', loadAvatar);
  }, [user]);

  // Theme Management (Listen for changes from Settings)
  useEffect(() => {
    const applyTheme = (t) => {
      document.documentElement.setAttribute('data-theme', t);
    };
    
    // Initial apply
    applyTheme(localStorage.getItem('theme') || 'light');

    // Listen for storage changes in case Settings updates the theme
    const handleStorageChange = (e) => {
      if (e.key === 'theme') {
        applyTheme(e.newValue || 'light');
      }
    };
    window.addEventListener('storage', handleStorageChange);
    
    // Custom event for same-window updates since 'storage' only fires across tabs
    const handleLocalChange = () => applyTheme(localStorage.getItem('theme') || 'light');
    window.addEventListener('theme-changed', handleLocalChange);

    return () => {
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('theme-changed', handleLocalChange);
    };
  }, []);

  useEffect(() => {
    if (!user) return;
    const fetchUnread = () => {
      api.get('/notifications').then(({ data }) => {
        setUnread(data.notifications.filter((n) => !n.is_read).length);
      }).catch(() => {});
    };
    fetchUnread();
    window.addEventListener('notifications-updated', fetchUnread);
    return () => {
      window.removeEventListener('notifications-updated', fetchUnread);
    };
  }, [user]);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header className="floating-navbar d-flex align-items-center justify-content-between p-3 px-4 animate__animated animate__fadeIn">
      <div className="d-flex align-items-center">
        {/* Sidebar Toggle (Mobile & Desktop) */}
        <button className="btn btn-light me-3 border-0 shadow-sm" onClick={() => {
          if (window.innerWidth >= 992 && onToggleCollapse) {
            onToggleCollapse();
          } else if (onToggleSidebar) {
            onToggleSidebar();
          }
        }}>
          <i className="bi bi-list fs-5 text-dark"></i>
        </button>
        
        {/* Brand Name (Always on Mobile, Only on Desktop if Sidebar is collapsed) */}
        <span className={`fw-bold brand-text fs-5 ${!isSidebarCollapsed ? 'd-lg-none' : ''}`}>
          {t('app_title')}
        </span>
      </div>

      <div className="d-flex align-items-center gap-3">
          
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

          {user ? (
            <>
              <AINotificationBell />
              <div className="vr mx-2 d-none d-md-block text-muted"></div>
              <div className="dropdown">
                <button 
                  className="btn btn-sm btn-outline-secondary d-flex align-items-center justify-content-center border-0 rounded-circle p-0 overflow-hidden" 
                  style={{ width: '40px', height: '40px' }}
                  type="button" 
                  data-bs-toggle="dropdown"
                >
                  {avatar ? (
                    <img src={avatar} alt="Profile" className="w-100 h-100 object-fit-cover" />
                  ) : (
                    <i className="bi bi-person-circle fs-4 text-primary"></i>
                  )}
                </button>
                <ul className="dropdown-menu dropdown-menu-end shadow-sm border-0 mt-2">
                  <li className="px-3 py-2 border-bottom mb-1">
                    <span className="d-block fw-bold text-dark">{user.name}</span>
                    {user.role !== 'citizen' && (
                      <span className="d-block text-muted small mt-1 mb-1">
                        ID: {user.officer_id || user.officerId || user.manager_id || user.managerId || (user.role === 'manager' ? 'MGR-' : user.role === 'officer' ? 'OFF-' : user.role === 'employee' ? 'EMP-' : 'ADM-') + String(user.id).padStart(3, '0')}
                      </span>
                    )}
                    <span className="badge bg-primary text-white text-capitalize mt-1">{user.role}</span>
                  </li>
                  <li><Link className="dropdown-item py-2" to={`/${user.role}/profile`}><i className="bi bi-person text-muted me-2"></i>{t('my_profile')}</Link></li>
                  <li><Link className="dropdown-item py-2" to={`/${user.role}/settings`}><i className="bi bi-gear text-muted me-2"></i>{t('settings')}</Link></li>
                  <li><hr className="dropdown-divider" /></li>
                  <li>
                    <button className="dropdown-item py-2 text-danger fw-medium" onClick={handleLogout}>
                      <i className="bi bi-box-arrow-right me-2"></i>{t('logout')}
                    </button>
                  </li>
                </ul>
              </div>
            </>
          ) : (
            <>
              <Link to="/login" className="btn btn-sm btn-outline-secondary">Login</Link>
              <Link to="/register" className="btn btn-sm btn-primary">Register</Link>
            </>
          )}
        </div>
    </header>
  );
}
