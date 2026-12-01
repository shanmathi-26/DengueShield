import React from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';

export default function HowItWorks() {
  const { t } = useTranslation();
  return (
    <div className="py-5 min-vh-100" style={{ backgroundColor: 'var(--theme-bg)' }}>
      <div className="container animate__animated animate__fadeInUp">
        
        {/* Header */}
        <div className="text-center mb-5 pb-3 mt-4">
          <h1 className="fw-bold brand-text display-4 mb-3">How DengueShield Works</h1>
          <p className="lead text-muted mx-auto" style={{ maxWidth: '700px' }}>
            Connecting citizens, field officers, and administrators on one intelligent platform to predict and prevent outbreaks before they start.
          </p>
        </div>

        {/* The Problem & Solution */}
        <div className="row g-4 mb-5">
          <div className="col-md-6">
            <div className="card shadow-sm border-0 rounded-4 h-100 p-4" style={{ backgroundColor: 'var(--theme-surface)', color: 'var(--theme-text)' }}>
              <h4 className="fw-bold text-danger mb-3"><i className="bi bi-x-circle-fill me-2"></i>The Problem</h4>
              <p className="text-muted" style={{ lineHeight: '1.8' }}>
                Urban dengue control is usually reactive, starting only after a massive spike in cases. By the time authorities react, the outbreak has already taken hold, costing lives and overwhelming hospitals.
              </p>
            </div>
          </div>
          <div className="col-md-6">
            <div className="card shadow-sm border-0 rounded-4 h-100 p-4" style={{ backgroundColor: 'var(--theme-surface)', color: 'var(--theme-text)' }}>
              <h4 className="fw-bold mb-3"><i className="bi bi-check-circle-fill me-2 text-success"></i>The Solution</h4>
              <p className="text-muted" style={{ lineHeight: '1.8' }}>
                DengueShield flips this model. By empowering citizens to report risks early, and using AI to cluster and predict outbreaks, we can mobilize officers to eliminate breeding sites *before* people get sick.
              </p>
            </div>
          </div>
        </div>

        {/* Step-by-Step Process */}
        <div className="card shadow-sm border-0 rounded-4 p-5 mb-5" style={{ backgroundColor: 'var(--theme-surface)', color: 'var(--theme-text)' }}>
          <h3 className="fw-bold text-center mb-5">The 3-Step Prevention Cycle</h3>
          
          <div className="row text-center gy-5">
            <div className="col-md-4 px-4 position-relative">
              <div className="bg-danger bg-opacity-10 text-danger rounded-circle d-inline-flex align-items-center justify-content-center mb-4" style={{ width: '80px', height: '80px' }}>
                <i className="bi bi-phone fs-1"></i>
              </div>
              <h5 className="fw-bold">1. Citizen Reporting</h5>
              <p className="text-muted small">
                Citizens spot stagnant water, mosquito swarms, or fever clusters. They use the app to instantly report the threat with photos and precise GPS locations.
              </p>
            </div>
            
            <div className="col-md-4 px-4 position-relative">
              <div className="bg-primary bg-opacity-10 text-primary rounded-circle d-inline-flex align-items-center justify-content-center mb-4" style={{ width: '80px', height: '80px' }}>
                <i className="bi bi-cpu fs-1"></i>
              </div>
              <h5 className="fw-bold">2. AI Risk Prediction</h5>
              <p className="text-muted small">
                Our AI analyzes incoming reports, cross-references historical data, and calculates real-time Ward-Risk Scores to predict imminent outbreaks.
              </p>
            </div>
            
            <div className="col-md-4 px-4 position-relative">
              <div className="bg-success bg-opacity-10 text-success rounded-circle d-inline-flex align-items-center justify-content-center mb-4" style={{ width: '80px', height: '80px' }}>
                <i className="bi bi-truck fs-1"></i>
              </div>
              <h5 className="fw-bold">3. Officer Mobilization</h5>
              <p className="text-muted small">
                The system automatically alerts Health Officers, generating an optimized patrol route so they can fog and clean the highest-risk hotspots first.
              </p>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center pb-5">
          <h4 className="fw-bold mb-4">Ready to protect your ward?</h4>
          <Link to="/register" className="btn btn-brand btn-lg rounded-pill px-5 shadow">
            Join DengueShield Today
          </Link>
        </div>

      </div>
    </div>
  );
}
