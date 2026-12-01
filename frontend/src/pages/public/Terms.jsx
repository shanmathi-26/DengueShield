import React from 'react';
import { Link } from 'react-router-dom';

export default function Terms() {
  const lastUpdated = "July 3, 2026";

  return (
    <div className="min-vh-100 pb-5" style={{ backgroundColor: 'var(--theme-bg)' }}>
      {/* Header Section */}
      <div className="py-5 mb-4" style={{ backgroundColor: 'var(--theme-surface)', borderBottom: '1px solid rgba(0,0,0,0.05)' }}>
        <div className="container py-3 animate__animated animate__fadeIn">
          <div className="d-flex align-items-center mb-3">
            <div className="bg-primary bg-opacity-10 text-primary rounded-circle d-flex align-items-center justify-content-center me-3" style={{ width: '48px', height: '48px' }}>
              <i className="bi bi-file-earmark-text fs-4"></i>
            </div>
            <h1 className="fw-bold mb-0" style={{ color: 'var(--theme-text)' }}>Terms of Service</h1>
          </div>
          <p className="text-muted mb-0">Effective Date: {lastUpdated}</p>
        </div>
      </div>

      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-9">
            
            <div className="card border-0 shadow-sm rounded-4 p-4 p-md-5 mb-5" style={{ backgroundColor: 'var(--theme-surface)', color: 'var(--theme-text)' }}>
              
              <div className="mb-5">
                <h4 className="fw-bold mb-3" style={{ color: 'var(--brand-primary, #004b7c)' }}>1. Acceptance of Terms</h4>
                <p className="text-muted" style={{ lineHeight: '1.8' }}>
                  By accessing and using the DengueShield platform, you agree to comply with and be bound by these Terms of Service. These terms apply to all visitors, registered citizens, municipal health officers, and system administrators. If you do not agree with any part of these terms, you must not use our services.
                </p>
              </div>

              <div className="mb-5">
                <h4 className="fw-bold mb-3" style={{ color: 'var(--brand-primary, #004b7c)' }}>2. Medical Disclaimer</h4>
                <div className="alert alert-warning border-0 rounded-3 mb-3">
                  <i className="bi bi-exclamation-triangle-fill me-2"></i>
                  <strong>DengueShield is not a substitute for professional medical advice, diagnosis, or treatment.</strong>
                </div>
                <p className="text-muted" style={{ lineHeight: '1.8' }}>
                  The AI-driven predictive models and risk assessments provided by DengueShield are intended for informational and public health resource allocation purposes only. Do not disregard professional medical advice or delay seeking it because of information provided on this platform. In a medical emergency, immediately contact your local healthcare provider.
                </p>
              </div>

              <div className="mb-5">
                <h4 className="fw-bold mb-3" style={{ color: 'var(--brand-primary, #004b7c)' }}>3. User Responsibilities & Conduct</h4>
                <p className="text-muted" style={{ lineHeight: '1.8' }}>
                  As a user of DengueShield, you agree to the following responsibilities:
                </p>
                <ul className="text-muted mt-3" style={{ lineHeight: '1.8' }}>
                  <li><strong>Accurate Reporting:</strong> You agree to provide true and accurate information when reporting potential dengue hazard zones or stagnant water pools.</li>
                  <li><strong>No False Alarms:</strong> Submitting deliberately false hazard reports to manipulate the AI heatmap or disrupt health officer dispatch is strictly prohibited and may result in permanent account suspension and legal action under municipal law.</li>
                  <li><strong>Account Security:</strong> You are responsible for safeguarding your password and any activities or actions under your account.</li>
                </ul>
              </div>

              <div className="mb-5">
                <h4 className="fw-bold mb-3" style={{ color: 'var(--brand-primary, #004b7c)' }}>4. Intellectual Property Rights</h4>
                <p className="text-muted" style={{ lineHeight: '1.8' }}>
                  The DengueShield platform, including its original content, AI algorithms, heatmaps, logos, and features are and will remain the exclusive property of the Municipal Health Department and its licensors. You may not modify, reproduce, or distribute the materials without explicit written consent.
                </p>
              </div>

              <div className="mb-4">
                <h4 className="fw-bold mb-3" style={{ color: 'var(--brand-primary, #004b7c)' }}>5. Limitation of Liability</h4>
                <p className="text-muted" style={{ lineHeight: '1.8' }}>
                  In no event shall DengueShield, nor its directors, employees, partners, or government affiliates, be liable for any indirect, incidental, special, consequential, or punitive damages, including without limitation, loss of health, data, or other intangible losses, resulting from your access to or use of or inability to access or use the platform.
                </p>
              </div>

            </div>

            <div className="text-center pb-4">
              <p className="text-muted mb-3">If you have any questions regarding these terms, please contact our legal department.</p>
              <a href="mailto:legal@dengueshield.gov" className="btn btn-outline-secondary rounded-pill px-4">
                <i className="bi bi-envelope me-2"></i>legal@dengueshield.gov
              </a>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
