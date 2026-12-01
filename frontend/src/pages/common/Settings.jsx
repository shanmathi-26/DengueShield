import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'react-toastify';
import { useTranslation } from 'react-i18next';
import api from '../../api/axios';

export default function Settings() {
  const { register, handleSubmit, reset, formState: { errors } } = useForm();
  const [theme, setTheme] = useState(localStorage.getItem('theme') || 'light');
  const { t } = useTranslation();
  
  // OTP Flow States
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState('');
  const [pendingPasswordData, setPendingPasswordData] = useState(null);

  useEffect(() => {
    localStorage.setItem('theme', theme);
    // Dispatch custom event to notify Navbar and other components in the same window
    window.dispatchEvent(new Event('theme-changed'));
  }, [theme]);

  const toggleTheme = (newTheme) => {
    setTheme(newTheme);
  };

  const onPasswordSubmit = async (data) => {
    if (data.newPassword !== data.confirmPassword) {
      toast.error(t('passwords_not_match'));
      return;
    }
    // Simulate sending an OTP
    setPendingPasswordData(data);
    setOtpSent(true);
    toast.info(t('otp_sent_msg'), { autoClose: 5000 });
  };

  const handleVerifyOtp = async () => {
    if (otp !== '1234') { // Simulated correct OTP
      toast.error(t('invalid_otp'));
      return;
    }

    try {
      await api.post('/users/change-password', { 
        currentPassword: pendingPasswordData.currentPassword, 
        newPassword: pendingPasswordData.newPassword 
      });
      toast.success(t('password_changed_success'));
      setOtpSent(false);
      setOtp('');
      setPendingPasswordData(null);
      reset();
    } catch (err) {
      toast.error(err.response?.data?.message || t('update_failed'));
    }
  };

  return (
    <div className="container-fluid py-4 animate__animated animate__fadeIn">
      <h3 className="fw-bold mb-4"><i className="bi bi-gear-fill me-2 text-primary"></i>{t('settings')}</h3>
      
      <div className="row g-4">
        {/* Left Column: Basic Settings */}
        <div className="col-12 col-lg-6">
          
          {/* Display Settings */}
          <div className="card shadow-sm border-0 rounded-4 mb-4">
            <div className="card-body p-4">
              <h5 className="fw-bold mb-3"><i className="bi bi-display me-2 text-primary"></i>{t('display_settings')}</h5>
              <p className="text-muted small mb-3">{t('choose_look')}</p>
              
              <div className="d-flex gap-3">
                <button 
                  className={`btn ${theme === 'light' ? 'btn-primary' : 'btn-outline-secondary'} flex-grow-1`}
                  onClick={() => toggleTheme('light')}
                >
                  <i className="bi bi-sun-fill me-2"></i>{t('light_mode')}
                </button>
                <button 
                  className={`btn ${theme === 'dark' ? 'btn-primary' : 'btn-outline-secondary'} flex-grow-1`}
                  onClick={() => toggleTheme('dark')}
                >
                  <i className="bi bi-moon-fill me-2"></i>{t('dark_mode')}
                </button>
              </div>
            </div>
          </div>

          {/* Notification Settings */}
          <div className="card shadow-sm border-0 rounded-4">
            <div className="card-body p-4">
              <h5 className="fw-bold mb-3"><i className="bi bi-bell-fill me-2 text-primary"></i>{t('notification_prefs')}</h5>
              <p className="text-muted small mb-4">{t('manage_updates')}</p>

              <div className="form-check form-switch mb-3">
                <input className="form-check-input" type="checkbox" id="emailAlerts" defaultChecked />
                <label className="form-check-label fw-medium" htmlFor="emailAlerts">{t('email_alerts')}</label>
                <div className="text-muted small">{t('email_alerts_desc')}</div>
              </div>

              <div className="form-check form-switch mb-3">
                <input className="form-check-input" type="checkbox" id="smsAlerts" />
                <label className="form-check-label fw-medium" htmlFor="smsAlerts">{t('sms_alerts')}</label>
                <div className="text-muted small">{t('sms_alerts_desc')}</div>
              </div>

              <div className="form-check form-switch">
                <input className="form-check-input" type="checkbox" id="aiInsights" defaultChecked />
                <label className="form-check-label fw-medium" htmlFor="aiInsights">{t('ai_insights')}</label>
                <div className="text-muted small">{t('ai_insights_desc')}</div>
              </div>
            </div>
          </div>

        </div>

        {/* Right Column: Security */}
        <div className="col-12 col-lg-6">
          <div className="card shadow-sm border-0 rounded-4">
            <div className="card-body p-4">
              <h5 className="fw-bold mb-3"><i className="bi bi-shield-lock-fill me-2 text-primary"></i>{t('security_pass')}</h5>
              <p className="text-muted small mb-4">{t('update_pass')}</p>

              {!otpSent ? (
                <form onSubmit={handleSubmit(onPasswordSubmit)}>
                  <div className="mb-3">
                    <label className="form-label">{t('current_pass')}</label>
                    <input type="password" className="form-control" {...register('currentPassword', { required: true })} />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">{t('new_pass')}</label>
                    <input type="password" className="form-control" {...register('newPassword', { required: true, minLength: 6 })} />
                  </div>
                  <div className="mb-4">
                    <label className="form-label">{t('confirm_pass')}</label>
                    <input type="password" className="form-control" {...register('confirmPassword', { required: true })} />
                  </div>
                  <button className="btn btn-brand w-100"><i className="bi bi-envelope-check me-2"></i>{t('send_otp')}</button>
                </form>
              ) : (
                <div className="animate__animated animate__fadeIn">
                  <div className="alert alert-info border-info border-opacity-25 bg-info bg-opacity-10 mb-4">
                    <i className="bi bi-info-circle-fill me-2"></i>
                    {t('otp_helper_text')}
                  </div>
                  <div className="mb-4">
                    <label className="form-label text-center d-block fw-bold">{t('enter_otp')}</label>
                    <input 
                      type="text" 
                      className="form-control form-control-lg text-center fw-bold text-primary mx-auto" 
                      style={{ maxWidth: '200px', letterSpacing: '8px' }}
                      maxLength="4"
                      value={otp}
                      onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
                      placeholder="XXXX"
                      autoFocus
                    />
                  </div>
                  <div className="d-flex gap-2">
                    <button className="btn btn-outline-secondary w-50" onClick={() => setOtpSent(false)}>{t('cancel')}</button>
                    <button className="btn btn-success w-50" onClick={handleVerifyOtp} disabled={otp.length !== 4}>
                      {t('verify_change')}
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
