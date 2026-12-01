import React, { useEffect, useState } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import api from '../../api/axios';
import StatCard from '../../components/StatCard';
import Loader from '../../components/Loader';

export default function CitizenDashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const { t } = useTranslation();

  useEffect(() => {
    let active = true;

    const loadStats = async () => {
      try {
        const { data } = await api.get('/dashboard/citizen');
        if (active) setStats(data);
      } catch (err) {
        if (active) setError(err.response?.data?.message || 'Unable to load dashboard data.');
      } finally {
        if (active) setLoading(false);
      }
    };

    loadStats();
    return () => { active = false; };
  }, []);

  if (loading) return <Loader />;
  if (error) return <div className="alert alert-danger">{error}</div>;
  if (!stats) return null;

  const { totals = { total: 0, pending: 0, resolved: 0, in_progress: 0 }, monthly = [], nearbyHotspots = [] } = stats || {};

  return (
    <div className="container-fluid px-0 animate__animated animate__fadeInUp">
      <div className="d-flex justify-content-between align-items-end mb-4 mesh-header p-4 shadow-sm" style={{ background: 'var(--theme-surface)', border: '1px solid var(--theme-border)' }}>
        <div className="position-relative z-1">
          <h2 className="fw-bolder mb-1 text-gradient-primary">{t('my_dashboard')}</h2>
          <p className="text-muted mb-0">{t('dashboard_desc')}</p>
        </div>
      </div>
      
      <div className="row g-4 mb-4">
        <StatCard title={t('total_complaints')} value={totals.total} icon="bi-file-earmark-text-fill" color="primary" delay="0.1s" />
        <StatCard title={t('pending')} value={totals.pending} icon="bi-hourglass-split" color="warning" delay="0.2s" />
        <StatCard title={t('resolved')} value={totals.resolved} icon="bi-check-circle-fill" color="success" delay="0.3s" />
        <StatCard title={t('nearby_threats')} value={nearbyHotspots.length} icon="bi-shield-exclamation" color="danger" delay="0.4s" />
      </div>

      <div className="row g-4">
        <div className="col-lg-8">
          <div className="card shadow-sm border-0 rounded-4 p-4 mb-4 animate__animated animate__fadeInUp glass-card hover-lift-premium" style={{animationDelay: '0.5s'}}>
            <div className="d-flex justify-content-between align-items-center mb-4">
              <h6 className="fw-bold m-0">{t('my_reporting_history')}</h6>
              <Link to="/citizen/report" className="btn btn-sm btn-primary rounded-pill px-3">{t('new_report')}</Link>
            </div>
            <div style={{ height: '280px', width: '100%' }}>
              <ResponsiveContainer>
                <AreaChart data={monthly} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorCount" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8}/>
                      <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12, fontWeight: 500}} dy={10} />
                  <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12, fontWeight: 500}} dx={-10} />
                  <Tooltip 
                    cursor={{ stroke: '#cbd5e1', strokeWidth: 2, strokeDasharray: '3 3' }} 
                    contentStyle={{ backgroundColor: '#ffffff', color: '#0f172a', borderRadius: '12px', border: 'none', boxShadow: '0 10px 25px rgba(0,0,0,0.1)', padding: '12px 16px', fontWeight: 'bold' }} 
                    itemStyle={{ color: '#2563eb' }}
                  />
                  <Area type="monotone" dataKey="count" stroke="#2563eb" strokeWidth={4} fillOpacity={1} fill="url(#colorCount)" animationDuration={2000} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="card shadow-sm border-0 rounded-4 p-4 animate__animated animate__fadeInUp glass-card hover-lift-premium" style={{animationDelay: '0.6s'}}>
            <h6 className="fw-bold mb-3"><i className="bi bi-telephone-fill text-danger me-2"></i>{t('emergency_helplines', { defaultValue: 'Emergency Helplines & Contacts' })}</h6>
            <div className="row g-3">
              <div className="col-md-4">
                <a href="tel:104" className="btn btn-light d-flex flex-column align-items-center justify-content-center p-3 rounded-3 text-decoration-none border w-100 h-100 shadow-sm hover-lift">
                  <div className="bg-primary bg-opacity-10 text-primary rounded-circle p-3 mb-2">
                    <i className="bi bi-heart-pulse-fill fs-3"></i>
                  </div>
                  <h6 className="mb-1 fw-bold text-dark">Health Dept</h6>
                  <span className="badge bg-primary rounded-pill mb-2">104</span>
                  <small className="text-muted text-center" style={{ fontSize: '0.75rem' }}>Medical Advice</small>
                </a>
              </div>
              <div className="col-md-4">
                <a href="tel:108" className="btn btn-light d-flex flex-column align-items-center justify-content-center p-3 rounded-3 text-decoration-none border w-100 h-100 shadow-sm hover-lift">
                  <div className="bg-danger bg-opacity-10 text-danger rounded-circle p-3 mb-2">
                    <i className="bi bi-truck-front-fill fs-3"></i>
                  </div>
                  <h6 className="mb-1 fw-bold text-dark">Ambulance</h6>
                  <span className="badge bg-danger rounded-pill mb-2">108</span>
                  <small className="text-muted text-center" style={{ fontSize: '0.75rem' }}>24/7 Emergency</small>
                </a>
              </div>
              <div className="col-md-4">
                <a href="tel:1913" className="btn btn-light d-flex flex-column align-items-center justify-content-center p-3 rounded-3 text-decoration-none border w-100 h-100 shadow-sm hover-lift">
                  <div className="bg-success bg-opacity-10 text-success rounded-circle p-3 mb-2">
                    <i className="bi bi-shield-fill-exclamation fs-3"></i>
                  </div>
                  <h6 className="mb-1 fw-bold text-dark">Vector Control</h6>
                  <span className="badge bg-success rounded-pill mb-2">1913</span>
                  <small className="text-muted text-center" style={{ fontSize: '0.75rem' }}>Report Infestations</small>
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="col-lg-4">
          <div className="card shadow-sm border-0 rounded-4 p-4 mb-4 animate__animated animate__fadeInRight position-relative overflow-hidden text-white bg-gradient-teal" style={{animationDelay: '0.6s'}}>
            <div className="position-absolute top-0 end-0 p-3 text-white animate__animated animate__pulse animate__infinite animate__slower" style={{ transform: 'scale(1.5) translate(15%, -15%)', opacity: 0.15 }}>
              <i className="bi bi-cloud-lightning-rain-fill" style={{ fontSize: '5rem' }}></i>
            </div>
            <h6 className="fw-bold mb-4 text-white position-relative z-1 d-flex align-items-start">
              <i className="bi bi-cpu-fill me-2 fs-5 text-white animate__animated animate__flash animate__infinite animate__slower" style={{ flexShrink: 0 }}></i>
              <span style={{ lineHeight: '1.3' }}>{t('ai_weather_index', { defaultValue: 'AI Weather & Risk Index' })}</span>
            </h6>
            
            <div className="d-flex justify-content-between align-items-center mb-4 position-relative z-1">
              <div>
                <h3 className="fw-bold mb-0 text-white">82%</h3>
                <small className="opacity-75 text-white text-uppercase fw-bold" style={{ letterSpacing: '1px', fontSize: '0.7rem' }}>Humidity</small>
              </div>
              <div className="text-end">
                <h3 className="fw-bold mb-0 text-white">29°C</h3>
                <small className="opacity-75 text-white text-uppercase fw-bold" style={{ letterSpacing: '1px', fontSize: '0.7rem' }}>Temp</small>
              </div>
            </div>

            <div className="p-3 rounded-4 position-relative z-1" style={{ background: 'rgba(255, 255, 255, 0.15)', backdropFilter: 'blur(10px)', border: '1px solid rgba(255,255,255,0.2)' }}>
              <div className="d-flex align-items-start mb-2">
                <div className="spinner-grow spinner-grow-sm text-warning me-2 mt-1" role="status" style={{ flexShrink: 0 }}></div>
                <span className="fw-bold text-warning text-uppercase lh-sm" style={{ letterSpacing: '0.5px', fontSize: '0.85rem' }}>High Breeding Probability</span>
              </div>
              <small className="opacity-100 text-white d-block" style={{ lineHeight: '1.5', fontSize: '0.8rem' }}>Recent rains combined with high humidity have created optimal mosquito breeding conditions in your sector today. Please clear any stagnant water.</small>
            </div>
          </div>

          <div className="card shadow-sm border-0 rounded-4 p-4 animate__animated animate__fadeInRight glass-card hover-lift-premium" style={{animationDelay: '0.7s'}}>
            <h6 className="fw-bold mb-3"><i className="bi bi-radar text-danger me-2"></i>{t('threat_radar')}</h6>
            {nearbyHotspots.length === 0 ? (
              <div className="text-center text-success py-3">
                <i className="bi bi-shield-check fs-1"></i>
                <p className="mb-0 mt-2 fw-semibold">{t('area_safe')}</p>
              </div>
            ) : (
              <div className="d-flex flex-column gap-2">
                {nearbyHotspots.map((h) => (
                  <div key={h.id} className="d-flex align-items-center p-2 rounded" style={{ backgroundColor: 'rgba(220, 38, 38, 0.05)' }}>
                    <i className="bi bi-exclamation-circle-fill text-danger me-3 fs-5"></i>
                    <div>
                      <h6 className="mb-0 fw-semibold">{h.ward_name}</h6>
                      <small className="text-danger fw-bold">{t('risk_level')} {h.risk_level.toUpperCase()}</small>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
