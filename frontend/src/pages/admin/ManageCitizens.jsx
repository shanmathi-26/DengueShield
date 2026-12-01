import React, { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import { useTranslation } from 'react-i18next';
import api from '../../api/axios';
import Loader from '../../components/Loader';
import SearchFilter from '../../components/SearchFilter';
import ConfirmDialog from '../../components/ConfirmDialog';

export default function ManageCitizens() {
  const [citizens, setCitizens] = useState(null);
  const [search, setSearch] = useState('');
  const [confirmId, setConfirmId] = useState(null);
  const { t } = useTranslation();

  const load = () => api.get('/users?role=citizen').then(({ data }) => setCitizens(data.users)).catch(() => {});
  useEffect(() => { load(); }, []);

  const toggleActive = async (id) => {
    await api.put(`/users/${id}/toggle-active`);
    toast.success(t('status_updated'));
    load();
  };

  const handleDelete = async () => {
    await api.delete(`/users/${confirmId}`);
    toast.success(t('citizen_deleted'));
    setConfirmId(null);
    load();
  };

  if (!citizens) return <Loader />;
  const filtered = citizens.filter((c) => c.name.toLowerCase().includes(search.toLowerCase()) || c.email.includes(search));

  return (
    <div className="container-fluid px-0 animate__animated animate__fadeIn">
      <h3 className="fw-bold mb-4">{t('manage_citizens')}</h3>
      <div className="card shadow-sm border-0 rounded-4 p-4 mb-4">
        <SearchFilter search={search} onSearchChange={setSearch} />
      </div>
      <div className="card shadow-sm border-0 rounded-4 overflow-hidden">
        <div className="table-responsive">
          <table className="premium-table">
          <thead><tr><th>{t('name_col')}</th><th>{t('email_col')}</th><th>{t('phone_col')}</th><th>{t('ward_col')}</th><th>{t('status_col')}</th><th></th></tr></thead>
          <tbody>
            {filtered.map((c) => (
              <tr key={c.id}>
                <td>
                  <div className="d-flex align-items-center">
                    <div className="bg-primary bg-opacity-10 text-primary rounded-circle d-flex align-items-center justify-content-center me-3" style={{ width: '40px', height: '40px', fontWeight: 'bold' }}>
                      {c.name.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <div className="fw-bold">{c.name}</div>
                    </div>
                  </div>
                </td>
                <td>{c.email}</td>
                <td>{c.phone || '-'}</td>
                <td>{c.ward_id ? `Ward ${c.ward_id}` : '-'}</td>
                <td><span className={`badge bg-${c.is_active ? 'success' : 'secondary'}`}>{c.is_active ? t('active') : t('inactive')}</span></td>
                <td>
                  <button className="btn btn-sm btn-outline-secondary me-2" onClick={() => toggleActive(c.id)}>
                    {c.is_active ? t('deactivate') : t('activate')}
                  </button>
                  <button className="btn btn-sm btn-outline-danger" onClick={() => setConfirmId(c.id)}>{t('delete')}</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        </div>
      </div>
      <ConfirmDialog show={!!confirmId} message={t('delete_citizen_confirm')} onConfirm={handleDelete} onCancel={() => setConfirmId(null)} />
    </div>
  );
}
