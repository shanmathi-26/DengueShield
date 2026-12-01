import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useParams, useSearchParams, useNavigate, Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import api from '../../api/axios';

export default function ResetPassword() {
  const { register, handleSubmit, watch, formState: { errors } } = useForm();
  const { token: pathToken } = useParams();
  const [searchParams] = useSearchParams();
  const queryToken = searchParams.get('token');
  const token = queryToken || pathToken;

  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const newPasswordValue = watch('newPassword');

  const onSubmit = async (data) => {
    if (!token) {
      toast.error('Reset token is missing or invalid. Please request a new password reset link.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await api.post('/auth/reset-password', {
        token: token,
        newPassword: data.newPassword,
        confirmPassword: data.confirmPassword
      });

      if (res.data?.success) {
        toast.success(res.data.message || 'Password reset successful! Please log in.');
        navigate('/login', { replace: true });
      } else {
        toast.error(res.data?.message || 'Password reset failed.');
      }
    } catch (err) {
      toast.error(err.response?.data?.message || 'Reset failed. Token may be invalid or expired.');
    } finally {
      setSubmitting(false);
    }
  };

  if (!token) {
    return (
      <div className="container py-5 animate__animated animate__fadeInUp" style={{ maxWidth: 460 }}>
        <div className="card shadow-lg border-0 rounded-4 p-4 text-center">
          <div className="bg-danger bg-opacity-10 text-danger rounded-circle d-inline-flex align-items-center justify-content-center p-3 mb-3 mx-auto" style={{ width: 64, height: 64 }}>
            <i className="bi bi-exclamation-triangle-fill fs-2"></i>
          </div>
          <h4 className="fw-bold mb-2">Invalid Reset Link</h4>
          <p className="text-muted small mb-4">
            No password reset token was found in the link. Please request a new reset link.
          </p>
          <Link to="/forgot-password" className="btn btn-brand w-100">
            Request New Reset Link
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container py-5 animate__animated animate__fadeInUp" style={{ maxWidth: 460 }}>
      <div className="card shadow-lg border-0 rounded-4 p-4">
        <div className="text-center mb-4">
          <div className="bg-primary bg-opacity-10 text-primary rounded-circle d-inline-flex align-items-center justify-content-center p-3 mb-3" style={{ width: 64, height: 64 }}>
            <i className="bi bi-shield-lock-fill fs-2"></i>
          </div>
          <h3 className="brand-text fw-bold mb-2">Set New Password</h3>
          <p className="text-muted small">
            Please enter your new password below.
          </p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} noValidate>
          {/* New Password */}
          <div className="mb-3">
            <label className="form-label fw-semibold">New Password</label>
            <div className="input-group">
              <span className="input-group-text bg-light border-end-0">
                <i className="bi bi-lock text-muted"></i>
              </span>
              <input
                type={showPassword ? 'text' : 'password'}
                className={`form-control border-start-0 border-end-0 ${errors.newPassword ? 'is-invalid' : ''}`}
                placeholder="Enter new password"
                {...register('newPassword', {
                  required: 'New password is required',
                  minLength: { value: 6, message: 'Password must be at least 6 characters' }
                })}
              />
              <button
                type="button"
                className="btn btn-outline-secondary border-start-0"
                onClick={() => setShowPassword(!showPassword)}
              >
                <i className={`bi bi-eye${showPassword ? '-slash' : ''}`}></i>
              </button>
              {errors.newPassword && <div className="invalid-feedback d-block">{errors.newPassword.message}</div>}
            </div>
          </div>

          {/* Confirm Password */}
          <div className="mb-4">
            <label className="form-label fw-semibold">Confirm New Password</label>
            <div className="input-group">
              <span className="input-group-text bg-light border-end-0">
                <i className="bi bi-check2-circle text-muted"></i>
              </span>
              <input
                type={showPassword ? 'text' : 'password'}
                className={`form-control border-start-0 ${errors.confirmPassword ? 'is-invalid' : ''}`}
                placeholder="Confirm new password"
                {...register('confirmPassword', {
                  required: 'Please confirm your password',
                  validate: value => value === newPasswordValue || 'Passwords do not match'
                })}
              />
              {errors.confirmPassword && <div className="invalid-feedback d-block">{errors.confirmPassword.message}</div>}
            </div>
          </div>

          <button type="submit" className="btn btn-brand w-100 py-2.5 fw-semibold mb-3" disabled={submitting}>
            {submitting ? (
              <>
                <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                Resetting Password...
              </>
            ) : (
              'Reset Password'
            )}
          </button>

          <div className="text-center">
            <Link to="/login" className="text-decoration-none small text-muted">
              <i className="bi bi-arrow-left me-1"></i> Back to Login
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}
