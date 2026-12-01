import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import api from '../../api/axios';
import Loader from '../../components/Loader';

export default function Notifications() {
  const [items, setItems] = useState(null);
  const { t } = useTranslation();

  const load = () => api.get('/notifications').then(({ data }) => setItems(data.notifications)).catch(() => {});

  useEffect(() => { load(); }, []);

  const markAllRead = async () => {
    await api.put('/notifications/read-all');
    load();
    window.dispatchEvent(new Event('notifications-updated'));
  };

  if (!items) return <Loader />;

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h3 className="fw-bold">{t('notifications_title')}</h3>
        <button className="btn btn-sm btn-outline-success" onClick={markAllRead}>{t('mark_all_read')}</button>
      </div>
      {items.length === 0 ? <p className="text-muted">{t('no_notifications')}</p> : (
        <div className="list-group">
          {items.map((n) => (
            <div key={n.id} className={`list-group-item ${!n.is_read ? 'bg-light' : ''}`}>
              <div className="d-flex justify-content-between">
                <strong>{t(n.title)}</strong>
                <small className="text-muted">{new Date(n.created_at).toLocaleString()}</small>
              </div>
              <p className="mb-0 small text-muted">{t(n.message)}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
