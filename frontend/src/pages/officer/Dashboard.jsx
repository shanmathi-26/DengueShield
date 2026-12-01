import React, { useEffect, useState } from 'react';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import api from '../../api/axios';
import StatCard from '../../components/StatCard';
import Loader from '../../components/Loader';

const PRIORITY_COLORS = ['#dc2626', '#d97706', '#059669'];

export default function OfficerDashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const { t } = useTranslation();

  useEffect(() => {
    let active = true;

    const loadStats = async () => {
      try {
        const { data } = await api.get('/dashboard/officer');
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

  const totals = stats.totals || {};
  const todayVisits = stats.todayVisits ?? 0;
  const priorityDist = Array.isArray(stats.priorityDist) ? stats.priorityDist : [];
  
  // Map data to Recharts format
  const chartData = priorityDist.map(p => ({
    name: p.priority || 'Unknown',
    value: Number(p.count) || 0
  }));

  return (
    <div className="container-fluid px-0 animate__animated animate__fadeInUp">
      <div className="d-flex justify-content-between align-items-end mb-4">
        <div>
          <h2 className="fw-bolder mb-1">{t('field_operations')}</h2>
          <p className="text-muted mb-0">{t('mission_control_desc')}</p>
        </div>
      </div>
      
      <div className="row g-4 mb-4">
        <StatCard title={t('assigned_tasks')} value={totals.assigned} icon="bi-list-task" color="primary" />
        <StatCard title={t('completed')} value={totals.completed} icon="bi-check-circle-fill" color="success" />
        <StatCard title={t('high_priority')} value={totals.high_priority} icon="bi-exclamation-triangle-fill" color="danger" />
        <StatCard title={t('todays_visits')} value={todayVisits} icon="bi-person-walking" color="info" />
      </div>

      <div className="row g-4">
        <div className="col-md-4">
          <div className="card shadow-sm border-0 rounded-4 p-4 h-100">
            <h6 className="fw-bold mb-4">{t('priority_distribution')}</h6>
            <div style={{ height: '220px', width: '100%' }}>
              {priorityDist.length > 0 ? (
                <ResponsiveContainer>
                  <PieChart>
                    <Pie
                      data={chartData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={80}
                      paddingAngle={5}
                      dataKey="value"
                      animationDuration={1500}
                    >
                      {chartData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={PRIORITY_COLORS[index % PRIORITY_COLORS.length]} stroke="transparent" />
                      ))}
                    </Pie>
                    <Tooltip contentStyle={{borderRadius: '8px', border: '1px solid var(--theme-border)', backgroundColor: 'var(--theme-surface)', color: 'var(--theme-text-primary)', boxShadow: '0 4px 15px rgba(0,0,0,0.1)'}} />
                  </PieChart>
                </ResponsiveContainer>
              ) : (
                <p className="text-muted text-center pt-5">{t('no_priority_data')}</p>
              )}
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card shadow border-0 rounded-4 p-4 h-100 bg-primary text-white position-relative overflow-hidden" style={{ background: 'linear-gradient(135deg, var(--brand-primary), #0d9488)' }}>
            <div className="position-absolute top-0 end-0 p-3">
              <span className="position-relative d-inline-flex">
                <span className="animate__animated animate__pulse animate__infinite position-absolute w-100 h-100 rounded-circle bg-danger opacity-75"></span>
                <span className="position-relative d-inline-flex rounded-circle bg-danger text-white p-2" style={{width: '12px', height: '12px'}}></span>
              </span>
            </div>
            <h6 className="fw-bold mb-3 text-white"><i className="bi bi-geo-alt-fill me-2"></i>{t('current_mission')}</h6>
            <div className="mt-2">
              <span className="badge bg-white text-danger mb-2 shadow-sm px-3 py-2 rounded-pill"><i className="bi bi-exclamation-triangle-fill me-1"></i> High Priority Dispatch</span>
              <h4 className="fw-bold text-white mb-2 mt-2">Ward 15 Inspection</h4>
              <p className="mb-4" style={{ opacity: 0.9 }}>Stagnant water reported near Main Street. Potential breeding site.</p>
              
              <Link to="/officer/assigned" className="btn btn-light w-100 fw-bold rounded-pill shadow">
                {t('view_task_details')} <i className="bi bi-arrow-right ms-2"></i>
              </Link>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card shadow-sm border-0 rounded-4 p-4 h-100">
            <h6 className="fw-bold mb-4">{t('quick_actions')}</h6>
            <div className="d-flex flex-column gap-3">
              <Link to="/officer/route-optimizer" className="btn btn-outline-primary d-flex align-items-center justify-content-between p-3 rounded-4" style={{borderWidth: '2px'}}>
                <span className="fw-semibold"><i className="bi bi-signpost-split-fill me-2 fs-5"></i>{t('route_optimizer')}</span>
                <i className="bi bi-chevron-right fw-bold"></i>
              </Link>
              <Link to="/officer/map" className="btn btn-outline-danger d-flex align-items-center justify-content-between p-3 rounded-4" style={{borderWidth: '2px'}}>
                <span className="fw-semibold"><i className="bi bi-fire me-2 fs-5"></i>{t('live_heatmap')}</span>
                <i className="bi bi-chevron-right fw-bold"></i>
              </Link>
              <Link to="/officer/ai-notifications" className="btn btn-outline-info d-flex align-items-center justify-content-between p-3 rounded-4" style={{borderWidth: '2px'}}>
                <span className="fw-semibold"><i className="bi bi-robot me-2 fs-5"></i>{t('ai_push_alerts')}</span>
                <i className="bi bi-chevron-right fw-bold"></i>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
