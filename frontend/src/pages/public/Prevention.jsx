import React from 'react';
import { Link } from 'react-router-dom';

export default function Prevention() {
  return (
    <div className="min-vh-100" style={{ backgroundColor: 'var(--theme-bg)' }}>
      {/* Hero Section */}
      <div className="py-5" style={{ background: 'linear-gradient(135deg, var(--theme-surface), rgba(0, 75, 124, 0.05))', color: 'var(--theme-text)' }}>
        <div className="container py-4 text-center animate__animated animate__fadeIn">
          <h1 className="fw-bold display-4 mb-3" style={{ color: 'var(--brand-primary)' }}>
            <i className="bi bi-shield-check me-3"></i>
            Dengue Prevention Guide
          </h1>
          <p className="lead text-muted mx-auto" style={{ maxWidth: '800px' }}>
            Dengue fever is a mosquito-borne viral disease. While there is no specific treatment, prevention is our strongest weapon. Learn how to protect yourself, your family, and your community.
          </p>
        </div>
      </div>

      <div className="container py-5">
        {/* Core Prevention Strategies */}
        <div className="text-center mb-5">
          <h2 className="fw-bold mb-4" style={{ color: 'var(--theme-text)' }}>4 Key Prevention Strategies</h2>
          <div className="row g-4 mt-2">
            
            <div className="col-md-6 col-lg-3">
              <div className="card shadow-sm border-0 h-100 p-4 rounded-4" style={{ backgroundColor: 'var(--theme-surface)', color: 'var(--theme-text)' }}>
                <div className="mb-3">
                  <div className="d-inline-flex align-items-center justify-content-center rounded-circle bg-danger bg-opacity-10 text-danger" style={{ width: '60px', height: '60px' }}>
                    <i className="bi bi-droplet-half fs-3"></i>
                  </div>
                </div>
                <h5 className="fw-bold">Eliminate Stagnant Water</h5>
                <p className="text-muted small mb-0 mt-2">
                  Aedes mosquitoes breed in clean, stagnant water. Empty, scrub, turn over, or throw out items that hold water like tires, buckets, planters, toys, and birdbaths at least once a week.
                </p>
              </div>
            </div>

            <div className="col-md-6 col-lg-3">
              <div className="card shadow-sm border-0 h-100 p-4 rounded-4" style={{ backgroundColor: 'var(--theme-surface)', color: 'var(--theme-text)' }}>
                <div className="mb-3">
                  <div className="d-inline-flex align-items-center justify-content-center rounded-circle bg-primary bg-opacity-10 text-primary" style={{ width: '60px', height: '60px' }}>
                    <i className="bi bi-shield-shaded fs-3"></i>
                  </div>
                </div>
                <h5 className="fw-bold">Use Insect Repellent</h5>
                <p className="text-muted small mb-0 mt-2">
                  Use Environmental Protection Agency (EPA)-registered insect repellents with one of the active ingredients: DEET, Picaridin, IR3535, Oil of lemon eucalyptus (OLE), or Para-menthane-diol (PMD).
                </p>
              </div>
            </div>

            <div className="col-md-6 col-lg-3">
              <div className="card shadow-sm border-0 h-100 p-4 rounded-4" style={{ backgroundColor: 'var(--theme-surface)', color: 'var(--theme-text)' }}>
                <div className="mb-3">
                  <div className="d-inline-flex align-items-center justify-content-center rounded-circle bg-success bg-opacity-10 text-success" style={{ width: '60px', height: '60px' }}>
                    <i className="bi bi-person-bounding-box fs-3"></i>
                  </div>
                </div>
                <h5 className="fw-bold">Wear Protective Clothing</h5>
                <p className="text-muted small mb-0 mt-2">
                  When outdoors, especially during early morning and late afternoon (peak mosquito biting times), wear loose-fitting, long-sleeved shirts and long pants to minimize exposed skin.
                </p>
              </div>
            </div>

            <div className="col-md-6 col-lg-3">
              <div className="card shadow-sm border-0 h-100 p-4 rounded-4" style={{ backgroundColor: 'var(--theme-surface)', color: 'var(--theme-text)' }}>
                <div className="mb-3">
                  <div className="d-inline-flex align-items-center justify-content-center rounded-circle bg-warning bg-opacity-10 text-warning" style={{ width: '60px', height: '60px' }}>
                    <i className="bi bi-house-door fs-3"></i>
                  </div>
                </div>
                <h5 className="fw-bold">Mosquito-Proof Your Home</h5>
                <p className="text-muted small mb-0 mt-2">
                  Use screens on doors and windows. Repair holes in screens to keep mosquitoes outdoors. Keep air conditioning on if available, as mosquitoes prefer warm, damp environments.
                </p>
              </div>
            </div>

          </div>
        </div>

        {/* Symptoms and Action */}
        <div className="row g-5 align-items-center my-5">
          <div className="col-lg-6">
            <h3 className="fw-bold mb-4" style={{ color: 'var(--theme-text)' }}>Recognize the Symptoms</h3>
            <p className="text-muted mb-4" style={{ lineHeight: '1.8' }}>
              Symptoms of dengue typically begin 4 to 10 days after infection and last for 2 to 7 days. Early detection is crucial to prevent severe dengue.
            </p>
            <ul className="list-group list-group-flush mb-4 rounded-4 shadow-sm border-0" style={{ backgroundColor: 'var(--theme-surface)' }}>
              <li className="list-group-item d-flex align-items-center p-3 border-bottom" style={{ backgroundColor: 'transparent', color: 'var(--theme-text)' }}>
                <i className="bi bi-thermometer-high text-danger fs-4 me-3"></i> Sudden high fever (up to 104°F/40°C)
              </li>
              <li className="list-group-item d-flex align-items-center p-3 border-bottom" style={{ backgroundColor: 'transparent', color: 'var(--theme-text)' }}>
                <i className="bi bi-lightning text-warning fs-4 me-3"></i> Severe headache and pain behind the eyes
              </li>
              <li className="list-group-item d-flex align-items-center p-3 border-bottom" style={{ backgroundColor: 'transparent', color: 'var(--theme-text)' }}>
                <i className="bi bi-activity text-primary fs-4 me-3"></i> Severe joint and muscle pain
              </li>
              <li className="list-group-item d-flex align-items-center p-3 border-bottom" style={{ backgroundColor: 'transparent', color: 'var(--theme-text)' }}>
                <i className="bi bi-circle-fill text-danger fs-4 me-3" style={{ fontSize: '0.8rem' }}></i> Skin rash (appears 2-5 days after fever)
              </li>
              <li className="list-group-item d-flex align-items-center p-3" style={{ backgroundColor: 'transparent', color: 'var(--theme-text)' }}>
                <i className="bi bi-emoji-dizzy text-secondary fs-4 me-3"></i> Fatigue, nausea, and mild bleeding
              </li>
            </ul>
          </div>

          <div className="col-lg-6">
            <div className="card border-0 shadow rounded-4 p-5" style={{ backgroundColor: 'var(--theme-surface)', color: 'var(--theme-text)' }}>
              <h3 className="fw-bold mb-3" style={{ color: 'var(--brand-primary, #004b7c)' }}><i className="bi bi-hospital me-2"></i> What to do?</h3>
              <p className="mb-4 text-muted" style={{ lineHeight: '1.8' }}>
                If you or a family member develop these symptoms, especially if you live in or have recently traveled to a dengue-endemic area:
              </p>
              <ul className="list-unstyled mb-4">
                <li className="mb-3"><i className="bi bi-check-circle-fill text-success me-2"></i> <strong>See a healthcare provider</strong> immediately.</li>
                <li className="mb-3"><i className="bi bi-check-circle-fill text-success me-2"></i> <strong>Rest</strong> as much as possible.</li>
                <li className="mb-3"><i className="bi bi-check-circle-fill text-success me-2"></i> <strong>Drink plenty of fluids</strong> to prevent dehydration.</li>
                <li className="mb-1"><i className="bi bi-x-circle-fill text-danger me-2"></i> <strong>Do NOT take aspirin or ibuprofen!</strong> Use acetaminophen (paracetamol) to reduce fever and manage pain.</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="card border-0 rounded-4 shadow-sm p-5 text-center mt-5" style={{ backgroundColor: 'var(--theme-surface)' }}>
          <h3 className="fw-bold mb-3" style={{ color: 'var(--theme-text)' }}>Help Protect Your Community</h3>
          <p className="text-muted mx-auto mb-4" style={{ maxWidth: '600px' }}>
            Found a stagnant water pool or mosquito breeding ground? Don't wait. Report it on DengueShield so authorities can take immediate action before an outbreak happens.
          </p>
          <div>
            <Link to="/register" className="btn btn-brand rounded-pill px-5 py-2 shadow-sm fw-bold">
              Report a Risk Zone Now
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
}
