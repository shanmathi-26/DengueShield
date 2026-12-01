import React from 'react';
import { Link } from 'react-router-dom';

export default function Guidelines() {
  return (
    <div className="min-vh-100" style={{ backgroundColor: 'var(--theme-bg)' }}>
      {/* Hero Section */}
      <div className="py-5" style={{ background: 'linear-gradient(135deg, var(--theme-surface), rgba(0, 166, 126, 0.05))', color: 'var(--theme-text)' }}>
        <div className="container py-4 text-center animate__animated animate__fadeIn">
          <h1 className="fw-bold display-4 mb-3" style={{ color: 'var(--brand-primary, #004b7c)' }}>
            <i className="bi bi-file-earmark-medical me-3"></i>
            City Health Guidelines
          </h1>
          <p className="lead text-muted mx-auto" style={{ maxWidth: '800px' }}>
            Official protocols and regulations established by the Municipal Health Department to monitor, manage, and prevent dengue outbreaks in our city. Compliance is mandatory for all residents and businesses.
          </p>
        </div>
      </div>

      <div className="container py-5">
        
        <div className="row g-5">
          {/* Main Content */}
          <div className="col-lg-8">
            
            <div className="card border-0 shadow-sm rounded-4 p-4 p-md-5 mb-5" style={{ backgroundColor: 'var(--theme-surface)', color: 'var(--theme-text)' }}>
              <div className="d-flex align-items-center mb-4">
                <div className="bg-primary bg-opacity-10 text-primary rounded-circle d-flex align-items-center justify-content-center me-3" style={{ width: '50px', height: '50px' }}>
                  <i className="bi bi-hospital fs-4"></i>
                </div>
                <h3 className="fw-bold mb-0">1. Reporting Protocols</h3>
              </div>
              <p className="text-muted" style={{ lineHeight: '1.8' }}>
                All hospitals, clinics, and medical practitioners are required by law to report confirmed or suspected cases of Dengue Fever to the Municipal Health Department within 24 hours of diagnosis. 
              </p>
              <ul className="text-muted mt-3" style={{ lineHeight: '1.8' }}>
                <li>Diagnostic laboratories must submit weekly aggregate data of positive NS1 antigen and Dengue IgM tests.</li>
                <li>Citizen reporting of suspected localized outbreaks through the DengueShield platform is highly encouraged and will trigger immediate AI-driven risk assessment.</li>
              </ul>
            </div>

            <div className="card border-0 shadow-sm rounded-4 p-4 p-md-5 mb-5" style={{ backgroundColor: 'var(--theme-surface)', color: 'var(--theme-text)' }}>
              <div className="d-flex align-items-center mb-4">
                <div className="bg-danger bg-opacity-10 text-danger rounded-circle d-flex align-items-center justify-content-center me-3" style={{ width: '50px', height: '50px' }}>
                  <i className="bi bi-house-exclamation fs-4"></i>
                </div>
                <h3 className="fw-bold mb-0">2. Residential Compliance</h3>
              </div>
              <p className="text-muted" style={{ lineHeight: '1.8' }}>
                Residents are legally obligated to keep their premises free of mosquito breeding sites. Health Officers and authorized DengueShield inspectors conduct routine and targeted inspections based on AI hotspot predictions.
              </p>
              <div className="alert alert-warning border-0 rounded-3 mt-4 d-flex align-items-start">
                <i className="bi bi-exclamation-triangle-fill fs-5 me-3 mt-1"></i>
                <div>
                  <strong>Notice of Penalties:</strong> Failure to clear confirmed breeding grounds (stagnant water in pots, tires, gutters) after a first warning will result in fines ranging from $50 to $500, depending on the severity of the hazard.
                </div>
              </div>
            </div>

            <div className="card border-0 shadow-sm rounded-4 p-4 p-md-5 mb-5" style={{ backgroundColor: 'var(--theme-surface)', color: 'var(--theme-text)' }}>
              <div className="d-flex align-items-center mb-4">
                <div className="bg-info bg-opacity-10 text-info rounded-circle d-flex align-items-center justify-content-center me-3" style={{ width: '50px', height: '50px' }}>
                  <i className="bi bi-cloud-fog2 fs-4"></i>
                </div>
                <h3 className="fw-bold mb-0">3. Fogging and Larviciding</h3>
              </div>
              <p className="text-muted" style={{ lineHeight: '1.8' }}>
                Space spraying (fogging) is conducted strictly as an emergency measure during active transmission periods to knock down infected adult mosquitoes. It is not a preventative measure.
              </p>
              <ul className="text-muted mt-3" style={{ lineHeight: '1.8' }}>
                <li>Fogging schedules are published 48 hours in advance via DengueShield notifications.</li>
                <li>During fogging: Close all windows and doors, cover food, and keep pets indoors. You may open windows 30 minutes after the fogging vehicle has passed.</li>
                <li>Larviciding (treating standing water with Bti) is the preferred municipal vector control strategy for public drains and waterways.</li>
              </ul>
            </div>

            <div className="card border-0 shadow-sm rounded-4 p-4 p-md-5" style={{ backgroundColor: 'var(--theme-surface)', color: 'var(--theme-text)' }}>
              <div className="d-flex align-items-center mb-4">
                <div className="bg-success bg-opacity-10 text-success rounded-circle d-flex align-items-center justify-content-center me-3" style={{ width: '50px', height: '50px' }}>
                  <i className="bi bi-building fs-4"></i>
                </div>
                <h3 className="fw-bold mb-0">4. Schools and Commercial Spaces</h3>
              </div>
              <p className="text-muted" style={{ lineHeight: '1.8' }}>
                Administrators of educational institutions and commercial complexes must appoint a dedicated "Vector Control Coordinator" responsible for weekly premises checks.
              </p>
              <p className="text-muted" style={{ lineHeight: '1.8' }}>
                Schools in identified <strong>High-Risk Zones</strong> (as shown on the DengueShield Heatmap) may be mandated to require students to wear long uniforms or apply repellent during peak outbreak months.
              </p>
            </div>

          </div>

          {/* Sidebar */}
          <div className="col-lg-4">
            <div className="position-sticky" style={{ top: '100px' }}>
              
              <div className="card border-0 shadow-sm rounded-4 p-4 mb-4" style={{ backgroundColor: 'var(--theme-surface)', color: 'var(--theme-text)' }}>
                <h5 className="fw-bold mb-3">Important Contacts</h5>
                <ul className="list-unstyled mb-0">
                  <li className="mb-3 d-flex align-items-center">
                    <i className="bi bi-telephone-fill text-primary me-3 fs-5"></i>
                    <div>
                      <small className="text-muted d-block">Health Dept Hotline</small>
                      <strong>1-800-DENGUE (336483)</strong>
                    </div>
                  </li>
                  <li className="mb-3 d-flex align-items-center">
                    <i className="bi bi-envelope-fill text-primary me-3 fs-5"></i>
                    <div>
                      <small className="text-muted d-block">Email Support</small>
                      <strong>health@dengueshield.gov</strong>
                    </div>
                  </li>
                  <li className="d-flex align-items-center">
                    <i className="bi bi-geo-alt-fill text-primary me-3 fs-5"></i>
                    <div>
                      <small className="text-muted d-block">Main Office</small>
                      <strong>123 Civic Center, City Hall</strong>
                    </div>
                  </li>
                </ul>
              </div>

              <div className="card border-0 shadow-sm rounded-4 p-4 text-center" style={{ backgroundColor: 'var(--theme-surface)', color: 'var(--theme-text)' }}>
                <div className="d-inline-flex align-items-center justify-content-center rounded-circle bg-primary bg-opacity-10 mb-3 mx-auto" style={{ width: '64px', height: '64px', color: 'var(--brand-primary, #004b7c)' }}>
                  <i className="bi bi-file-earmark-pdf fs-2"></i>
                </div>
                <h5 className="fw-bold mb-2">Download Full PDF</h5>
                <p className="small text-muted mb-4">
                  Get the complete 42-page Municipal Health Code for Vector Control.
                </p>
                <a 
                  href="/Municipal_Health_Guidelines.pdf" 
                  download="Municipal_Health_Guidelines.pdf"
                  className="btn btn-brand rounded-pill fw-bold w-100 shadow-sm d-block text-decoration-none"
                >
                  <i className="bi bi-download me-2"></i>Download (2.4 MB)
                </a>
              </div>

            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
