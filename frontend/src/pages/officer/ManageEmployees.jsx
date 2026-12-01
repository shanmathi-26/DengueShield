import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'react-toastify';
import { useTranslation } from 'react-i18next';
import api from '../../api/axios';
import Loader from '../../components/Loader';
import Modal from '../../components/Modal';
import ConfirmDialog from '../../components/ConfirmDialog';
import { useAuth } from '../../context/AuthContext';

export default function ManageEmployees() {
  const { user } = useAuth();
  const [employees, setEmployees] = useState(null);
  const [wards, setWards] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [confirmId, setConfirmId] = useState(null);
  const { register, handleSubmit, reset, formState: { errors } } = useForm();
  const { t } = useTranslation();

  const load = () => {
    api.get(`/users?role=employee&officer_id=${user.id}`)
      .then(({ data }) => setEmployees(data.users))
      .catch(() => {});
  };

  useEffect(() => {
    load();
    api.get('/wards')
      .then(({ data }) => setWards(data.wards))
      .catch(() => {});
  }, []);

  const onCreate = async (data) => {
    try {
      // officer_id is automatically linked on the backend to the logged-in officer
      await api.post('/users/employee', data);
      toast.success('Field Employee account successfully created!');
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
      toast.success('Employee account deleted successfully!');
      setConfirmId(null);
      load();
    } catch (err) {
      toast.error('Failed to delete employee.');
    }
  };

  if (!employees) return <Loader />;

  return (
    <div className="container-fluid px-0 animate__animated animate__fadeIn">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h3 className="fw-bold">Manage Field Employees</h3>
        <button className="btn btn-brand rounded-pill px-4" onClick={() => setShowModal(true)}>+ Add Employee</button>
      </div>

      <div className="card shadow-sm border-0 rounded-4 overflow-hidden mb-4 glass-card">
        <div className="table-responsive">
          <table className="premium-table mb-0">
            <thead>
              <tr>
                <th>Employee Name</th>
                <th>Unique ID</th>
                <th>Assigned Ward/Taluk</th>
                <th>Email Address</th>
                <th>Phone</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {employees.length === 0 ? (
                <tr>
                  <td colSpan="6" className="text-center py-5 text-muted">No employees registered under your command.</td>
                </tr>
              ) : (
                employees.map((e) => (
                  <tr key={e.id}>
                    <td>
                      <div className="d-flex align-items-center">
                        <div className="bg-info bg-opacity-10 text-info rounded-circle d-flex align-items-center justify-content-center me-3" style={{ width: '40px', height: '40px', fontWeight: 'bold' }}>
                          {e.name.charAt(0).toUpperCase()}
                        </div>
                        <div className="fw-bold">{e.name}</div>
                      </div>
                    </td>
                    <td>
                      <span className="fw-semibold text-primary">EMP-{String(e.id).padStart(3, '0')}</span>
                    </td>
                    <td>
                      <span className="badge bg-light text-dark border">
                        {wards.find(w => w.id === e.ward_id)?.name || 'All Wards'}
                      </span>
                    </td>
                    <td>{e.email}</td>
                    <td>{e.phone || '-'}</td>
                    <td>
                      <button className="btn btn-sm btn-outline-danger px-3 rounded-pill" onClick={() => setConfirmId(e.id)}>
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

      <Modal show={showModal} title="Add New Field Staff" onClose={() => setShowModal(false)}>
        <form onSubmit={handleSubmit(onCreate)}>
          <div className="mb-3">
            <label className="form-label fw-bold">Full Name</label>
            <input className="form-control" placeholder="Employee Suresh" {...register('name', { required: 'Name is required' })} />
          </div>
          <div className="mb-3">
            <label className="form-label fw-bold">Email Address</label>
            <input className="form-control" type="email" placeholder="employee@dengueshield.com" autoComplete="off" {...register('email', { required: 'Email is required' })} />
          </div>
          <div className="mb-3">
            <label className="form-label fw-bold">Phone Number</label>
            <input className="form-control" placeholder="9000000007" autoComplete="off" {...register('phone')} />
          </div>
          <div className="mb-3">
            <label className="form-label fw-bold">Assign Ward/Taluk</label>
            <select className="form-select" {...register('ward_id', { required: 'Please select a ward/taluk' })}>
              <option value="">-- Select Ward Location --</option>
              {(user?.district_id 
                ? wards.filter(w => String(w.district_id) === String(user.district_id))
                : wards
              ).map((w) => (
                <option key={w.id} value={w.id}>{w.name}</option>
              ))}
            </select>
          </div>
          <div className="mb-3">
            <label className="form-label fw-bold">Password</label>
            <input type="password" className="form-control" placeholder="Minimum 6 characters" autoComplete="new-password" {...register('password', { required: 'Password is required', minLength: 6 })} />
          </div>
          <button className="btn btn-brand w-100 py-2 rounded-pill fw-bold mt-2">Create Employee Account</button>
        </form>
      </Modal>
      
      <ConfirmDialog show={!!confirmId} message="Delete this employee account? This will clear their assignment logs." onConfirm={handleDelete} onCancel={() => setConfirmId(null)} />
    </div>
  );
}
