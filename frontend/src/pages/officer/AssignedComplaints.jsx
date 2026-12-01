import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { toast } from 'react-toastify';
import api from '../../api/axios';
import Loader from '../../components/Loader';
import SearchFilter from '../../components/SearchFilter';
import Modal from '../../components/Modal';
import { useAuth } from '../../context/AuthContext';

const STATUS_BADGE = {
  pending: 'secondary', 
  assigned: 'info', 
  in_progress: 'warning', 
  under_review: 'primary', 
  resolved: 'success', 
  rejected: 'danger'
};

export default function AssignedComplaints() {
  const { user } = useAuth();
  const [complaints, setComplaints] = useState(null);
  const [employees, setEmployees] = useState([]);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [assignTarget, setAssignTarget] = useState(null);
  const [selectedEmployeeId, setSelectedEmployeeId] = useState('');
  const { t } = useTranslation();

  const load = async () => {
    try {
      const complaintsRes = await api.get('/complaints/assigned');
      const employeesRes = await api.get(`/users?role=employee&officer_id=${user.id}`);
      setComplaints(complaintsRes.data.complaints);
      setEmployees(employeesRes.data.users);
    } catch (err) {
      toast.error('Failed to load data.');
    }
  };

  useEffect(() => {
    load();
  }, []);

  const handleAssignEmployee = async () => {
    if (!selectedEmployeeId) {
      toast.error('Please select an employee.');
      return;
    }
    try {
      await api.put(`/complaints/${assignTarget.id}/assign-employee`, { employee_id: selectedEmployeeId });
      toast.success('Successfully assigned employee to task!');
      setAssignTarget(null);
      setSelectedEmployeeId('');
      load();
    } catch (err) {
      toast.error('Failed to assign employee.');
    }
  };

  if (!complaints) return <Loader />;

  const filtered = complaints.filter((c) =>
    (!statusFilter || c.status === statusFilter) &&
    ((c.description || '').toLowerCase().includes(search.toLowerCase()) || 
     (c.citizen_name || '').toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="container-fluid px-0 animate__animated animate__fadeIn">
      <h3 className="fw-bold mb-4">{t('assigned_complaints')}</h3>
      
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
                <th>Type</th>
                <th>Ward Location</th>
                <th>Priority</th>
                <th>Status</th>
                <th>Assigned Employee</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan="7" className="text-center py-5 text-muted">
                    No complaints match your search.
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
                    <td>{c.ward_name || '-'}</td>
                    <td className={`risk-${c.priority}`}>{c.priority}</td>
                    <td>
                      <span className={`badge bg-${STATUS_BADGE[c.status]}`}>
                        {c.status.replace('_', ' ').toUpperCase()}
                      </span>
                    </td>
                    <td>
                      {c.employee_name ? (
                        <span className="fw-semibold text-primary">{c.employee_name}</span>
                      ) : (
                        <span className="text-muted small">None Assigned</span>
                      )}
                    </td>
                    <td>
                      <div className="d-flex gap-2">
                        {c.status === 'assigned' && (
                          <button 
                            className="btn btn-sm btn-brand rounded-pill px-3"
                            onClick={() => setAssignTarget(c)}
                          >
                            Assign Employee
                          </button>
                        )}
                        {c.status === 'under_review' && (
                          <span className="text-info small align-self-center"><i className="bi bi-hourglass-split me-1"></i>Under Review</span>
                        )}
                        {c.status === 'in_progress' && (
                          <span className="text-muted small align-self-center">Monitoring</span>
                        )}
                        {c.status === 'resolved' && (
                          <span className="text-success small align-self-center"><i className="bi bi-check-circle-fill"></i> Completed</span>
                        )}
                        {c.status === 'rejected' && (
                          <button 
                            className="btn btn-sm btn-outline-warning rounded-pill px-3"
                            onClick={() => setAssignTarget(c)}
                          >
                            Reassign
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Assign Employee Modal */}
      {assignTarget && (
        <Modal 
          show={!!assignTarget} 
          title="Assign Field Employee to Case" 
          onClose={() => {
            setAssignTarget(null);
            setSelectedEmployeeId('');
          }} 
          footer={
            <button className="btn btn-brand rounded-pill px-4" onClick={handleAssignEmployee}>Assign Task</button>
          }
        >
          <div className="mb-3">
            <p className="mb-2"><strong>Complaint ID:</strong> #{assignTarget.id}</p>
            <p className="mb-2"><strong>Type:</strong> <span className="text-capitalize">{assignTarget.type.replace('_', ' ')}</span></p>
            <p className="mb-3"><strong>Ward:</strong> {assignTarget.ward_name}</p>

            <label className="form-label fw-bold">Select Employee</label>
            <select 
              className="form-select" 
              value={selectedEmployeeId} 
              onChange={(e) => setSelectedEmployeeId(e.target.value)}
            >
              <option value="">-- Select Field Staff --</option>
              {employees.map((e) => (
                <option key={e.id} value={e.id}>{e.name} (Ward ID: {e.ward_id || 'All'})</option>
              ))}
            </select>
          </div>
        </Modal>
      )}
    </div>
  );
}
