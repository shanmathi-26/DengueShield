import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'react-toastify';
import { useTranslation } from 'react-i18next';
import api from '../../api/axios';
import Loader from '../../components/Loader';
import Modal from '../../components/Modal';
import ConfirmDialog from '../../components/ConfirmDialog';

export default function ManageManagers() {
  const [managers, setManagers] = useState(null);
  const [districts, setDistricts] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [confirmId, setConfirmId] = useState(null);
  const { register, handleSubmit, reset, formState: { errors } } = useForm();
  const { t } = useTranslation();

  const load = () => {
    api.get('/users?role=manager')
      .then(({ data }) => setManagers(data.users))
      .catch(() => {});
  };

  useEffect(() => {
    load();
    api.get('/wards/districts').then(({ data }) => setDistricts(data.districts)).catch(() => {});
  }, []);

  const onCreate = async (data) => {
    try {
      await api.post('/users/manager', data);
      toast.success('Manager account successfully created!');
      setShowModal(false);
      reset();
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Creation failed.');
    }
  };

  const handleDelete = async () => {
    try {
      await api.delete(`/users/${confirmId}`);
      toast.success('Manager deleted successfully!');
      setConfirmId(null);
      load();
    } catch (err) {
      toast.error('Failed to delete manager.');
    }
  };

  if (!managers) return <Loader />;

  return (
    <div className="container-fluid px-0 animate__animated animate__fadeIn">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h3 className="fw-bold">Manage State Managers</h3>
        <button className="btn btn-brand rounded-pill px-4" onClick={() => setShowModal(true)}>+ Add Manager</button>
      </div>

      <div className="card shadow-sm border-0 rounded-4 overflow-hidden mb-4 glass-card">
        <div className="table-responsive">
          <table className="premium-table mb-0">
            <thead>
              <tr>
                <th>Manager Details</th>
                <th>Unique ID</th>
                <th>Email Address</th>
                <th>Phone</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {managers.length === 0 ? (
                <tr>
                  <td colSpan="5" className="text-center py-5 text-muted">No manager accounts configured yet.</td>
                </tr>
              ) : (
                managers.map((m) => (
                  <tr key={m.id}>
                    <td>
                      <div className="d-flex align-items-center">
                        <div className="bg-info bg-opacity-10 text-info rounded-circle d-flex align-items-center justify-content-center me-3" style={{ width: '40px', height: '40px', fontWeight: 'bold' }}>
                          {m.name.charAt(0).toUpperCase()}
                        </div>
                        <div className="fw-bold">{m.name}</div>
                      </div>
                    </td>
                    <td>
                      <span className="fw-semibold text-primary">
                        {m.manager_id || m.managerId || `MGR-${String(m.id).padStart(3, '0')}`}
                      </span>
                    </td>
                    <td>{m.email}</td>
                    <td>{m.phone || '-'}</td>
                    <td>
                      <button className="btn btn-sm btn-outline-danger px-3 rounded-pill" onClick={() => setConfirmId(m.id)}>
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      <Modal show={showModal} title="Add New State Manager" onClose={() => setShowModal(false)}>
        <form onSubmit={handleSubmit(onCreate)}>
          <div className="mb-3">
            <label className="form-label fw-bold">Manager ID</label>
            <input className="form-control" placeholder="e.g. MGR-001" {...register('manager_id', { required: 'Manager ID is required' })} />
          </div>
          <div className="mb-3">
            <label className="form-label fw-bold">Full Name</label>
            <input className="form-control" placeholder="Ramesh Kumar" {...register('name', { required: 'Name is required' })} />
          </div>
          <div className="mb-3">
            <label className="form-label fw-bold">Email Address</label>
            <input className="form-control" type="email" placeholder="manager@dengueshield.com" autoComplete="off" {...register('email', { required: 'Email is required' })} />
          </div>
          <div className="mb-3">
            <label className="form-label fw-bold">Phone Number</label>
            <input className="form-control" placeholder="9000000010" autoComplete="off" {...register('phone')} />
          </div>
          <div className="mb-3">
            <label className="form-label fw-bold">District</label>
            <select className="form-select" {...register('district_id', { required: 'District is required' })}>
              <option value="">Select District</option>
              {districts.map((d) => <option key={d.id} value={d.id}>{d.name}</option>)}
            </select>
          </div>
          <div className="mb-3">
            <label className="form-label fw-bold">Password</label>
            <input type="password" className="form-control" placeholder="Minimum 6 characters" autoComplete="new-password" {...register('password', { required: 'Password is required', minLength: 6 })} />
          </div>
          <button className="btn btn-brand w-100 py-2 rounded-pill fw-bold mt-2">Create Manager Account</button>
        </form>
      </Modal>
      
      <ConfirmDialog show={!!confirmId} message="Delete this manager account? This action cannot be undone." onConfirm={handleDelete} onCancel={() => setConfirmId(null)} />
    </div>
  );
}
