import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import api from '../../api/axios';
import Loader from '../../components/Loader';
import SearchFilter from '../../components/SearchFilter';

const STATUS_BADGE = {
  in_progress: 'warning',
  under_review: 'primary',
  resolved: 'success',
  rejected: 'danger'
};

export default function EmployeeAssignedComplaints() {
  const [complaints, setComplaints] = useState(null);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const { t } = useTranslation();

  const load = () => {
    api.get('/complaints/employee')
      .then(({ data }) => setComplaints(data.complaints))
      .catch(() => {});
  };

  useEffect(() => {
    load();
  }, []);

  if (!complaints) return <Loader />;

  const filtered = complaints.filter((c) =>
    (!statusFilter || c.status === statusFilter) &&
    ((c.description || '').toLowerCase().includes(search.toLowerCase()) || 
     (c.citizen_name || '').toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="container-fluid px-0 animate__animated animate__fadeIn">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h3 className="fw-bold mb-0">My Field Tasks</h3>
        <span className="badge bg-warning text-dark rounded-pill px-3 py-2">
          {complaints.filter(c => c.status === 'in_progress' || c.status === 'rejected').length} Tasks Pending
        </span>
      </div>

      <div className="card shadow-sm border-0 rounded-4 p-4 mb-4 glass-card">
        <SearchFilter
          search={search}
          onSearchChange={setSearch}
          filters={[{ label: t('all_status'), value: statusFilter, onChange: setStatusFilter, options: Object.keys(STATUS_BADGE) }]}
        />
      </div>

      <div className="card shadow-sm border-0 rounded-4 overflow-hidden mb-4 glass-card">
        <div className="table-responsive">
          <table className="premium-table mb-0">
            <thead>
              <tr>
                <th>Citizen Details</th>
                <th>Complaint Type</th>
                <th>Location Address</th>
                <th>Priority</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan="6" className="text-center py-5 text-muted">
                    No assigned tasks match your query.
                  </td>
                </tr>
              ) : (
                filtered.map((c) => (
                  <tr key={c.id}>
                    <td>
                      <div className="fw-bold">{c.citizen_name || 'Anonymous'}</div>
                      <small className="text-muted text-uppercase" style={{ fontSize: '0.7rem' }}>ID: #{c.id}</small>
                    </td>
                    <td className="text-capitalize">{c.type.replace('_', ' ')}</td>
                    <td>{c.address || 'GPS Coordinates'}</td>
                    <td className={`risk-${c.priority}`}>{c.priority}</td>
                    <td>
                      <span className={`badge bg-${STATUS_BADGE[c.status] || 'secondary'}`}>
                        {c.status.replace('_', ' ').toUpperCase()}
                      </span>
                    </td>
                    <td>
                      {(c.status === 'in_progress' || c.status === 'rejected') ? (
                        <Link to={`/employee/resolve/${c.id}`} className="btn btn-sm btn-brand rounded-pill px-3">
                          {c.status === 'rejected' ? 'Re-resolve' : 'Resolve Task'}
                        </Link>
                      ) : c.status === 'under_review' ? (
                        <span className="text-muted small">Under Review</span>
                      ) : (
                        <span className="text-success small"><i className="bi bi-check-circle-fill"></i> Completed</span>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
