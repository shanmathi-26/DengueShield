import React from 'react';
import { Link } from 'react-router-dom';

export default function Privacy() {
  const lastUpdated = "July 3, 2026";

  return (
    <div className="min-vh-100 pb-5" style={{ backgroundColor: 'var(--theme-bg)' }}>
      {/* Header Section */}
      <div className="py-5 mb-4" style={{ backgroundColor: 'var(--theme-surface)', borderBottom: '1px solid rgba(0,0,0,0.05)' }}>
        <div className="container py-3 animate__animated animate__fadeIn">
          <div className="d-flex align-items-center mb-3">
            <div className="bg-primary bg-opacity-10 text-primary rounded-circle d-flex align-items-center justify-content-center me-3" style={{ width: '48px', height: '48px' }}>
              <i className="bi bi-shield-lock fs-4"></i>
            </div>
            <h1 className="fw-bold mb-0" style={{ color: 'var(--theme-text)' }}>Privacy Policy</h1>
          </div>
          <p className="text-muted mb-0">Effective Date: {lastUpdated}</p>
        </div>
      </div>

      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-9">
            
            <div className="card border-0 shadow-sm rounded-4 p-4 p-md-5 mb-5" style={{ backgroundColor: 'var(--theme-surface)', color: 'var(--theme-text)' }}>
              
              <div className="mb-5">
                <h4 className="fw-bold mb-3" style={{ color: 'var(--brand-primary, #004b7c)' }}>1. Introduction</h4>
                <p className="text-muted" style={{ lineHeight: '1.8' }}>
                  At <strong>DengueShield</strong>, we take your privacy seriously. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our web application and use our Dengue outbreak prediction and reporting services. Please read this privacy policy carefully. If you do not agree with the terms of this privacy policy, please do not access the application.
                </p>
              </div>

              <div className="mb-5">
                <h4 className="fw-bold mb-3" style={{ color: 'var(--brand-primary, #004b7c)' }}>2. Information We Collect</h4>
                <p className="text-muted" style={{ lineHeight: '1.8' }}>
                  We collect information that you voluntarily provide to us when registering on the DengueShield platform, expressing an interest in obtaining information about us or our products and services, or when participating in activities on the platform (such as reporting a risk zone).
                </p>
                <ul className="text-muted mt-3" style={{ lineHeight: '1.8' }}>
                  <li><strong>Personal Data:</strong> Name, email address, phone number, and residential address.</li>
                  <li><strong>Location Data:</strong> Geolocation coordinates are collected when you actively submit a dengue hazard report to accurately place it on our AI Heatmap.</li>
                  <li><strong>Device Data:</strong> We may collect information about your device, including IP address, browser type, and operating system for security and diagnostic purposes.</li>
                </ul>
              </div>

              <div className="mb-5">
                <h4 className="fw-bold mb-3" style={{ color: 'var(--brand-primary, #004b7c)' }}>3. How We Use Your Information</h4>
                <p className="text-muted" style={{ lineHeight: '1.8' }}>
                  The information we collect is strictly used to facilitate the core operations of the DengueShield platform and to protect public health:
                </p>
                <div className="row g-3 mt-2">
                  <div className="col-md-6">
                    <div className="p-3 rounded-3" style={{ backgroundColor: 'rgba(0,0,0,0.02)', border: '1px solid rgba(0,0,0,0.05)' }}>
                      <i className="bi bi-robot text-primary mb-2 fs-5 d-block"></i>
                      <strong className="d-block mb-1">AI Outbreak Prediction</strong>
                      <span className="text-muted small">Your location reports fuel our AI models to accurately predict potential outbreak zones.</span>
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="p-3 rounded-3" style={{ backgroundColor: 'rgba(0,0,0,0.02)', border: '1px solid rgba(0,0,0,0.05)' }}>
                      <i className="bi bi-bell text-warning mb-2 fs-5 d-block"></i>
                      <strong className="d-block mb-1">Targeted Alerts</strong>
                      <span className="text-muted small">We use your residential data to send you localized SMS and email alerts if you are in a high-risk zone.</span>
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="p-3 rounded-3" style={{ backgroundColor: 'rgba(0,0,0,0.02)', border: '1px solid rgba(0,0,0,0.05)' }}>
                      <i className="bi bi-hospital text-danger mb-2 fs-5 d-block"></i>
                      <strong className="d-block mb-1">Health Officer Dispatch</strong>
                      <span className="text-muted small">Hazard reports are shared with Municipal Health Officers to dispatch cleanup crews to your location.</span>
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="p-3 rounded-3" style={{ backgroundColor: 'rgba(0,0,0,0.02)', border: '1px solid rgba(0,0,0,0.05)' }}>
                      <i className="bi bi-shield-check text-success mb-2 fs-5 d-block"></i>
                      <strong className="d-block mb-1">Account Security</strong>
                      <span className="text-muted small">Authentication and fraud prevention to ensure all hazard reports are legitimate.</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mb-5">
                <h4 className="fw-bold mb-3" style={{ color: 'var(--brand-primary, #004b7c)' }}>4. Data Sharing and Disclosure</h4>
                <p className="text-muted" style={{ lineHeight: '1.8' }}>
                  We <strong>do not</strong> sell, trade, or rent your personal identification information to others. We may share generic aggregated demographic information not linked to any personal identification information regarding visitors and users with our governmental health partners.
                </p>
                <div className="alert alert-info border-0 rounded-3 mt-3">
                  <i className="bi bi-info-circle-fill me-2"></i>
                  <strong>Government Partner Exception:</strong> Your specific hazard reports (including coordinates and images) are shared directly with official Municipal Health Officers registered on our platform to facilitate rapid response.
                </div>
              </div>

              <div className="mb-4">
                <h4 className="fw-bold mb-3" style={{ color: 'var(--brand-primary, #004b7c)' }}>5. Your Rights & Data Retention</h4>
                <p className="text-muted" style={{ lineHeight: '1.8' }}>
                  We retain personal information we collect from you where we have an ongoing legitimate public health need to do so. You have the right to request the deletion of your account and associated personal data at any time by contacting our support team.
                </p>
              </div>

            </div>

            <div className="text-center pb-4">
              <p className="text-muted mb-3">If you have any questions or concerns about this privacy policy, please contact us.</p>
              <a href="mailto:privacy@dengueshield.gov" className="btn btn-outline-secondary rounded-pill px-4">
                <i className="bi bi-envelope me-2"></i>privacy@dengueshield.gov
              </a>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
