import React, { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import { useTranslation } from 'react-i18next';
import api from '../../api/axios';
import Loader from '../../components/Loader';
import SearchFilter from '../../components/SearchFilter';
import Modal from '../../components/Modal';

const STATUS_BADGE = {
  pending: 'secondary', 
  assigned: 'info', 
  in_progress: 'warning', 
  under_review: 'primary',
  resolved: 'success', 
  rejected: 'danger'
};

export default function ComplaintManagement() {
  const [complaints, setComplaints] = useState(null);
  const [officers, setOfficers] = useState([]);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [typeFilter, setTypeFilter] = useState('');
  
  // Modals state
  const [assignTarget, setAssignTarget] = useState(null);
  const [selectedOfficer, setSelectedOfficer] = useState('');
  const [editTarget, setEditTarget] = useState(null);
  const [editStatus, setEditStatus] = useState('');

  const { t } = useTranslation();

  const load = () => {
    api.get('/complaints')
      .then(({ data }) => setComplaints(data.complaints))
      .catch(() => {});
  };

  useEffect(() => {
    load();
    api.get('/users?role=officer')
      .then(({ data }) => setOfficers(data.users))
      .catch(() => {});
  }, []);

  const handleAssign = async () => {
    if (!selectedOfficer) { toast.error('Select an officer'); return; }
    try {
      await api.put(`/complaints/${assignTarget}/assign`, { officer_id: Number(selectedOfficer) });
      toast.success(t('officer_assigned') || 'Officer successfully assigned!');
      setAssignTarget(null);
      setSelectedOfficer('');
      load();
    } catch (err) {
      toast.error('Failed to assign officer.');
    }
  };

  const handleEditStatus = async () => {
    if (!editStatus) { toast.error('Please select a status'); return; }
    try {
      await api.put(`/complaints/${editTarget.id}/status`, { status: editStatus });
      toast.success('Complaint status updated successfully!');
      setEditTarget(null);
      setEditStatus('');
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to update status.');
    }
  };

  if (!complaints) return <Loader />;

  const filtered = complaints.filter((c) =>
    (!statusFilter || c.status === statusFilter) &&
    (!typeFilter || c.type === typeFilter) &&
    ((c.description || '').toLowerCase().includes(search.toLowerCase()) || 
     (c.citizen_name || '').toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="container-fluid px-0 animate__animated animate__fadeIn">
      <h3 className="fw-bold mb-4">{t('complaint_management')}</h3>
      
      <div className="card shadow-sm border-0 rounded-4 p-4 mb-4 glass-card">
        <SearchFilter
          search={search}
          onSearchChange={setSearch}
          filters={[
            { label: t('all_status'), value: statusFilter, onChange: setStatusFilter, options: Object.keys(STATUS_BADGE) },
            { label: t('all_types'), value: typeFilter, onChange: setTypeFilter, options: ['mosquito_breeding', 'stagnant_water', 'fever_cluster'] }
          ]}
        />
      </div>

      <div className="card shadow-sm border-0 rounded-4 overflow-hidden mb-4 glass-card">
        <div className="table-responsive">
          <table className="premium-table mb-0">
            <thead>
              <tr>
                <th>{t('citizen_col')}</th>
                <th>{t('type')}</th>
                <th>{t('ward_col')}</th>
                <th>{t('priority_col')}</th>
                <th>{t('officer_col')}</th>
                <th>{t('status_col')}</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan="7" className="text-center py-5 text-muted">
                    No complaints found.
                  </td>
                </tr>
              ) : (
                filtered.map((c) => (
                  <tr key={c.id}>
                    <td>
                      <div className="d-flex align-items-center">
                        <div className="bg-primary bg-opacity-10 text-primary rounded-circle d-flex align-items-center justify-content-center me-3" style={{ width: '40px', height: '40px', fontWeight: 'bold' }}>
                          {(c.citizen_name || 'U').charAt(0).toUpperCase()}
                        </div>
                        <div>
                          <div className="fw-bold">{c.citizen_name || 'Unknown'}</div>
                          <small className="text-muted text-uppercase" style={{ fontSize: '0.7rem' }}>ID: #{c.id}</small>
                        </div>
                      </div>
                    </td>
                    <td className="text-capitalize">{c.type.replace('_', ' ')}</td>
                    <td>{c.ward_name || '-'}</td>
                    <td className={`risk-${c.priority}`}>{c.priority}</td>
                    <td>{c.officer_name || <span className="text-muted small">Unassigned</span>}</td>
                    <td>
                      <span className={`badge bg-${STATUS_BADGE[c.status]}`}>
                        {c.status.replace('_', ' ').toUpperCase()}
                      </span>
                    </td>
                    <td>
                      <div className="d-flex gap-2">
                        <button 
                          className="btn btn-sm btn-brand px-3 rounded-pill" 
                          onClick={() => setAssignTarget(c.id)}
                        >
                          Route
                        </button>
                        <button 
                          className="btn btn-sm btn-outline-secondary rounded-pill px-3" 
                          onClick={() => {
                            setEditTarget(c);
                            setEditStatus(c.status);
                          }}
                        >
                          Edit Status
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Route/Assign Officer Modal */}
      {assignTarget && (
        <Modal 
          show={!!assignTarget} 
          title={t('assign_officer')} 
          onClose={() => setAssignTarget(null)} 
          footer={
            <button className="btn btn-brand rounded-pill px-4" onClick={handleAssign}>{t('assign_btn')}</button>
          }
        >
          <div className="mb-3">
            <label className="form-label fw-bold">Select District Officer</label>
            <select className="form-select" value={selectedOfficer} onChange={(e) => setSelectedOfficer(e.target.value)}>
              <option value="">{t('select_officer')}</option>
              {officers.map((o) => (
                <option key={o.id} value={o.id}>
                  {o.name} {o.district_id ? `(District ${o.district_id})` : ''}
                </option>
              ))}
            </select>
          </div>
        </Modal>
      )}

      {/* Edit Status Modal */}
      {editTarget && (
        <Modal
          show={!!editTarget}
          title="Edit Complaint Status"
          onClose={() => {
            setEditTarget(null);
            setEditStatus('');
          }}
          footer={
            <button className="btn btn-brand rounded-pill px-4" onClick={handleEditStatus}>Save Changes</button>
          }
        >
          <div className="mb-3">
            <p className="mb-2"><strong>Complaint ID:</strong> #{editTarget.id}</p>
            <p className="mb-2"><strong>Citizen:</strong> {editTarget.citizen_name || 'Anonymous'}</p>
            <p className="mb-3"><strong>Type:</strong> <span className="text-capitalize">{editTarget.type.replace('_', ' ')}</span></p>

            <label className="form-label fw-bold">Update Status</label>
            <select 
              className="form-select" 
              value={editStatus} 
              onChange={(e) => setEditStatus(e.target.value)}
            >
              {Object.keys(STATUS_BADGE).map((st) => (
                <option key={st} value={st}>
                  {st.toUpperCase().replace('_', ' ')}
                </option>
              ))}
            </select>
          </div>
        </Modal>
      )}
    </div>
  );
}
