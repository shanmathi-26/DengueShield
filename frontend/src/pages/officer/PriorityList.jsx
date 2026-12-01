import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import api from '../../api/axios';
import Loader from '../../components/Loader';

export default function PriorityList() {
  const [list, setList] = useState(null);
  const { t } = useTranslation();

  useEffect(() => {
    api.get('/inspections/priority-list').then(({ data }) => setList(data.priorityList)).catch(() => {});
  }, []);

  if (!list) return <Loader />;

  return (
    <div>
      <h3 className="fw-bold mb-4">{t('inspection_priority_list')}</h3>
      {list.length === 0 ? <p className="text-muted">{t('no_pending_priority')}</p> : (
        <div className="list-group">
          {list.map((c, idx) => (
            <div key={c.id} className="list-group-item d-flex justify-content-between align-items-center">
              <div>
                <span className="badge bg-secondary me-2">#{idx + 1}</span>
                <span className="text-capitalize fw-semibold">{c.type.replace('_', ' ')}</span>
                <span className={`badge ms-2 bg-${c.priority === 'high' ? 'danger' : c.priority === 'medium' ? 'warning' : 'success'}`}>
                  {c.priority}
                </span>
                <div className="small text-muted">{c.description} — {c.ward_name}</div>
              </div>
              <Link to={`/officer/inspect/${c.id}`} className="btn btn-sm btn-brand">{t('inspect_btn')}</Link>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
