import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import api from '../../api/axios';

export default function ForgotPassword() {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const [submitting, setSubmitting] = useState(false);
  const [submittedMessage, setSubmittedMessage] = useState(null);

  const onSubmit = async (data) => {
    setSubmitting(true);
    setSubmittedMessage(null);
    try {
      const res = await api.post('/auth/forgot-password', { email: data.email });
      if (res.data?.success) {
        const msg = res.data.message || 'If an account exists for this email, a password reset link has been sent.';
        setSubmittedMessage(msg);
        toast.success(msg);
      } else {
        toast.error(res.data?.message || 'Unable to send password reset email. Please try again later.');
      }
    } catch (err) {
      toast.error(err.response?.data?.message || 'Something went wrong. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="container py-5 animate__animated animate__fadeInUp" style={{ maxWidth: 460 }}>
      <div className="card shadow-lg border-0 rounded-4 overflow-hidden p-4">
        <div className="text-center mb-4">
          <div className="bg-primary bg-opacity-10 text-primary rounded-circle d-inline-flex align-items-center justify-content-center p-3 mb-3" style={{ width: 64, height: 64 }}>
            <i className="bi bi-key-fill fs-2"></i>
          </div>
          <h3 className="brand-text fw-bold mb-2">Forgot Password</h3>
          <p className="text-muted small">
            Enter your registered email address and we'll send you a password reset link.
          </p>
        </div>

        {submittedMessage ? (
          <div className="alert alert-success border-0 shadow-sm p-4 text-center rounded-3 animate__animated animate__fadeIn">
            <i className="bi bi-envelope-check-fill fs-1 text-success mb-3 d-block"></i>
            <h5 className="fw-bold mb-2">Reset Link Sent</h5>
            <p className="small mb-3">{submittedMessage}</p>
            <p className="text-muted extra-small mb-4">
              Please check your inbox and spam folder for instructions. The reset link is valid for 30 minutes.
            </p>
            <Link to="/login" className="btn btn-brand w-100 py-2">
              Return to Login
            </Link>
          </div>
        ) : (
          <form onSubmit={handleSubmit(onSubmit)} noValidate>
            <div className="mb-4">
              <label className="form-label fw-semibold">Registered Email Address</label>
              <div className="input-group">
                <span className="input-group-text bg-light border-end-0">
                  <i className="bi bi-envelope text-muted"></i>
                </span>
                <input
                  type="email"
                  className={`form-control border-start-0 ps-0 ${errors.email ? 'is-invalid' : ''}`}
                  placeholder="e.g. user@example.com"
                  {...register('email', {
                    required: 'Email address is required',
                    pattern: {
                      value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
                      message: 'Please enter a valid email address'
                    }
                  })}
                />
                {errors.email && <div className="invalid-feedback d-block">{errors.email.message}</div>}
              </div>
            </div>

            <button type="submit" className="btn btn-brand w-100 py-2.5 fw-semibold mb-3" disabled={submitting}>
              {submitting ? (
                <>
                  <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                  Sending Link...
                </>
              ) : (
                <>
                  Send Reset Link <i className="bi bi-arrow-right ms-2"></i>
                </>
              )}
            </button>

            <div className="text-center">
              <Link to="/login" className="text-decoration-none small text-muted">
                <i className="bi bi-arrow-left me-1"></i> Back to Login
              </Link>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
