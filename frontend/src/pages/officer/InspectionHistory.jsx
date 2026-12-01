import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import api from '../../api/axios';
import Loader from '../../components/Loader';

export default function InspectionHistory() {
  const [inspections, setInspections] = useState(null);
  const { t } = useTranslation();

  useEffect(() => {
    api.get('/inspections/my').then(({ data }) => setInspections(data.inspections)).catch(() => {});
  }, []);

  if (!inspections) return <Loader />;

  return (
    <div>
      <h3 className="fw-bold mb-4">{t('inspection_history')}</h3>
      {inspections.length === 0 ? <p className="text-muted">{t('no_inspections_logged')}</p> : (
        <div className="table-responsive">
          <table className="table table-hover bg-white">
            <thead><tr><th>{t('type_header')}</th><th>{t('findings_header')}</th><th>{t('breeding_found_header')}</th><th>{t('date_header')}</th></tr></thead>
            <tbody>
              {inspections.map((i) => (
                <tr key={i.id}>
                  <td className="text-capitalize">{i.type?.replace('_', ' ')}</td>
                  <td>{i.findings}</td>
                  <td>{i.breeding_found ? t('yes') : t('no')}</td>
                  <td>{new Date(i.visited_at).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
