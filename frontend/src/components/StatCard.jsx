import React from 'react';
import CountUp from 'react-countup';

export default function StatCard({ title, value, icon, color = 'primary', delay = '0s' }) {
  // Map standard colors to our premium tokens
  const colorMap = {
    primary: { bg: 'rgba(59, 130, 246, 0.1)', text: 'var(--brand-primary)' },
    success: { bg: 'rgba(16, 185, 129, 0.1)', text: 'var(--status-success)' },
    warning: { bg: 'rgba(245, 158, 11, 0.1)', text: 'var(--status-warning)' },
    danger: { bg: 'rgba(239, 68, 68, 0.1)', text: 'var(--status-danger)' },
    info: { bg: 'rgba(14, 124, 102, 0.1)', text: '#0e7c66' } // DengueShield Green
  };
  
  const selectedTheme = colorMap[color] || colorMap.primary;

  return (
    <div className="col-12 col-sm-6 col-xl-3 mb-4 animate__animated animate__zoomIn" style={{ animationDelay: delay }}>
      <div className="card stat-card glass-card hover-lift-premium p-4 h-100 border-0" style={{ borderRadius: '20px' }}>
        <div className="d-flex justify-content-between align-items-center">
          <div>
            <div className="text-muted small fw-bold text-uppercase mb-2" style={{ letterSpacing: '0.5px' }}>{title}</div>
            <div className="fs-2 fw-bolder">
              <CountUp end={value ?? 0} duration={2} separator="," />
            </div>
          </div>
          <div 
            className="d-flex align-items-center justify-content-center rounded-circle shadow-sm"
            style={{ 
              width: '56px', height: '56px', 
              backgroundColor: selectedTheme.bg,
              color: selectedTheme.text
            }}
          >
            <i className={`bi ${icon} fs-3`}></i>
          </div>
        </div>
      </div>
    </div>
  );
}
