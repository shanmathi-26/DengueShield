import React from 'react';
import { useTranslation } from 'react-i18next';

export default function StaticContentPage({ title }) {
  const { t } = useTranslation();
  
  return (
    <div className="py-5 bg-light min-vh-100">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-8 animate__animated animate__fadeInUp">
            <div className="card shadow-sm border-0 rounded-4 p-5 mt-4">
              <h1 className="fw-bold mb-4 text-primary">{title}</h1>
              
              <div className="text-muted" style={{ lineHeight: '1.8' }}>
                <p className="lead mb-4">
                  Welcome to the {title} page. This section contains important information regarding our platform's policies and guidelines.
                </p>
                
                <h5 className="fw-bold mt-5 mb-3 text-dark">1. Overview</h5>
                <p>
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
                </p>
                
                <h5 className="fw-bold mt-4 mb-3 text-dark">2. Detailed Information</h5>
                <p>
                  Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
                </p>
                
                <div className="alert alert-info border-0 rounded-3 mt-5">
                  <i className="bi bi-info-circle-fill me-2"></i>
                  This page is currently a placeholder. The full, detailed {title} content will be updated here shortly.
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
