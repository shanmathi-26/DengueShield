import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../../context/AuthContext';
import api from '../../api/axios';

export default function Register() {
  const { register, handleSubmit, watch, formState: { errors } } = useForm();
  const { register: registerUser } = useAuth();
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);
  const { t } = useTranslation();

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const onSubmit = async (data) => {
    setSubmitting(true);
    const payload = { ...data, role: 'citizen' };
    const res = await registerUser(payload);
    setSubmitting(false);
    if (res.success) {
      toast.success('Registration successful!');
      navigate('/citizen');
    } else {
      toast.error(res.message);
    }
  };

  const password = watch('password');

  return (
    <div className="container py-5 animate__animated animate__fadeInUp" style={{ maxWidth: 480 }}>
      <h2 className="brand-text fw-bold mb-4 text-center">{t('create_account')}</h2>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="mb-3">
          <label className="form-label">{t('full_name')}</label>
          <input className={`form-control ${errors.name ? 'is-invalid' : ''}`} {...register('name', { required: 'Name is required' })} />
          {errors.name && <div className="invalid-feedback">{errors.name.message}</div>}
        </div>
        <div className="mb-3">
          <label className="form-label">{t('email')}</label>
          <input className={`form-control ${errors.email ? 'is-invalid' : ''}`} {...register('email', { required: 'Email is required' })} />
          {errors.email && <div className="invalid-feedback">{errors.email.message}</div>}
        </div>
        <div className="mb-3">
          <label className="form-label">{t('phone')}</label>
          <input className="form-control" {...register('phone')} />
        </div>


        <div className="mb-3">
          <label className="form-label">{t('password')}</label>
          <div className="input-group">
            <input type={showPassword ? "text" : "password"} className={`form-control ${errors.password ? 'is-invalid' : ''}`}
              {...register('password', { required: 'Password is required', minLength: { value: 6, message: t('minimum_6_chars') } })} />
            <button className="btn btn-outline-secondary" type="button" onClick={() => setShowPassword(!showPassword)}>
              <i className={`bi ${showPassword ? 'bi-eye-slash' : 'bi-eye'}`}></i>
            </button>
            {errors.password && <div className="invalid-feedback d-block">{errors.password.message}</div>}
          </div>
        </div>
        <div className="mb-3">
          <label className="form-label">{t('confirm_password')}</label>
          <div className="input-group">
            <input type={showConfirmPassword ? "text" : "password"} className={`form-control ${errors.confirmPassword ? 'is-invalid' : ''}`}
              {...register('confirmPassword', {
                required: 'Please confirm password',
                validate: (v) => v === password || t('passwords_do_not_match')
              })} />
            <button className="btn btn-outline-secondary" type="button" onClick={() => setShowConfirmPassword(!showConfirmPassword)}>
              <i className={`bi ${showConfirmPassword ? 'bi-eye-slash' : 'bi-eye'}`}></i>
            </button>
            {errors.confirmPassword && <div className="invalid-feedback d-block">{errors.confirmPassword.message}</div>}
          </div>
        </div>
        <button className="btn btn-brand w-100" disabled={submitting}>
          {submitting ? t('creating_account') : t('register')}
        </button>
      </form>
      <p className="text-center mt-3 small">
        {t('already_have_account')} <Link to="/login">{t('login_here')}</Link>
      </p>
    </div>
  );
}
