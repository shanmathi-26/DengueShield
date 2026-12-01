import React from 'react';
import { Link } from 'react-router-dom';

export default function Cookies() {
  const lastUpdated = "July 3, 2026";

  return (
    <div className="min-vh-100 pb-5" style={{ backgroundColor: 'var(--theme-bg)' }}>
      {/* Header Section */}
      <div className="py-5 mb-4" style={{ backgroundColor: 'var(--theme-surface)', borderBottom: '1px solid rgba(0,0,0,0.05)' }}>
        <div className="container py-3 animate__animated animate__fadeIn">
          <div className="d-flex align-items-center mb-3">
            <div className="bg-primary bg-opacity-10 text-primary rounded-circle d-flex align-items-center justify-content-center me-3" style={{ width: '48px', height: '48px' }}>
              <i className="bi bi-cookie fs-4"></i>
            </div>
            <h1 className="fw-bold mb-0" style={{ color: 'var(--theme-text)' }}>Cookie Policy</h1>
          </div>
          <p className="text-muted mb-0">Effective Date: {lastUpdated}</p>
        </div>
      </div>

      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-9">
            
            <div className="card border-0 shadow-sm rounded-4 p-4 p-md-5 mb-5" style={{ backgroundColor: 'var(--theme-surface)', color: 'var(--theme-text)' }}>
              
              <div className="mb-5">
                <h4 className="fw-bold mb-3" style={{ color: 'var(--brand-primary, #004b7c)' }}>1. What Are Cookies?</h4>
                <p className="text-muted" style={{ lineHeight: '1.8' }}>
                  Cookies are small text files that are placed on your computer or mobile device when you visit a website. They are widely used to make websites work more efficiently and securely, as well as to provide information to the owners of the site.
                </p>
              </div>

              <div className="mb-5">
                <h4 className="fw-bold mb-3" style={{ color: 'var(--brand-primary, #004b7c)' }}>2. How DengueShield Uses Cookies</h4>
                <p className="text-muted" style={{ lineHeight: '1.8' }}>
                  DengueShield strictly uses essential cookies required for the secure and proper operation of our public health platform. We do not use cookies for tracking, advertising, or selling data.
                </p>
                <div className="table-responsive mt-4">
                  <table className="table table-bordered align-middle">
                    <thead className="table-light">
                      <tr>
                        <th>Type of Cookie</th>
                        <th>Purpose</th>
                        <th>Duration</th>
                      </tr>
                    </thead>
                    <tbody style={{ color: 'var(--theme-text)' }}>
                      <tr>
                        <td className="fw-bold">Authentication (JWT)</td>
                        <td>Used to verify your identity when you log in as a Citizen, Officer, or Admin. This ensures that unauthorized users cannot submit hazard reports under your name.</td>
                        <td>Session (Expires on logout)</td>
                      </tr>
                      <tr>
                        <td className="fw-bold">Security (CSRF)</td>
                        <td>Protects the platform against Cross-Site Request Forgery attacks, ensuring that API requests are intentionally initiated by you.</td>
                        <td>Strictly Session</td>
                      </tr>
                      <tr>
                        <td className="fw-bold">Preferences</td>
                        <td>Stores your Light/Dark mode theme preference so the platform looks the way you want it to on your next visit.</td>
                        <td>1 Year (Local Storage)</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="mb-5">
                <h4 className="fw-bold mb-3" style={{ color: 'var(--brand-primary, #004b7c)' }}>3. Third-Party Cookies</h4>
                <div className="alert alert-success border-0 rounded-3 mb-3">
                  <i className="bi bi-shield-check me-2"></i>
                  <strong>Zero Third-Party Tracking</strong>
                </div>
                <p className="text-muted" style={{ lineHeight: '1.8' }}>
                  Because DengueShield is a Municipal Health initiative, we prioritize your privacy. We do not integrate with third-party advertising networks, data brokers, or external social media trackers. Any map tiles used for our Heatmap are served directly through secure, privacy-respecting APIs without placing tracking cookies on your device.
                </p>
              </div>

              <div className="mb-4">
                <h4 className="fw-bold mb-3" style={{ color: 'var(--brand-primary, #004b7c)' }}>4. Managing Cookies</h4>
                <p className="text-muted" style={{ lineHeight: '1.8' }}>
                  Most web browsers allow you to control cookies through their settings preferences. However, please note that if you choose to disable all cookies (including essential ones), you will not be able to log in to your DengueShield account, submit hazard reports, or receive targeted health alerts.
                </p>
              </div>

            </div>

            <div className="text-center pb-4">
              <p className="text-muted mb-3">If you have any questions about how we use cookies, please contact us.</p>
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
