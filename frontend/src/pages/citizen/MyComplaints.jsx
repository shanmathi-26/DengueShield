import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import api from '../../api/axios';
import Loader from '../../components/Loader';
import SearchFilter from '../../components/SearchFilter';
import ConfirmDialog from '../../components/ConfirmDialog';

const STATUS_BADGE = {
  pending: 'secondary', assigned: 'info', in_progress: 'warning', resolved: 'success', rejected: 'danger'
};

export default function MyComplaints() {
  const [complaints, setComplaints] = useState(null);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [typeFilter, setTypeFilter] = useState('');
  const [wardFilter, setWardFilter] = useState('');
  const [dateFilter, setDateFilter] = useState('');
  const [showAll, setShowAll] = useState(false);
  const [confirmDeleteId, setConfirmDeleteId] = useState(null);
  const { t } = useTranslation();

  useEffect(() => {
    api.get('/complaints/my').then(({ data }) => setComplaints(data.complaints)).catch(() => {});
  }, []);

  const executeDelete = async () => {
    if (!confirmDeleteId) return;
    try {
      await api.delete(`/complaints/${confirmDeleteId}`);
      setComplaints(complaints.filter((c) => c.id !== confirmDeleteId));
      setConfirmDeleteId(null);
    } catch (err) {
      alert(t('delete_failed', { defaultValue: 'Failed to delete complaint' }));
      setConfirmDeleteId(null);
    }
  };

  if (!complaints) return <Loader />;

  const uniqueTypes = [...new Set(complaints.map((c) => c.type))];
  const uniqueWards = [...new Set(complaints.map((c) => c.ward_name).filter(Boolean))];

  const filtered = complaints.filter((c) => {
    const matchesSearch =
      c.description.toLowerCase().includes(search.toLowerCase()) ||
      c.type.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = !statusFilter || c.status === statusFilter;
    const matchesType = !typeFilter || c.type === typeFilter;
    const matchesWard = !wardFilter || c.ward_name === wardFilter;

    let matchesDate = true;
    if (dateFilter) {
      const complaintDate = new Date(c.created_at);
      const today = new Date();
      today.setHours(0, 0, 0, 0);

      if (dateFilter === 'today') {
        matchesDate = complaintDate >= today;
      } else if (dateFilter === 'this_week') {
        const oneWeekAgo = new Date();
        oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);
        matchesDate = complaintDate >= oneWeekAgo;
      } else if (dateFilter === 'this_month') {
        const oneMonthAgo = new Date();
        oneMonthAgo.setDate(oneMonthAgo.getDate() - 30);
        matchesDate = complaintDate >= oneMonthAgo;
      }
    }

    return matchesSearch && matchesStatus && matchesType && matchesWard && matchesDate;
  });

  const displayedComplaints = showAll ? filtered : filtered.slice(0, 50);

  return (
    <div>
      <h3 className="fw-bold mb-4">{t('my_complaints_title')}</h3>
      <SearchFilter
        search={search}
        onSearchChange={setSearch}
        filters={[
          { label: t('status_filter', { defaultValue: 'Status' }), value: statusFilter, onChange: setStatusFilter, options: Object.keys(STATUS_BADGE) },
          { label: t('type_filter', { defaultValue: 'Type' }), value: typeFilter, onChange: setTypeFilter, options: uniqueTypes },
          { label: t('ward_filter', { defaultValue: 'Ward' }), value: wardFilter, onChange: setWardFilter, options: uniqueWards },
          { label: t('date_filter', { defaultValue: 'Date' }), value: dateFilter, onChange: setDateFilter, options: ['today', 'this_week', 'this_month'] }
        ]}
      />
      {filtered.length === 0 ? (
        <p className="text-muted">{t('no_complaints')}</p>
      ) : (
        <div className="table-responsive">
          <table className="table table-hover bg-white">
            <thead>
              <tr><th>{t('type_header')}</th><th>{t('desc_header')}</th><th>{t('ward_header')}</th><th>{t('priority_header')}</th><th>{t('status_header')}</th><th>{t('date_header')}</th><th></th></tr>
            </thead>
            <tbody>
              {displayedComplaints.map((c) => (
                <tr key={c.id}>
                  <td className="text-capitalize">{t(c.type)}</td>
                  <td>{c.description.slice(0, 40)}</td>
                  <td>{c.ward_name || '-'}</td>
                  <td className="text-capitalize">{t(c.priority)}</td>
                  <td><span className={`badge bg-${STATUS_BADGE[c.status]}`}>{t(c.status)}</span></td>
                  <td>{new Date(c.created_at).toLocaleDateString()}</td>
                  <td>
                    <div className="d-flex gap-2">
                      <Link to={`/citizen/complaints/${c.id}`} className="btn btn-sm btn-outline-success px-3 rounded-pill fw-semibold shadow-sm">{t('view_btn', { defaultValue: 'View' })}</Link>
                      <button onClick={() => setConfirmDeleteId(c.id)} className="btn btn-sm btn-outline-danger rounded-circle shadow-sm" style={{ width: '32px', height: '32px', padding: 0 }} title="Delete">
                        <i className="bi bi-trash"></i>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filtered.length > 50 && !showAll && (
            <div className="text-center mt-4 mb-2">
              <button className="btn btn-outline-primary px-4 rounded-pill fw-semibold shadow-sm" onClick={() => setShowAll(true)}>
                View All ({filtered.length - 50} more)
              </button>
            </div>
          )}
        </div>
      )}
      
      <ConfirmDialog
        show={confirmDeleteId !== null}
        message={t('confirm_delete', { defaultValue: 'Are you sure you want to delete this complaint?' })}
        onConfirm={executeDelete}
        onCancel={() => setConfirmDeleteId(null)}
      />
    </div>
  );
}
