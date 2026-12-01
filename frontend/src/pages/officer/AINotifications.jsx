import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { toast } from 'react-toastify';
import AINotificationBell from '../../components/AINotificationBell';

const AINotifications = () => {
  const { t } = useTranslation();
  
  // Mock data for full page view of AI Notifications
  const [alerts, setAlerts] = useState([
    { id: 1, type: 'High_Risk_Area', title: 'High Risk Prediction', message: 'AI predicted High Risk for Ward 15 based on recent weather and stagnation indices.', time: '10 mins ago', status: 'unread' },
    { id: 2, type: 'Heavy_Rain_Warning', title: 'Weather Trigger', message: 'Weather pattern suggests increased breeding risk next 3 days across Central Wards.', time: '1 hour ago', status: 'unread' },
    { id: 3, type: 'Mosquito_Alert', title: 'Breeding Spike', message: 'Image detection models identified 15 new breeding spots uploaded by citizens today.', time: '3 hours ago', status: 'read' },
    { id: 4, type: 'Inspection_Reminder', title: 'Route Optimization', message: 'Your daily route has been automatically updated to include 2 new high-priority complaints.', time: '1 day ago', status: 'read' }
  ]);

  const getIcon = (type) => {
    switch(type) {
      case 'High_Risk_Area': return 'bi-exclamation-triangle-fill text-danger';
      case 'Heavy_Rain_Warning': return 'bi-cloud-rain-fill text-primary';
      case 'Mosquito_Alert': return 'bi-bug-fill text-warning';
      case 'Inspection_Reminder': return 'bi-calendar-check-fill text-success';
      default: return 'bi-bell-fill text-info';
    }
  };

  const markAlertAsRead = (id) => {
    setAlerts((prev) => prev.filter((alert) => alert.id !== id));
    toast.success('Alert marked as read.');
  };

  return (
    <div className="container-fluid py-4 animate__animated animate__fadeInUp">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="brand-text m-0"><i className="bi bi-bell me-2"></i>{t('ai_push_alerts')}</h2>
        <div className="d-flex align-items-center">
          <span className="text-muted me-3 d-none d-md-inline">{t('notification_bell_demo')}</span>
          <AINotificationBell />
        </div>
      </div>

      <div className="card shadow-sm border-0 rounded-4 overflow-hidden">
        <div className="card-header bg-white border-bottom p-3">
          <h5 className="mb-0 fw-bold">{t('recent_alerts')}</h5>
        </div>
        <div className="list-group list-group-flush">
          {alerts.map(alert => (
            <div key={alert.id} className={`list-group-item p-4 ${alert.status === 'unread' ? 'bg-light' : ''}`}>
              <div className="d-flex">
                <div className="me-4 mt-1">
                  <i className={`bi ${getIcon(alert.type)} fs-2`}></i>
                </div>
                <div className="flex-grow-1">
                  <div className="d-flex justify-content-between align-items-center mb-1">
                    <h5 className="mb-0 fw-bold">{alert.title}</h5>
                    <small className="text-muted">{alert.time}</small>
                  </div>
                  <p className="mb-2 text-dark">{alert.message}</p>
                  <div className="mt-2 d-flex flex-wrap align-items-center gap-2">
                    {alert.type === 'High_Risk_Area' && <Link to="/officer/map" className="btn btn-sm btn-danger rounded-pill">{t('view_heatmap')}</Link>}
                    {alert.type === 'Inspection_Reminder' && <Link to="/officer/route-optimizer" className="btn btn-sm btn-primary rounded-pill">{t('view_route')}</Link>}
                    <button className="btn btn-sm btn-outline-secondary rounded-pill" onClick={() => markAlertAsRead(alert.id)}>
                      {t('mark_as_read')}
                    </button>
                  </div>
                </div>
                {alert.status === 'unread' && (
                  <div className="ms-3 d-flex align-items-center">
                    <span className="badge bg-brand rounded-circle p-2 border border-white border-2" style={{ backgroundColor: 'var(--brand-primary)' }}><span className="visually-hidden">New alert</span></span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AINotifications;
