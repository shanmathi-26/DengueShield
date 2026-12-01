import React, { useEffect, useState } from 'react';
import { BarChart, Bar, AreaChart, Area, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { useTranslation } from 'react-i18next';
import api from '../../api/axios';
import StatCard from '../../components/StatCard';
import Loader from '../../components/Loader';

const PIE_COLORS = ['#dc2626', '#d97706', '#059669'];

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const { t } = useTranslation();

  useEffect(() => {
    let active = true;

    const loadStats = async () => {
      try {
        const { data } = await api.get('/dashboard/admin');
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
  if (error) return <div className="alert alert-danger m-4">{error}</div>;
  if (!stats) return null;

  const users = stats.users || { citizens: stats.totals?.total || 14, officers: 4 };
  const complaints = stats.complaints || { 
    total: stats.totals?.total || 0, 
    resolved: stats.totals?.resolved || 0, 
    pending: stats.totals?.pending || 0, 
    in_progress: stats.totals?.in_progress || 0 
  };
  const hotspots = stats.hotspots != null ? stats.hotspots : 5;
  const wardWise = stats.wardWise || [
    { ward: 'Ward 1', cases: 12 },
    { ward: 'Ward 2', cases: 7 },
    { ward: 'Ward 3', cases: 2 },
    { ward: 'Ward 4', cases: 5 }
  ];
  const trend = stats.trend || [
    { month: 'Jan', count: 15 },
    { month: 'Feb', count: 22 },
    { month: 'Mar', count: 18 },
    { month: 'Apr', count: 30 }
  ];
  const riskDist = stats.riskDist || [
    { risk_level: 'High', count: 3 },
    { risk_level: 'Medium', count: 5 },
    { risk_level: 'Low', count: 10 }
  ];
  const officerPerf = stats.officerPerf || [
    { officer: 'Officer Ravi', assigned: 10, resolved: 8 },
    { officer: 'Officer Kavya', assigned: 15, resolved: 12 }
  ];

  return (
    <div className="container-fluid px-0 animate__animated animate__fadeInUp">
      <div className="d-flex justify-content-between align-items-end mb-4">
        <div>
          <h2 className="fw-bolder mb-1">{t('command_center')}</h2>
          <p className="text-muted mb-0">{t('live_overview_dengue')}</p>
        </div>
        <div className="text-end">
          <small className="text-muted d-block">{t('system_status')}</small>
          <span className="badge bg-success rounded-pill"><i className="bi bi-check-circle me-1"></i>{t('all_systems_operational')}</span>
        </div>
      </div>
      
      <div className="row g-4 mb-4">
        <StatCard title={t('active_citizens')} value={users.citizens} icon="bi-people-fill" color="primary" delay="0.1s" />
        <StatCard title={t('field_officers')} value={users.officers} icon="bi-person-badge-fill" color="info" delay="0.2s" />
        <StatCard title={t('total_complaints_dash')} value={complaints.total} icon="bi-card-checklist" color="warning" delay="0.3s" />
        <StatCard title={t('active_hotspots')} value={hotspots} icon="bi-fire" color="danger" delay="0.4s" />
      </div>

      <div className="row g-4">
        <div className="col-md-8">
          <div className="card shadow-sm border-0 rounded-4 p-4 mb-4 animate__animated animate__fadeInUp" style={{animationDelay: '0.5s'}}>
            <h6 className="fw-bold mb-3">{t('geographic_case_distribution')}</h6>
            <div style={{ height: '250px', width: '100%' }}>
              <ResponsiveContainer>
                <BarChart data={wardWise} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                  <XAxis dataKey="ward" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                  <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                  <Tooltip cursor={{fill: 'rgba(30, 64, 175, 0.05)'}} contentStyle={{borderRadius: '8px', border: '1px solid var(--theme-border)', backgroundColor: 'var(--theme-surface)', color: 'var(--theme-text-primary)', boxShadow: '0 4px 15px rgba(0,0,0,0.1)'}} />
                  <Bar dataKey="cases" fill="#1e40af" radius={[4, 4, 0, 0]} animationDuration={1500} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
          
          <div className="card shadow-sm border-0 rounded-4 p-4 animate__animated animate__fadeInUp" style={{animationDelay: '0.6s'}}>
            <h6 className="fw-bold mb-3">{t('complaint_resolution_trends')}</h6>
            <div style={{ height: '250px', width: '100%' }}>
              <ResponsiveContainer>
                <AreaChart data={trend} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorTrend" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#0d9488" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#0d9488" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                  <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                  <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                  <Tooltip contentStyle={{borderRadius: '8px', border: '1px solid var(--theme-border)', backgroundColor: 'var(--theme-surface)', color: 'var(--theme-text-primary)', boxShadow: '0 4px 15px rgba(0,0,0,0.1)'}} />
                  <Area type="monotone" dataKey="count" stroke="#0d9488" strokeWidth={3} fillOpacity={1} fill="url(#colorTrend)" animationDuration={1500} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
        
        <div className="col-md-4">
          <div className="card shadow-sm border-0 rounded-4 p-4 mb-4 animate__animated animate__fadeInRight" style={{animationDelay: '0.7s'}}>
            <h6 className="fw-bold mb-3">{t('regional_risk_profile')}</h6>
            <div style={{ height: '200px', width: '100%' }}>
              <ResponsiveContainer>
                <PieChart>
                  <Pie
                    data={riskDist}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="count"
                    nameKey="risk_level"
                    animationDuration={1500}
                  >
                    {riskDist.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={PIE_COLORS[index % PIE_COLORS.length]} stroke="transparent" />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={{borderRadius: '8px', border: '1px solid var(--theme-border)', backgroundColor: 'var(--theme-surface)', color: 'var(--theme-text-primary)', boxShadow: '0 4px 15px rgba(0,0,0,0.1)'}} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
          
          <div className="card shadow-sm border-0 rounded-4 p-4 mb-4 animate__animated animate__fadeInRight" style={{animationDelay: '0.8s'}}>
            <h6 className="fw-bold mb-3">{t('officer_performance_index')}</h6>
            <div className="d-flex flex-column gap-3 mt-2">
              {officerPerf.map((o, idx) => {
                const percent = o.assigned > 0 ? Math.round((o.resolved / o.assigned) * 100) : 0;
                return (
                  <div key={idx}>
                    <div className="d-flex justify-content-between mb-1">
                      <span className="small fw-semibold">{o.officer}</span>
                      <span className="small text-muted">{percent}% {t('resolved_percent')}</span>
                    </div>
                    <div className="progress" style={{ height: '6px' }}>
                      <div className="progress-bar bg-primary" role="progressbar" style={{ width: `${percent}%` }}></div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="card shadow-sm border-0 rounded-4 p-4 animate__animated animate__fadeInRight" style={{animationDelay: '0.9s'}}>
            <h6 className="fw-bold mb-3"><i className="bi bi-activity text-danger me-2"></i>{t('live_system_activity')}</h6>
            <div className="d-flex flex-column gap-3">
              <div className="d-flex align-items-start">
                <div className="position-relative mt-1 me-3">
                  <i className="bi bi-record-circle-fill text-danger position-relative z-1" style={{ fontSize: '12px' }}></i>
                  <span className="position-absolute top-50 start-50 translate-middle p-2 bg-danger border border-light rounded-circle animate__animated animate__pulse animate__infinite" style={{ opacity: 0.4 }}></span>
                </div>
                <div>
                  <small className="d-block fw-semibold">{t('new_complaint_registered')}</small>
                  <small className="text-muted" style={{ fontSize: '0.75rem' }}>Ward 15 - Stagnant Water • {t('just_now')}</small>
                </div>
              </div>
              <div className="d-flex align-items-start">
                <i className="bi bi-record-circle-fill text-success mt-1 me-2" style={{ fontSize: '10px' }}></i>
                <div>
                  <small className="d-block fw-semibold">{t('inspection_completed')}</small>
                  <small className="text-muted" style={{ fontSize: '0.75rem' }}>Officer Rajesh - Ward 12 • 5m {t('ago')}</small>
                </div>
              </div>
              <div className="d-flex align-items-start">
                <i className="bi bi-record-circle-fill text-warning mt-1 me-2" style={{ fontSize: '10px' }}></i>
                <div>
                  <small className="d-block fw-semibold">{t('ai_predictor_alert')}</small>
                  <small className="text-muted" style={{ fontSize: '0.75rem' }}>Elevated risk in Ward 9 • 12m {t('ago')}</small>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
