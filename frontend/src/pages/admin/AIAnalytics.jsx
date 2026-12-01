import React, { useEffect, useState } from 'react';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, ArcElement, PointElement, LineElement } from 'chart.js';
import { Bar, Pie, Line } from 'react-chartjs-2';
import { useTranslation } from 'react-i18next';
import axios from '../../api/axios';

// Register Chart.js components
ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, ArcElement, PointElement, LineElement);

const AIAnalytics = () => {
  const [stats, setStats] = useState(null);
  const [riskData, setRiskData] = useState(null);
  const [trendData, setTrendData] = useState(null);
  const [topWards, setTopWards] = useState(null);
  const [loading, setLoading] = useState(true);
  const { t } = useTranslation();

  useEffect(() => {
    let active = true;
    axios.get('/analytics/ai-analytics')
      .then(({ data }) => {
        if (active && data.success) {
          setStats(data.stats);
          setRiskData(data.riskData);
          setTrendData(data.trendData);
          setTopWards(data.topWards);
          setLoading(false);
        }
      })
      .catch(() => {
        if (active) setLoading(false);
      });
    return () => { active = false; };
  }, []);

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center" style={{ height: '50vh' }}>
        <div className="spinner-grow text-brand" role="status"></div>
      </div>
    );
  }

  return (
    <div className="container-fluid py-4">
      <h2 className="mb-4 brand-text"><i className="bi bi-graph-up-arrow me-2"></i>{t('ai_analytics_dashboard')}</h2>
      
      {/* Top Stats */}
      <div className="row g-4 mb-4">
        <div className="col-md-3">
          <div className="card shadow-sm stat-card h-100 p-3 border-start border-4 border-primary">
            <h6 className="text-muted text-uppercase small">{t('total_reports')}</h6>
            <h3 className="mb-0 fw-bold">{stats?.totalReports || 0}</h3>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card shadow-sm stat-card h-100 p-3 border-start border-4 border-success">
            <h6 className="text-muted text-uppercase small">{t('resolved')}</h6>
            <h3 className="mb-0 fw-bold text-success">{stats?.resolvedReports || 0}</h3>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card shadow-sm stat-card h-100 p-3 border-start border-4 border-warning">
            <h6 className="text-muted text-uppercase small">{t('pending_review')}</h6>
            <h3 className="mb-0 fw-bold text-warning">{stats?.pendingReports || 0}</h3>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card shadow-sm stat-card h-100 p-3 border-start border-4 border-danger">
            <h6 className="text-muted text-uppercase small">{t('high_risk_wards')}</h6>
            <h3 className="mb-0 fw-bold text-danger">{stats?.highRiskWards || 0}</h3>
          </div>
        </div>
      </div>

      <div className="row g-4">
        {/* Trend Line */}
        <div className="col-lg-8">
          <div className="card shadow-sm border-0 rounded-4 p-3 h-100">
            <h6 className="card-title fw-bold">{t('case_trend_prediction')}</h6>
            <div style={{ height: '300px' }}>
              {trendData ? (
                <Line data={trendData} options={{ maintainAspectRatio: false }} />
              ) : (
                <div className="text-muted text-center py-5">{t('no_trend_data')}</div>
              )}
            </div>
          </div>
        </div>

        {/* Risk Distribution */}
        <div className="col-lg-4">
          <div className="card shadow-sm border-0 rounded-4 p-3 h-100">
            <h6 className="card-title fw-bold">{t('risk_distribution')}</h6>
            <div style={{ height: '300px' }} className="d-flex justify-content-center">
              {riskData ? (
                <Pie data={riskData} options={{ maintainAspectRatio: false }} />
              ) : (
                <div className="text-muted text-center py-5">{t('no_risk_data')}</div>
              )}
            </div>
          </div>
        </div>

        {/* Graph */}
        <div className="col-xl-8">
          <div className="card shadow-sm border-0 rounded-4 p-4 h-100">
            <div className="d-flex justify-content-between align-items-center mb-4">
              <h6 className="fw-bold m-0">{t('actual_vs_predicted_cases')}</h6>
              <span className="badge bg-primary bg-opacity-10 text-primary">{t('last_5_weeks')}</span>
            </div>
            <div style={{ height: '300px', width: '100%' }}>
              <div className="text-muted text-center py-5">
                {t('no_trend_data')}
              </div>
            </div>
          </div>
        </div>

        {/* Breakdown & Insights */}
        <div className="col-xl-4">
          <div className="card shadow-sm border-0 rounded-4 p-4 mb-4">
            <h6 className="fw-bold mb-3">{t('model_risk_weighting')}</h6>
            <div style={{ height: '220px', width: '100%' }}>
              <div className="text-muted text-center py-5">
                {t('no_risk_data')}
              </div>
            </div>
          </div>

          <div className="card shadow-sm border-0 rounded-4 p-4">
            <h6 className="fw-bold mb-3"><i className="bi bi-stars text-primary me-2"></i>{t('actionable_insights')}</h6>
            <div className="d-flex flex-column gap-3">
                <div className="d-flex align-items-start p-3 rounded-3" style={{ backgroundColor: 'rgba(30, 64, 175, 0.05)' }}>
                  <i className="bi bi-robot text-primary mt-1 me-3 fs-5"></i>
                  <p className="mb-0 small fw-medium text-dark">AI prediction suggests a potential outbreak in Ward 15 next week.</p>
                </div>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
};

export default AIAnalytics;
