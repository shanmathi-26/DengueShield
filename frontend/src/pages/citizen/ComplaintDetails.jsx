import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import api from '../../api/axios';
import Loader from '../../components/Loader';

const TIMELINE_STEPS = ['pending', 'assigned', 'in_progress', 'resolved'];

export default function ComplaintDetails() {
  const { id } = useParams();
  const [data, setData] = useState(null);
  const { t } = useTranslation();

  useEffect(() => {
    api.get(`/complaints/${id}`).then(({ data }) => setData(data)).catch(() => {});
  }, [id]);

  if (!data) return <Loader />;
  const { complaint, inspections } = data;
  const currentStepIndex = TIMELINE_STEPS.indexOf(complaint.status);

  return (
    <div>
      <h3 className="fw-bold mb-4">{t('complaint_hash')}{complaint.id}</h3>

      <div className="card stat-card p-4 mb-4">
        <div className="row">
          <div className="col-md-8">
            <p><strong>{t('type')}</strong> <span className="text-capitalize">{complaint.type.replace('_', ' ')}</span></p>
            <p><strong>{t('description')}</strong> {complaint.description}</p>
            <p><strong>{t('address_label')}</strong> {complaint.address || '-'}</p>
            <p><strong>{t('ward')}</strong> {complaint.ward_name || '-'}</p>
            <p><strong>{t('officer')}</strong> {complaint.officer_name || t('not_assigned')}</p>
            <p><strong>{t('priority')}</strong> <span className="text-capitalize">{complaint.priority}</span></p>
          </div>
          {complaint.image_path && (
            <div className="col-md-4">
              <img src={complaint.image_path} alt="complaint" className="img-fluid rounded" />
            </div>
          )}
        </div>
      </div>

      <div className="card stat-card p-4 mb-4">
        <h6 className="mb-3">{t('complaint_timeline')}</h6>
        {complaint.status === 'rejected' ? (
          <span className="badge bg-danger">{t('rejected')}</span>
        ) : (
          <div className="d-flex justify-content-between">
            {TIMELINE_STEPS.map((step, idx) => (
              <div key={step} className="text-center flex-fill">
                <div className={`rounded-circle mx-auto mb-1 d-flex align-items-center justify-content-center`}
                  style={{
                    width: 32, height: 32,
                    backgroundColor: idx <= currentStepIndex ? '#0e7c66' : '#ccc',
                    color: '#fff'
                  }}>
                  {idx + 1}
                </div>
                <small className="text-capitalize">{t(step)}</small>
              </div>
            ))}
          </div>
        )}
      </div>

      {inspections.length > 0 && (
        <div className="card stat-card p-4">
          <h6 className="mb-3">{t('inspection_reports')}</h6>
          {inspections.map((insp) => (
            <div key={insp.id} className="border-bottom pb-2 mb-2">
              <p className="mb-1"><strong>{t('findings')}</strong> {insp.findings}</p>
              <p className="mb-1"><strong>{t('action_taken')}</strong> {insp.action_taken || '-'}</p>
              <p className="mb-1"><strong>{t('breeding_found')}</strong> {insp.breeding_found ? t('yes') : t('no')}</p>
              <small className="text-muted">{new Date(insp.visited_at).toLocaleString()}</small>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
