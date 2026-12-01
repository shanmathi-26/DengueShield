import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'react-toastify';
import { useTranslation } from 'react-i18next';
import api from '../../api/axios';
import Loader from '../../components/Loader';
import Modal from '../../components/Modal';
import ConfirmDialog from '../../components/ConfirmDialog';
import SearchFilter from '../../components/SearchFilter';

export default function ManageOfficers() {
  const [officers, setOfficers] = useState(null);
  const [districts, setDistricts] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [confirmId, setConfirmId] = useState(null);
  const [selectedState, setSelectedState] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [search, setSearch] = useState('');
  const [editingOfficer, setEditingOfficer] = useState(null);
  const [complaints, setComplaints] = useState([]);
  const { register, handleSubmit, reset, setValue, formState: { errors } } = useForm();
  const { t } = useTranslation();

  const load = () => {
    api.get('/users?role=officer')
      .then(({ data }) => setOfficers(data.users))
      .catch(() => {});
    api.get('/wards/districts')
      .then(({ data }) => setDistricts(data.districts || []))
      .catch(() => {});
    api.get('/complaints')
      .then(({ data }) => setComplaints(data.complaints || []))
      .catch(() => {});
  };

  useEffect(() => {
    load();
  }, []);

  const onSubmitForm = async (data) => {
    try {
      if (editingOfficer) {
        await api.put(`/users/${editingOfficer.id}`, {
          name: data.name,
          email: data.email,
          phone: data.phone,
          district_id: data.district_id
        });
        toast.success('Officer account successfully updated!');
      } else {
        await api.post('/users/officer', data);
        toast.success('District Officer account successfully created!');
      }
      setShowModal(false);
      setEditingOfficer(null);
      reset();
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Operation failed.');
    }
  };

  const handleToggleActive = async (officer) => {
    try {
      await api.put(`/users/${officer.id}/toggle-active`);
      toast.success(`Officer ${officer.is_active ? 'deactivated' : 'activated'} successfully!`);
      load();
    } catch (err) {
      toast.error('Failed to update officer status.');
    }
  };

  const handleDelete = async () => {
    try {
      await api.delete(`/users/${confirmId}`);
      toast.success('Officer account deleted successfully!');
      setConfirmId(null);
      load();
    } catch (err) {
      toast.error('Failed to delete officer.');
    }
  };

  if (!officers) return <Loader />;

  const filtered = officers.filter(o => {
    const distName = districts.find(d => String(d.id) === String(o.district_id))?.name || '';
    return o.name.toLowerCase().includes(search.toLowerCase()) ||
           o.email.toLowerCase().includes(search.toLowerCase()) ||
           distName.toLowerCase().includes(search.toLowerCase()) ||
           `OFF-${String(o.id).padStart(3, '0')}`.toLowerCase().includes(search.toLowerCase());
  });

  return (
    <div className="container-fluid px-0 animate__animated animate__fadeIn">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h3 className="fw-bold m-0">Manage District Officers</h3>
        <button 
          className="btn btn-brand rounded-pill px-4" 
          onClick={() => {
            setEditingOfficer(null);
            setSelectedState('');
            reset({ name: '', email: '', phone: '', district_id: '', password: '' });
            setShowModal(true);
          }}
        >
          + Add District Officer
        </button>
      </div>

      {/* Counts Row */}
      <div className="row g-4 mb-4">
        <div className="col-12 col-sm-6 col-md-4">
          <div className="card shadow-sm border-0 rounded-4 p-4 glass-card">
            <div className="d-flex align-items-center">
              <div className="bg-primary bg-opacity-10 text-primary rounded-circle p-3 me-3">
                <i className="bi bi-people-fill fs-4"></i>
              </div>
              <div>
                <h6 className="text-muted small mb-1">Total Officers</h6>
                <h3 className="fw-bold mb-0">{officers.length}</h3>
              </div>
            </div>
          </div>
        </div>
        <div className="col-12 col-sm-6 col-md-4">
          <div className="card shadow-sm border-0 rounded-4 p-4 glass-card">
            <div className="d-flex align-items-center">
              <div className="bg-success bg-opacity-10 text-success rounded-circle p-3 me-3">
                <i className="bi bi-geo-alt-fill fs-4"></i>
              </div>
              <div>
                <h6 className="text-muted small mb-1">Covered Districts</h6>
                <h3 className="fw-bold mb-0">{officers.filter(o => o.district_id).length}</h3>
              </div>
            </div>
          </div>
        </div>
        <div className="col-12 col-sm-6 col-md-4">
          <div className="card shadow-sm border-0 rounded-4 p-4 glass-card">
            <div className="d-flex align-items-center">
              <div className="bg-warning bg-opacity-10 text-warning rounded-circle p-3 me-3">
                <i className="bi bi-exclamation-circle-fill fs-4"></i>
              </div>
              <div>
                <h6 className="text-muted small mb-1">Unassigned Districts</h6>
                <h3 className="fw-bold mb-0">{Math.max(0, districts.length - officers.filter(o => o.district_id).length)}</h3>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="card shadow-sm border-0 rounded-4 p-4 mb-4 glass-card">
        <SearchFilter
          search={search}
          onSearchChange={(val) => {
            setSearch(val);
            setCurrentPage(1);
          }}
        />
      </div>

      <div className="card shadow-sm border-0 rounded-4 overflow-hidden mb-4 glass-card">
        <div className="table-responsive">
          <table className="premium-table mb-0">
            <thead>
              <tr>
                <th>Officer Details</th>
                <th>Unique ID</th>
                <th>Assigned District</th>
                <th>District Workload</th>
                <th>Account Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan="6" className="text-center py-5 text-muted">No officers found matching search criteria.</td>
                </tr>
              ) : (
                filtered.slice((currentPage - 1) * 10, currentPage * 10).map((o) => (
                  <tr key={o.id}>
                    <td>
                      <div className="d-flex align-items-center">
                        <div className="bg-info bg-opacity-10 text-info rounded-circle d-flex align-items-center justify-content-center me-3" style={{ width: '40px', height: '40px', fontWeight: 'bold' }}>
                          {o.name.charAt(0).toUpperCase()}
                        </div>
                        <div>
                          <div className="fw-bold">{o.name}</div>
                          <small className="text-muted d-block" style={{ fontSize: '0.75rem' }}>{o.email} {o.phone ? `| ${o.phone}` : ''}</small>
                        </div>
                      </div>
                    </td>
                    <td>
                      <span className="fw-semibold text-primary">OFF-{String(o.id).padStart(3, '0')}</span>
                    </td>
                    <td>
                      <span className="badge bg-light text-dark border">
                        {districts.find(d => String(d.id) === String(o.district_id))?.name || 'Unassigned'}
                      </span>
                    </td>
                    <td>
                      {(() => {
                        const distComplaints = complaints.filter(c => String(c.district_id) === String(o.district_id));
                        const total = distComplaints.length;
                        const resolved = distComplaints.filter(c => c.status === 'resolved').length;
                        const rate = total > 0 ? Math.round((resolved / total) * 100) : 0;
                        return total > 0 ? (
                          <div style={{ minWidth: '120px' }}>
                            <div className="d-flex justify-content-between mb-1" style={{ fontSize: '0.75rem' }}>
                              <span className="fw-bold text-gradient-primary">{rate}% Closed</span>
                              <span className="text-muted">{resolved}/{total} Cases</span>
                            </div>
                            <div className="progress" style={{ height: '6px', borderRadius: '3px' }}>
                              <div 
                                className={`progress-bar bg-${rate >= 75 ? 'success' : rate >= 40 ? 'warning' : 'danger'}`} 
                                role="progressbar" 
                                style={{ width: `${rate}%` }} 
                              ></div>
                            </div>
                          </div>
                        ) : (
                          <span className="text-muted small">No active reports</span>
                        );
                      })()}
                    </td>
                    <td>
                      <div className="form-check form-switch d-flex align-items-center">
                        <input 
                          className="form-check-input cursor-pointer" 
                          type="checkbox" 
                          role="switch" 
                          checked={!!o.is_active} 
                          onChange={() => handleToggleActive(o)}
                        />
                        <span className={`badge bg-${o.is_active ? 'success bg-opacity-10 text-success' : 'danger bg-opacity-10 text-danger'} ms-2`}>
                          {o.is_active ? 'Active' : 'Inactive'}
                        </span>
                      </div>
                    </td>
                    <td>
                      <div className="d-flex gap-2">
                        <button 
                          className="btn btn-sm btn-outline-primary px-3 rounded-pill" 
                          onClick={() => {
                            setEditingOfficer(o);
                            setSelectedState(o.district_id ? 'Tamil Nadu' : '');
                            reset(o);
                            setShowModal(true);
                          }}
                        >
                          Edit
                        </button>
                        <button className="btn btn-sm btn-outline-danger px-3 rounded-pill" onClick={() => setConfirmId(o.id)}>
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
        {Math.ceil(filtered.length / 10) > 1 && (
          <nav className="d-flex justify-content-center py-3 border-top bg-light bg-opacity-50">
            <ul className="pagination pagination-sm mb-0">
              <li className={`page-item ${currentPage === 1 ? 'disabled' : ''}`}>
                <button className="page-link" onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}>
                  Previous
                </button>
              </li>
              {[...Array(Math.ceil(filtered.length / 10))].map((_, idx) => (
                <li key={idx} className={`page-item ${currentPage === idx + 1 ? 'active' : ''}`}>
                  <button className="page-link" onClick={() => setCurrentPage(idx + 1)}>
                    {idx + 1}
                  </button>
                </li>
              ))}
              <li className={`page-item ${currentPage === Math.ceil(filtered.length / 10) ? 'disabled' : ''}`}>
                <button className="page-link" onClick={() => setCurrentPage(prev => Math.min(prev + 1, Math.ceil(filtered.length / 10)))}>
                  Next
                </button>
              </li>
            </ul>
          </nav>
        )}
      </div>

      <Modal 
        show={showModal} 
        title={editingOfficer ? 'Edit District Officer' : 'Add New District Officer'} 
        onClose={() => {
          setShowModal(false);
          setEditingOfficer(null);
        }}
      >
        <form onSubmit={handleSubmit(onSubmitForm)}>
          <div className="mb-3">
            <label className="form-label fw-bold">Full Name</label>
            <input className="form-control" placeholder="Officer Ravi" {...register('name', { required: 'Name is required' })} />
          </div>
          <div className="mb-3">
            <label className="form-label fw-bold">Email Address</label>
            <input className="form-control" type="email" placeholder="officer@dengueshield.com" autoComplete="off" {...register('email', { required: 'Email is required' })} />
          </div>
          <div className="mb-3">
            <label className="form-label fw-bold">Phone Number</label>
            <input className="form-control" placeholder="9000000002" autoComplete="off" {...register('phone')} />
          </div>
          <div className="mb-3">
            <label className="form-label fw-bold">Select State</label>
            <select 
              className="form-select" 
              value={selectedState} 
              onChange={(e) => {
                setSelectedState(e.target.value);
                setValue('district_id', ''); // Reset district when state changes
              }}
            >
              <option value="">-- Choose State --</option>
              <option value="Tamil Nadu">Tamil Nadu</option>
              <option value="Kerala">Kerala</option>
            </select>
          </div>
          <div className="mb-3">
            <label className="form-label fw-bold">Assign District</label>
            <select className="form-select" {...register('district_id', { required: 'Please select a district' })}>
              <option value="">-- Select Assigned District --</option>
              {(selectedState ? (selectedState === 'Kerala' ? [] : districts) : districts).map(d => (
                <option key={d.id} value={d.id}>{d.name}</option>
              ))}
            </select>
          </div>
          {!editingOfficer && (
            <div className="mb-3">
              <label className="form-label fw-bold">Password</label>
              <input type="password" className="form-control" placeholder="Minimum 6 characters" autoComplete="new-password" {...register('password', { required: 'Password is required', minLength: 6 })} />
            </div>
          )}
          <button className="btn btn-brand w-100 py-2 rounded-pill fw-bold mt-2">
            {editingOfficer ? 'Save Officer Changes' : 'Create Officer Account'}
          </button>
        </form>
      </Modal>
      
      <ConfirmDialog show={!!confirmId} message="Delete this officer account? All assignments under them will remain recorded." onConfirm={handleDelete} onCancel={() => setConfirmId(null)} />
    </div>
  );
}
