import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import api from '../../api/axios';

export default function Home() {
  const { t, i18n } = useTranslation();
  const [locationName, setLocationName] = useState('SCANNING...');
  const [stats, setStats] = useState({ riskZones: '...', officers: '...', preventionRate: '...' });

  useEffect(() => {
    // Fetch AI Stats
    api.get('/analytics/dashboard-stats')
      .then(res => {
        if (res.data?.success) {
          const d = res.data.stats;
          const total = d.totalCases || 0;
          const resolved = d.completedInspections || 0;
          const prevRate = total > 0 ? ((resolved / total) * 100).toFixed(1) : 100;
          setStats({
            riskZones: d.activeHotspots ?? 0,
            officers: d.activeStaff ?? 0,
            preventionRate: prevRate
          });
        }
      })
      .catch(() => setStats({ riskZones: 0, officers: 0, preventionRate: '0.0' }));
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          try {
            const { latitude, longitude } = position.coords;
            const lang = i18n && i18n.language ? i18n.language.split('-')[0].toLowerCase() : 'en';
            const cleanLang = ['en', 'ta', 'hi'].includes(lang) ? lang : 'en';
            const res = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}&accept-language=${cleanLang}`);
            const data = await res.json();
            const city = data.address.city || data.address.town || data.address.village || data.address.state || 'LOCAL_ZONE';
            setLocationName(city.toUpperCase().replace(/\s+/g, '_'));
          } catch (error) {
            setLocationName('GLOBAL_GRID');
          }
        },
        () => {
          setLocationName('ACCESS_DENIED');
        }
      );
    } else {
      setLocationName('GLOBAL_GRID');
    }
  }, [i18n.language]);
  return (
    <div className="py-5 overflow-hidden hero-container">
      {/* Animated Background Orbs */}
      <div className="orb orb-1"></div>
      <div className="orb orb-2"></div>

      <div className="container position-relative z-1">
        
        {/* HERO SECTION */}
        <div className="row align-items-center min-vh-50 mb-5 pb-5">
          <div className="col-lg-7 animate__animated animate__fadeInUp">
            <h1 className="display-4 fw-bold mb-4 gradient-text" style={{ lineHeight: '1.2' }}>
              {t('home_hero_title')}
            </h1>
            <p className="lead text-muted mb-4 pe-lg-5" style={{ fontSize: '1.2rem' }}>
              {t('home_hero_desc')}
            </p>
            <div className="d-flex flex-wrap gap-3 mt-4">
              <Link to="/register" className="btn btn-brand btn-lg rounded-pill px-5 shadow-sm">
                <i className="bi bi-shield-check me-2"></i>{t('report_a_risk')}
              </Link>
              <Link to="/about" className="btn btn-outline-secondary btn-lg rounded-pill px-5">
                {t('learn_more')}
              </Link>
            </div>
          </div>
          
          <div className="col-lg-5 mt-5 mt-lg-0 text-center animate__animated animate__fadeIn animate__delay-1s">
            <div className="tech-panel p-4 rounded-4 shadow-lg text-start mx-auto" style={{ maxWidth: '380px' }}>
              <div className="tech-content">
                <div className="d-flex align-items-center mb-4">
                  <div className="spinner-grow text-primary spinner-grow-sm me-2" role="status"></div>
                  <span className="fw-bold text-primary text-uppercase" style={{ letterSpacing: '2px' }}>System Active</span>
                </div>
                
                <div className="radar-container mb-4">
                  <div className="radar-beam"></div>
                </div>

                <h5 className="mb-1 fw-bold text-center mb-4 text-dark">AI LIVE SCANNING</h5>
                
                <div className="tech-stat-row">
                  <span className="text-muted fw-semibold">TARGET AREA</span>
                  <span className="tech-text-glow">{locationName}</span>
                </div>
                <div className="tech-stat-row">
                  <span className="text-muted fw-semibold">RISK ZONES</span>
                  <span className="text-danger fw-bold">{stats.riskZones} DETECTED</span>
                </div>
                <div className="tech-stat-row">
                  <span className="text-muted fw-semibold">OFFICERS</span>
                  <span className="text-primary fw-bold">{stats.officers} ACTIVE</span>
                </div>
                <div className="d-flex justify-content-between pt-2 mt-2">
                  <span className="text-muted fw-semibold">PREVENTION RATE</span>
                  <span className="fw-bold text-success">{stats.preventionRate}%</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* PREMIUM FEATURE CARDS */}
        <div className="row mt-5 pt-5 g-4">
          <div className="col-md-4">
            <div className="card premium-card p-4 h-100 rounded-4">
              <div className="mb-3">
                <div className="d-inline-flex bg-danger bg-opacity-10 text-danger p-3 rounded-circle">
                  <i className="bi bi-geo-alt-fill fs-4"></i>
                </div>
              </div>
              <h5 className="fw-bold">{t('home_card1_title')}</h5>
              <p className="text-muted">{t('home_card1_desc')}</p>
            </div>
          </div>
          <div className="col-md-4">
            <div className="card premium-card p-4 h-100 rounded-4">
              <div className="mb-3">
                <div className="d-inline-flex bg-primary bg-opacity-10 text-primary p-3 rounded-circle">
                  <i className="bi bi-cpu-fill fs-4"></i>
                </div>
              </div>
              <h5 className="fw-bold">{t('home_card2_title')}</h5>
              <p className="text-muted">{t('home_card2_desc')}</p>
            </div>
          </div>
          <div className="col-md-4">
            <div className="card premium-card p-4 h-100 rounded-4">
              <div className="mb-3">
                <div className="d-inline-flex bg-success bg-opacity-10 text-success p-3 rounded-circle">
                  <i className="bi bi-shield-fill-check fs-4"></i>
                </div>
              </div>
              <h5 className="fw-bold">{t('home_card3_title')}</h5>
              <p className="text-muted">{t('home_card3_desc')}</p>
            </div>
          </div>
        </div>

        {/* HOW IT WORKS TIMELINE */}
        <div className="row mt-5 pt-5">
          <div className="col-12 text-center mb-5">
            <h2 className="fw-bold gradient-text">How DengueShield Works</h2>
            <p className="text-muted">From civic reporting to AI-driven emergency response</p>
          </div>
          
          <div className="col-md-8 mx-auto timeline-section">
            <div className="timeline-line"></div>
            <div className="timeline-dot-traveler"></div>
            
            <div className="timeline-item animate__animated animate__fadeInUp">
              <div className="timeline-icon-wrapper"><i className="bi bi-camera"></i></div>
              <h5 className="fw-bold text-danger">1. Citizen Detection</h5>
              <p className="text-muted">You spot stagnant water or mosquito swarms. You open the DengueShield app, snap a picture, or use our Voice AI to instantly report the threat with GPS.</p>
            </div>
            
            <div className="timeline-item animate__animated animate__fadeInUp animate__delay-1s">
              <div className="timeline-icon-wrapper bg-primary"><i className="bi bi-robot"></i></div>
              <h5 className="fw-bold text-primary">2. AI Risk Prediction</h5>
              <p className="text-muted">Our AI clusters your report with others nearby, calculates a Ward-Risk Score, and instantly predicts if an outbreak is about to happen.</p>
            </div>
            
            <div className="timeline-item animate__animated animate__fadeInUp animate__delay-2s">
              <div className="timeline-icon-wrapper bg-success"><i className="bi bi-truck"></i></div>
              <h5 className="fw-bold text-success">3. Officer Mobilization</h5>
              <p className="text-muted">The system automatically alerts Health Officers and generates an optimized patrol route for them to fog and clean the highest-risk hotspots first.</p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
