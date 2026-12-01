import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import api from '../../api/axios';
import StatCard from '../../components/StatCard';
import Loader from '../../components/Loader';
import { Link } from 'react-router-dom';

export default function EmployeeDashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [activeTasks, setActiveTasks] = useState([]);
  const { t } = useTranslation();

  useEffect(() => {
    let active = true;

    const loadData = async () => {
      try {
        const statsRes = await api.get('/dashboard/employee');
        const tasksRes = await api.get('/complaints/employee');
        
        if (active) {
          setStats(statsRes.data.totals);
          setActiveTasks(tasksRes.data.complaints.filter(c => c.status === 'in_progress').slice(0, 5));
        }
      } catch (err) {
        if (active) setError(err.response?.data?.message || 'Unable to load dashboard data.');
      } finally {
        if (active) setLoading(false);
      }
    };

    loadData();
    return () => { active = false; };
  }, []);

  if (loading) return <Loader />;
  if (error) return <div className="alert alert-danger">{error}</div>;
  if (!stats) return null;

  return (
    <div className="container-fluid px-0 animate__animated animate__fadeInUp">
      {/* Header */}
      <div className="d-flex justify-content-between align-items-end mb-4 mesh-header p-4 shadow-sm" style={{ background: 'var(--theme-surface)', border: '1px solid var(--theme-border)', borderRadius: '20px' }}>
        <div className="position-relative z-1">
          <h2 className="fw-bolder mb-1 text-gradient-primary">Field Operations Console</h2>
          <p className="text-muted mb-0">View assigned tasks, inspect breeding locations, and submit resolution reports.</p>
        </div>
        <div className="text-end position-relative z-1">
          <small className="text-muted d-block">FIELD STAFF</small>
          <span className="badge bg-success rounded-pill"><i className="bi bi-circle-fill me-1" style={{ fontSize: '0.5rem', verticalAlign: 'middle' }}></i> Online & Active</span>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="row g-4 mb-4">
        <StatCard title="Active Tasks" value={stats.in_progress} icon="bi-exclamation-octagon" color="warning" delay="0.1s" />
        <StatCard title="Reports Under Review" value={stats.under_review} icon="bi-clock-history" color="info" delay="0.2s" />
        <StatCard title="Completed Tasks" value={stats.resolved} icon="bi-check-circle-fill" color="success" delay="0.3s" />
        <StatCard title="Total Tasks" value={stats.total} icon="bi-list-task" color="primary" delay="0.4s" />
      </div>

      <div className="row g-4">
        {/* Active Tasks Table */}
        <div className="col-lg-8">
          <div className="card shadow-sm border-0 rounded-4 p-4 mb-4 glass-card hover-lift-premium">
            <div className="d-flex justify-content-between align-items-center mb-4">
              <h5 className="fw-bold m-0 text-gradient-primary">My Active Task List</h5>
              <Link to="/employee/assigned" className="btn btn-sm btn-primary rounded-pill px-3">View All Tasks</Link>
            </div>

            {activeTasks.length === 0 ? (
              <div className="text-center py-5 text-muted">
                <i className="bi bi-emoji-smile text-success fs-1 mb-2 d-block"></i>
                Awesome! No active tasks assigned to you right now.
              </div>
            ) : (
              <div className="table-responsive">
                <table className="table table-hover align-middle mb-0">
                  <thead>
                    <tr>
                      <th>Complaint Type</th>
                      <th>Location Address</th>
                      <th>Priority</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {activeTasks.map((t) => (
                      <tr key={t.id}>
                        <td>
                          <div className="fw-bold text-capitalize">{t.type.replace('_', ' ')}</div>
                          <small className="text-muted">Task #{t.id}</small>
                        </td>
                        <td>{t.address || 'GPS Coordinates'}</td>
                        <td>
                          <span className={`badge bg-${t.priority === 'high' ? 'danger' : t.priority === 'medium' ? 'warning' : 'secondary'} rounded-pill`}>
                            {t.priority}
                          </span>
                        </td>
                        <td>
                          <Link to={`/employee/resolve/${t.id}`} className="btn btn-sm btn-brand rounded-pill px-3">
                            Resolve
                          </Link>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>

        {/* Informative Help Guide Card */}
        <div className="col-lg-4">
          <div className="card shadow-sm border-0 rounded-4 p-4 mb-4 glass-card hover-lift-premium">
            <h5 className="fw-bold mb-3">Field Protocols</h5>
            <div className="d-flex gap-3 mb-3">
              <div className="text-warning"><i className="bi bi-shield-fill-check fs-3"></i></div>
              <div>
                <h6 className="fw-bold mb-1">Safety First</h6>
                <p className="text-muted small mb-0">Always wear designated safety gear when applying chemical sprays or dealing with stagnant water bodies.</p>
              </div>
            </div>
            <div className="d-flex gap-3 mb-3">
              <div className="text-success"><i className="bi bi-camera-fill fs-3"></i></div>
              <div>
                <h6 className="fw-bold mb-1">Upload Clear Proof</h6>
                <p className="text-muted small mb-0">Take high-quality photos after completing your fogging or larvicide application for officer approval.</p>
              </div>
            </div>
            <div className="d-flex gap-3">
              <div className="text-info"><i className="bi bi-chat-left-text-fill fs-3"></i></div>
              <div>
                <h6 className="fw-bold mb-1">Accurate Reporting</h6>
                <p className="text-muted small mb-0">List clear details on breeding evidence found and action taken in the final resolution form.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
