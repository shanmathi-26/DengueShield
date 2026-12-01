import React from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';

export default function About() {
  const { t } = useTranslation();
  return (
    <div className="bg-light min-vh-100 pb-5">
      {/* Hero Section */}
      <div className="bg-primary text-white py-5 position-relative overflow-hidden" style={{ background: 'linear-gradient(135deg, var(--brand-primary), #0f766e)' }}>
        <div className="container py-5 position-relative z-1" style={{ textShadow: '0 2px 4px rgba(0,0,0,0.5)' }}>
          <div className="row justify-content-center text-center">
            <div className="col-lg-8 animate__animated animate__fadeInUp">
              <h1 className="display-4 fw-bold mb-3 text-white">About DengueShield</h1>
              <p className="lead text-white" style={{ opacity: 0.9 }}>
                We are a community-driven technology initiative dedicated to eradicating urban dengue outbreaks through predictive AI and collective action.
              </p>
            </div>
          </div>
        </div>
        {/* Abstract Background Elements */}
        <div className="position-absolute rounded-circle bg-white" style={{ width: '400px', height: '400px', top: '-100px', right: '-100px', filter: 'blur(40px)', opacity: 0.1 }}></div>
        <div className="position-absolute rounded-circle bg-dark" style={{ width: '300px', height: '300px', bottom: '-50px', left: '-50px', filter: 'blur(30px)', opacity: 0.2 }}></div>
      </div>

      <div className="container animate__animated animate__fadeInUp" style={{ marginTop: '-40px' }}>
        
        {/* Mission and Vision */}
        <div className="row g-4 mb-5">
          <div className="col-md-6">
            <div className="card shadow-sm border-0 rounded-4 h-100 p-4 p-md-5">
              <div className="bg-primary bg-opacity-10 text-primary rounded-circle d-inline-flex align-items-center justify-content-center mb-4" style={{ width: '60px', height: '60px' }}>
                <i className="bi bi-bullseye fs-3"></i>
              </div>
              <h3 className="fw-bold mb-3">Our Mission</h3>
              <p className="text-muted" style={{ lineHeight: '1.8' }}>
                To empower citizens and equip health officials with intelligent tools that detect and neutralize mosquito breeding grounds and fever clusters before they escalate into deadly outbreaks.
              </p>
            </div>
          </div>
          <div className="col-md-6">
            <div className="card shadow-sm border-0 rounded-4 h-100 p-4 p-md-5">
              <div className="bg-success bg-opacity-10 text-success rounded-circle d-inline-flex align-items-center justify-content-center mb-4" style={{ width: '60px', height: '60px' }}>
                <i className="bi bi-eye fs-3"></i>
              </div>
              <h3 className="fw-bold mb-3">Our Vision</h3>
              <p className="text-muted" style={{ lineHeight: '1.8' }}>
                A world where vector-borne diseases are a thing of the past. By leveraging community vigilance and artificial intelligence, we envision cities that are proactively safe and dengue-free.
              </p>
            </div>
          </div>
        </div>

        {/* Our Story */}
        <div className="card shadow-sm border-0 rounded-4 p-4 p-md-5 mb-5">
          <div className="row align-items-center">
            <div className="col-lg-6 mb-4 mb-lg-0">
              <h3 className="fw-bold mb-4">Our Story</h3>
              <p className="text-muted" style={{ lineHeight: '1.8' }}>
                DengueShield was born out of a critical observation: urban dengue control is almost always reactive. Health departments typically deploy resources only after hospitals are already overwhelmed with cases.
              </p>
              <p className="text-muted" style={{ lineHeight: '1.8' }}>
                We realized that if we could connect the eyes and ears of the community—the citizens—directly to the command centers of health departments, we could flip this model. Today, DengueShield bridges the gap between public reporting and municipal action, driven by a powerful AI engine that predicts risk areas.
              </p>
            </div>
            <div className="col-lg-6">
              <div className="bg-light rounded-4 p-4 text-center">
                <i className="bi bi-globe-americas text-primary opacity-25" style={{ fontSize: '10rem' }}></i>
              </div>
            </div>
          </div>
        </div>

        {/* Core Values */}
        <h3 className="fw-bold text-center mb-5">Our Core Values</h3>
        <div className="row g-4 text-center mb-5 pb-4">
          <div className="col-md-4">
            <div className="p-4">
              <i className="bi bi-people-fill text-primary fs-1 mb-3 d-block"></i>
              <h5 className="fw-bold">Community First</h5>
              <p className="text-muted small">We believe that real change starts with engaged citizens who care about their neighborhoods.</p>
            </div>
          </div>
          <div className="col-md-4">
            <div className="p-4">
              <i className="bi bi-lightning-charge-fill text-warning fs-1 mb-3 d-block"></i>
              <h5 className="fw-bold">Proactive Action</h5>
              <p className="text-muted small">We focus on preventing outbreaks at the source, rather than reacting to them after the fact.</p>
            </div>
          </div>
          <div className="col-md-4">
            <div className="p-4">
              <i className="bi bi-robot text-success fs-1 mb-3 d-block"></i>
              <h5 className="fw-bold">Intelligent Tech</h5>
              <p className="text-muted small">We use state-of-the-art AI to cut through noise and highlight true risks accurately.</p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
