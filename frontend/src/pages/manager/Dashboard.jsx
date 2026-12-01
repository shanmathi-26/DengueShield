import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import api from '../../api/axios';
import StatCard from '../../components/StatCard';
import Loader from '../../components/Loader';
import { Link } from 'react-router-dom';
import Modal from '../../components/Modal';

export default function ManagerDashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [recentComplaints, setRecentComplaints] = useState([]);
  const [officers, setOfficers] = useState([]);
  const [districts, setDistricts] = useState([]);
  const [showCoverageModal, setShowCoverageModal] = useState(false);
  const { t } = useTranslation();

  useEffect(() => {
    let active = true;

    const loadData = async () => {
      try {
        const statsRes = await api.get('/dashboard/manager');
        const complaintsRes = await api.get('/complaints?status=pending');
        const officersRes = await api.get('/users?role=officer');
        const districtsRes = await api.get('/wards/districts');
        
        if (active) {
          setStats(statsRes.data.totals);
          setRecentComplaints(complaintsRes.data.complaints.slice(0, 5));
          setOfficers(officersRes.data.users || []);
          setDistricts(districtsRes.data.districts || []);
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
          <h2 className="fw-bolder mb-1 text-gradient-primary">Manager Command Center</h2>
          <p className="text-muted mb-0">Receive citizen reports, oversee field assignments, and track case progress.</p>
        </div>
        <div className="text-end position-relative z-1">
          <small className="text-muted d-block">MANAGEMENT PORTAL</small>
          <span className="badge bg-success rounded-pill"><i className="bi bi-shield-check me-1"></i>Active Monitoring</span>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="row g-4 mb-4">
        <StatCard title="Pending Assignment" value={stats.pending} icon="bi-hourglass-split" color="danger" delay="0.1s" />
        <StatCard title="Assigned to Officers" value={stats.assigned} icon="bi-person-badge" color="primary" delay="0.2s" />
        <StatCard title="In Progress" value={stats.in_progress} icon="bi-tools" color="warning" delay="0.3s" />
        <StatCard title="Resolved Cases" value={stats.resolved} icon="bi-check-circle-fill" color="success" delay="0.4s" />
      </div>

      <div className="row g-4">
        {/* Pending Action Items */}
        <div className="col-lg-8">
          <div className="card shadow-sm border-0 rounded-4 p-4 mb-4 glass-card hover-lift-premium">
            <div className="d-flex justify-content-between align-items-center mb-4">
              <h5 className="fw-bold m-0 text-gradient-primary">Pending Citizen Reports</h5>
              <Link to="/manager/complaints" className="btn btn-sm btn-primary rounded-pill px-3">View All Pending</Link>
            </div>

            {recentComplaints.length === 0 ? (
              <div className="text-center py-5 text-muted">
                <i className="bi bi-check-circle-fill text-success fs-1 mb-2 d-block"></i>
                No pending complaints! All complaints assigned to officers.
              </div>
            ) : (
              <div className="table-responsive">
                <table className="table table-hover align-middle">
                  <thead>
                    <tr>
                      <th>Citizen</th>
                      <th>Type</th>
                      <th>District / Ward</th>
                      <th>Priority</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recentComplaints.map((c) => (
                      <tr key={c.id}>
                        <td>
                          <div className="fw-semibold">{c.citizen_name || 'Anonymous'}</div>
                          <small className="text-muted">Report #{c.id}</small>
                        </td>
                        <td className="text-capitalize">{c.type.replace('_', ' ')}</td>
                        <td>
                          <div>{c.ward_name || 'Unassigned Ward'}</div>
                          <small className="text-muted text-uppercase">{c.district_name || 'No District'}</small>
                        </td>
                        <td>
                          <span className={`badge bg-${c.priority === 'high' ? 'danger' : c.priority === 'medium' ? 'warning' : 'secondary'} rounded-pill`}>
                            {c.priority}
                          </span>
                        </td>
                        <td>
                          <Link to="/manager/complaints" className="btn btn-sm btn-outline-primary rounded-pill px-3">
                            Assign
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

        {/* Info / Quick Links Column */}
        <div className="col-lg-4">
          <div className="card shadow-sm border-0 rounded-4 p-4 mb-4 glass-card hover-lift-premium">
            <h5 className="fw-bold mb-3">District Officer Coverage</h5>
            <p className="text-muted small">The system operates with 1 designated officer per district. Ensure cases are routed to the proper district coverage officer.</p>
            <div className="list-group list-group-flush mt-3">
              {districts.slice(0, 3).map((d) => {
                const assigned = officers.find((o) => o.district_id === d.id);
                return (
                  <div className="list-group-item bg-transparent px-0 border-light d-flex justify-content-between align-items-center" key={d.id}>
                    <div>
                      <div className="fw-bold">{d.name}</div>
                      <small className="text-muted">{assigned ? assigned.name : 'Unassigned'}</small>
                    </div>
                    <span className="badge bg-primary rounded-pill">ID: {d.id}</span>
                  </div>
                );
              })}
            </div>
            {districts.length > 3 && (
              <div className="mt-3 text-center">
                <button 
                  className="btn btn-sm btn-outline-brand rounded-pill px-3 fw-bold"
                  onClick={() => setShowCoverageModal(true)}
                >
                  View All Coverage Officers
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Coverage Modal popup */}
      {showCoverageModal && (
        <Modal show={showCoverageModal} title="All District Officer Coverage" onClose={() => setShowCoverageModal(false)}>
          <div className="table-responsive" style={{ maxHeight: '400px' }}>
            <table className="table table-hover align-middle mb-0">
              <thead>
                <tr>
                  <th>District Name</th>
                  <th>Designated Officer</th>
                  <th>District ID</th>
                </tr>
              </thead>
              <tbody>
                {districts.map((d) => {
                  const assigned = officers.find((o) => o.district_id === d.id);
                  return (
                    <tr key={d.id}>
                      <td className="fw-bold">{d.name}</td>
                      <td>
                        {assigned ? (
                          <div>
                            <span className="fw-semibold">{assigned.name}</span>
                            <small className="d-block text-muted" style={{ fontSize: '0.75rem' }}>OFF-{String(assigned.id).padStart(3, '0')}</small>
                          </div>
                        ) : (
                          <span className="text-muted italic">Unassigned</span>
                        )}
                      </td>
                      <td>
                        <span className="badge bg-light text-dark border">ID: {d.id}</span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </Modal>
      )}
    </div>
  );
}
