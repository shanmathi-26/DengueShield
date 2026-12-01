import React from 'react';
import { NavLink } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

const LINKS = {
  citizen: [
    { to: '/citizen', label: 'Dashboard', icon: 'bi-grid-1x2', end: true },
    { to: '/citizen/report', label: 'New Complaint', icon: 'bi-pencil-square' },
    { to: '/citizen/complaints', label: 'My Complaints', icon: 'bi-card-list' },
    { type: 'heading', label: 'AI Risk' },
    { to: '/citizen/ai-risk-map', label: 'AI Risk Map', icon: 'bi-geo-alt' },
    { to: '/citizen/chatbot', label: 'AI Chatbot', icon: 'bi-robot' }
  ],
  officer: [
    { to: '/officer', label: 'Dashboard', icon: 'bi-grid-1x2', end: true },
    { to: '/officer/assigned', label: 'Assigned Complaints', icon: 'bi-card-checklist' },
    { to: '/officer/priority', label: 'Priority List', icon: 'bi-exclamation-triangle' },
    { to: '/officer/map', label: 'Risk Map', icon: 'bi-map' },
    { to: '/officer/inspections', label: 'Inspection History', icon: 'bi-search' },
    { type: 'heading', label: 'AI Tools' },
    { to: '/officer/route-optimizer', label: 'Route Optimizer', icon: 'bi-signpost-split' },
    { to: '/officer/ai-notifications', label: 'AI Alerts', icon: 'bi-robot' },
    { type: 'heading', label: 'Field Staff' },
    { to: '/officer/employees', label: 'Manage Employees', icon: 'bi-people' }
  ],
  manager: [
    { to: '/manager', label: 'Dashboard', icon: 'bi-grid-1x2', end: true },
    { to: '/manager/complaints', label: 'Assign Complaints', icon: 'bi-card-checklist' },
    { to: '/manager/officers', label: 'Manage Officers', icon: 'bi-person-badge' },
    { to: '/manager/ai-summary', label: 'AI Summary', icon: 'bi-file-earmark-text' }
  ],
  employee: [
    { to: '/employee', label: 'Dashboard', icon: 'bi-grid-1x2', end: true },
    { to: '/employee/assigned', label: 'Assigned Tasks', icon: 'bi-card-checklist' }
  ],
  admin: [
    { to: '/admin', label: 'Dashboard', icon: 'bi-grid-1x2', end: true },
    { to: '/admin/citizens', label: 'Manage Citizens', icon: 'bi-people' },
    { to: '/admin/managers', label: 'Manage Managers', icon: 'bi-person-gear' },
    { to: '/admin/wards', label: 'Manage Wards', icon: 'bi-building' },
    { to: '/admin/complaints', label: 'Complaint Management', icon: 'bi-card-list' },
    { to: '/admin/hotspots', label: 'Hotspot Management', icon: 'bi-fire' },
    { type: 'heading', label: 'AI Dashboard' },
    { to: '/admin/ai-analytics', label: 'AI Analytics', icon: 'bi-graph-up-arrow' },
    { to: '/admin/regional-ai-reports', label: 'Regional AI Reports', icon: 'bi-file-earmark-text' },
    { to: '/admin/ai-hotspots', label: 'Hotspot Forecast', icon: 'bi-radar' },
    { type: 'heading', label: 'System' },
    { to: '/admin/analytics', label: 'Reports', icon: 'bi-bar-chart' }
  ]
};

export default function Sidebar({ role, isOpen, isCollapsed, onClose, onToggleCollapse }) {
  const links = LINKS[role] || [];
  const { t } = useTranslation();

  const getTranslation = (label) => {
    const key = label.toLowerCase().replace(/ /g, '_');
    const translated = t(key);
    return translated === key ? label : translated;
  };

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && <div className="modal-backdrop fade show d-lg-none" onClick={onClose} style={{ zIndex: 999 }}></div>}
      
      <aside className={`sidebar-fixed py-4 ${isOpen ? 'show' : ''} ${isCollapsed ? 'collapsed' : ''}`}>
        <div className="px-4 mb-4 d-flex align-items-center justify-content-between">
          <NavLink className={`navbar-brand fw-bold brand-text text-decoration-none fs-5 d-flex align-items-center ${isCollapsed ? 'd-none' : ''}`} to="/">
            <i className="bi bi-shield-shaded me-2 text-primary fs-4"></i>
            <span>{t('app_title')}</span>
          </NavLink>
          {/* Mobile Close Button */}
          <button className="btn btn-sm btn-light d-lg-none border-0" onClick={onClose}>
            <i className="bi bi-x-lg"></i>
          </button>
        </div>
        
        <div className="flex-grow-1">
          {links.map((l) => 
            l.type === 'heading' ? (
              <h6 key={l.label} className="sidebar-heading px-4 mt-4 mb-2 text-muted text-uppercase fw-bold" style={{ fontSize: '0.7rem', letterSpacing: '1px' }}>{getTranslation(l.label)}</h6>
            ) : (
              <NavLink key={l.to} to={l.to} end={l.end} className="d-flex align-items-center sidebar-link" onClick={onClose}>
                {l.icon && <i className={`bi ${l.icon} me-3 fs-5`}></i>}
                <span>{getTranslation(l.label)}</span>
              </NavLink>
            )
          )}
        </div>
      </aside>
    </>
  );
}
