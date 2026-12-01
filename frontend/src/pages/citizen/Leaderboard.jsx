import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import api from '../../api/axios';
import Loader from '../../components/Loader';
import { useAuth } from '../../context/AuthContext';

export default function Leaderboard() {
  const { user } = useAuth();
  const [leaderboard, setLeaderboard] = useState(null);
  const { t } = useTranslation();

  useEffect(() => {
    api.get('/users/leaderboard')
      .then(({ data }) => setLeaderboard(data.leaderboard))
      .catch(() => setLeaderboard([]));
  }, []);

  if (!leaderboard) return <Loader />;

  return (
    <div className="container-fluid px-0">
      <div className="d-flex justify-content-between align-items-end mb-4">
        <div>
          <h2 className="fw-bolder mb-1">{t('dengue_warriors')}</h2>
          <p className="text-muted mb-0">{t('leaderboard_desc')}</p>
        </div>
      </div>

      <div className="row g-4">
        <div className="col-lg-8">
          <div className="card border-0 shadow-sm rounded-4 overflow-hidden">
            <div className="card-header bg-white border-bottom p-4">
              <h5 className="mb-0 fw-bold">{t('global_leaderboard')}</h5>
            </div>
            <div className="list-group list-group-flush">
              {leaderboard.map((u, index) => (
                <div key={u.id} className={`list-group-item p-4 d-flex align-items-center justify-content-between ${user?.id === u.id ? 'bg-light border-primary border-start border-4' : ''}`}>
                  <div className="d-flex align-items-center">
                    <div 
                      className={`rounded-circle d-flex align-items-center justify-content-center fw-bold me-3 text-white ${
                        index === 0 ? 'bg-warning shadow-sm' : 
                        index === 1 ? 'bg-secondary shadow-sm' : 
                        index === 2 ? 'bg-danger shadow-sm' : 'bg-dark'
                      }`}
                      style={{ width: '45px', height: '45px', fontSize: '1.2rem' }}
                    >
                      #{index + 1}
                    </div>
                    <div>
                      <h6 className="mb-0 fw-bold">{u.name} {user?.id === u.id && <span className="badge bg-primary ms-2">{t('you')}</span>}</h6>
                      <small className="text-muted">{t('citizen_label')}</small>
                    </div>
                  </div>
                  <div className="text-end">
                    <h5 className="mb-0 fw-bold text-success">{u.points || 0}</h5>
                    <small className="text-muted">{t('points')}</small>
                  </div>
                </div>
              ))}
              {leaderboard.length === 0 && (
                <div className="p-5 text-center text-muted">{t('no_points')}</div>
              )}
            </div>
          </div>
        </div>

        <div className="col-lg-4">
          <div className="card border-0 shadow-sm rounded-4 text-center p-4">
            <div className="mx-auto bg-primary bg-opacity-10 rounded-circle d-flex align-items-center justify-content-center mb-3" style={{ width: '80px', height: '80px' }}>
              <i className="bi bi-star-fill text-primary fs-1"></i>
            </div>
            <h4 className="fw-bold">{t('how_to_earn')}</h4>
            <p className="text-muted small mb-4">{t('earn_desc')}</p>
            <ul className="list-unstyled text-start mb-0">
              <li className="mb-3 d-flex align-items-center">
                <i className="bi bi-check-circle-fill text-success me-2"></i> 
                <span><strong>{t('points_resolved')}</strong> {t('points_resolved_desc')}</span>
              </li>
              <li className="mb-3 d-flex align-items-center">
                <i className="bi bi-camera-fill text-info me-2"></i> 
                <span><strong>{t('points_scanner')}</strong> {t('points_scanner_desc')}</span>
              </li>
              <li className="d-flex align-items-center text-muted">
                <i className="bi bi-trophy-fill text-warning me-2"></i> 
                <span>{t('rank_up')}</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
