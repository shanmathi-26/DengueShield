import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../../context/AuthContext';

export default function Login() {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const { login } = useAuth();
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);
  const { t } = useTranslation();

  const [loginRole, setLoginRole] = useState('citizen_admin_employee');

  const onSubmit = async (data) => {
    setSubmitting(true);
    const res = await login(data.email, data.password, loginRole !== 'citizen_admin_employee' ? data.employeeId : null);
    setSubmitting(false);
    if (res.success && res.user && res.user.role) {
      toast.success('Welcome back!');
      navigate(`/${res.user.role}`, { replace: true });
    } else {
      toast.error(res.message || 'Login failed. Please check credentials.');
    }
  };

  return (
    <div className="container py-5 animate__animated animate__fadeInUp" style={{ maxWidth: 420 }}>
      <h2 className="brand-text fw-bold mb-4 text-center">{t('login')}</h2>

      {/* Role Selection Tabs */}
      <div className="d-flex gap-1 mb-4 p-1 bg-light rounded-pill border" style={{ fontSize: '0.85rem' }}>
        <button
          type="button"
          className={`btn btn-sm flex-grow-1 rounded-pill py-2 border-0 ${loginRole === 'citizen_admin_employee' ? 'btn-brand text-white shadow-sm' : 'btn-light text-muted'}`}
          onClick={() => setLoginRole('citizen_admin_employee')}
        >
          Citizen/Admin
        </button>
        <button
          type="button"
          className={`btn btn-sm flex-grow-1 rounded-pill py-2 border-0 ${loginRole === 'health_officer' ? 'btn-brand text-white shadow-sm' : 'btn-light text-muted'}`}
          onClick={() => setLoginRole('health_officer')}
        >
          Officer
        </button>
        <button
          type="button"
          className={`btn btn-sm flex-grow-1 rounded-pill py-2 border-0 ${loginRole === 'manager' ? 'btn-brand text-white shadow-sm' : 'btn-light text-muted'}`}
          onClick={() => setLoginRole('manager')}
        >
          Manager
        </button>
      </div>

      <form onSubmit={handleSubmit(onSubmit)}>
        {loginRole === 'health_officer' && (
          <div className="mb-3 animate__animated animate__fadeIn">
            <label className="form-label fw-bold text-dark">Officer ID</label>
            <input
              className={`form-control ${errors.employeeId ? 'is-invalid' : ''}`}
              placeholder="e.g. OFF-001"
              {...register('employeeId', { required: 'Officer ID is required' })}
            />
            {errors.employeeId && <div className="invalid-feedback">{errors.employeeId.message}</div>}
          </div>
        )}

        {loginRole === 'manager' && (
          <div className="mb-3 animate__animated animate__fadeIn">
            <label className="form-label fw-bold text-dark">Manager ID</label>
            <input
              className={`form-control ${errors.employeeId ? 'is-invalid' : ''}`}
              placeholder="e.g. MGR-001"
              {...register('employeeId', { required: 'Manager ID is required' })}
            />
            {errors.employeeId && <div className="invalid-feedback">{errors.employeeId.message}</div>}
          </div>
        )}

        <div className="mb-3">
          <label className="form-label fw-semibold">{t('email')}</label>
          <input
            className={`form-control ${errors.email ? 'is-invalid' : ''}`}
            placeholder="e.g. citizen@example.com"
            {...register('email', { required: 'Email is required' })}
          />
          {errors.email && <div className="invalid-feedback">{errors.email.message}</div>}
        </div>
        <div className="mb-3">
          <label className="form-label fw-semibold">{t('password')}</label>
          <input
            type="password"
            className={`form-control ${errors.password ? 'is-invalid' : ''}`}
            {...register('password', { required: 'Password is required' })}
          />
          {errors.password && <div className="invalid-feedback">{errors.password.message}</div>}
        </div>
        <div className="d-flex justify-content-between mb-3">
          <Link to="/forgot-password" className="small">{t('forgot_password')}</Link>
        </div>
        <button className="btn btn-brand w-100" disabled={submitting}>
          {submitting ? t('logging_in') : t('login')}
        </button>
      </form>
      <p className="text-center mt-3 small">
        {t('dont_have_account')} <Link to="/register">{t('register_here')}</Link>
      </p>
    </div>
  );
}
