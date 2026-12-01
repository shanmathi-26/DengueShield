import React, { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import { useTranslation } from 'react-i18next';
import api from '../../api/axios';
import Loader from '../../components/Loader';
import SearchFilter from '../../components/SearchFilter';
import Modal from '../../components/Modal';

const STATUS_BADGE = {
  pending: 'secondary', 
  assigned: 'info', 
  in_progress: 'warning', 
  under_review: 'primary', 
  resolved: 'success', 
  rejected: 'danger'
};

const STATE_DISTRICTS = {
  'Tamil Nadu': [
    { id: '1', name: 'Riverside District' },
    { id: '2', name: 'Central Market District' }
  ],
  'Kerala': [
    { id: '3', name: 'Cochin District' },
    { id: '4', name: 'Trivandrum District' }
  ]
};

export default function ManagerComplaints() {
  const [complaints, setComplaints] = useState(null);
  const [officers, setOfficers] = useState([]);
  const [wards, setWards] = useState([]);
  const [districts, setDistricts] = useState([]);
  
  // Filters
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [stateFilter, setStateFilter] = useState('');
  const [districtFilter, setDistrictFilter] = useState('');
  const [wardFilter, setWardFilter] = useState('');

  // Routing Modal state
  const [assignTarget, setAssignTarget] = useState(null);
  const [selectedOfficerId, setSelectedOfficerId] = useState('');

  // Review Modal state
  const [activeReview, setActiveReview] = useState(null);
  const [rejectionComments, setRejectionComments] = useState('');
  const [showRejectForm, setShowRejectForm] = useState(false);

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);

  // Add Complaint Modal state
  const [showAddModal, setShowAddModal] = useState(false);
  const [citizens, setCitizens] = useState([]);
  const [newType, setNewType] = useState('mosquito_breeding');
  const [newDesc, setNewDesc] = useState('');
  const [newCitizenId, setNewCitizenId] = useState('');
  const [newState, setNewState] = useState('');
  const [newDistrict, setNewDistrict] = useState('');
  const [newWardId, setNewWardId] = useState('');
  const [newAddress, setNewAddress] = useState('');

  const { t } = useTranslation();

  const loadData = async () => {
    try {
      const complaintsRes = await api.get('/complaints');
      const officersRes = await api.get('/users?role=officer');
      const wardsRes = await api.get('/wards');
      const districtsRes = await api.get('/wards/districts');
      setComplaints(complaintsRes.data.complaints);
      setOfficers(officersRes.data.users);
      setWards(wardsRes.data.wards);
      setDistricts(districtsRes.data.districts || []);
    } catch (err) {
      toast.error('Failed to load complaints or system details.');
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  useEffect(() => {
    setCurrentPage(1);
  }, [search, statusFilter, stateFilter, districtFilter, wardFilter]);

  const handleAssign = async () => {
    if (!selectedOfficerId) {
      toast.error('Please select an officer to assign.');
      return;
    }
    try {
      await api.put(`/complaints/${assignTarget.id}/assign`, { officer_id: Number(selectedOfficerId) });
      toast.success('Complaint successfully routed to district officer!');
      setAssignTarget(null);
      setSelectedOfficerId('');
      loadData();
    } catch (err) {
      toast.error('Failed to assign officer.');
    }
  };

  const handleOpenReview = async (complaintId) => {
    try {
      const { data } = await api.get(`/complaints/${complaintId}`);
      setActiveReview(data);
    } catch (err) {
      toast.error('Failed to load resolution details.');
    }
  };

  const handleAddComplaint = async (e) => {
    e.preventDefault();
    if (!newDesc.trim()) {
      toast.error('Please enter a description');
      return;
    }
    if (!newCitizenId) {
      toast.error('Please select a citizen');
      return;
    }
    if (!newWardId) {
      toast.error('Please select a ward location');
      return;
    }
    try {
      await api.post('/complaints', {
        type: newType,
        description: newDesc,
        citizen_id: newCitizenId,
        ward_id: newWardId,
        address: newAddress
      });
      toast.success('Complaint logged successfully!');
      setShowAddModal(false);
      // Reset form
      setNewDesc('');
      setNewAddress('');
      setNewWardId('');
      setNewDistrict('');
      setNewState('');
      loadData();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to create complaint.');
    }
  };

  const handleApprove = async () => {
    try {
      await api.put(`/complaints/${activeReview.complaint.id}/approve-resolution`);
      toast.success('Case approved and successfully closed!');
      setActiveReview(null);
      loadData();
    } catch (err) {
      toast.error('Failed to approve resolution.');
    }
  };

  const handleReject = async () => {
    try {
      await api.put(`/complaints/${activeReview.complaint.id}/reject-resolution`, { comments: rejectionComments });
      toast.success('Resolution report rejected. Sent back to employee.');
      setActiveReview(null);
      setRejectionComments('');
      setShowRejectForm(false);
      loadData();
    } catch (err) {
      toast.error('Failed to reject resolution.');
    }
  };

  if (!complaints) return <Loader />;

  // Filter lists
  const filtered = (complaints || []).filter((c) => {
    const matchesSearch = (c.description || '').toLowerCase().includes(search.toLowerCase()) ||
                          (c.citizen_name || '').toLowerCase().includes(search.toLowerCase());
    const matchesStatus = !statusFilter || c.status === statusFilter;
    
    // Check state mapping: since database complaints belong to Tamil Nadu (since we seeded TN districts)
    const matchesState = !stateFilter || (stateFilter === 'Tamil Nadu');

    const matchesDistrict = !districtFilter || c.district_name === districtFilter;
    const matchesWard = !wardFilter || c.ward_name === wardFilter;

    return matchesSearch && matchesStatus && matchesState && matchesDistrict && matchesWard;
  });

  // Available districts based on selected state
  const availableDistricts = stateFilter === 'Kerala' ? [] : districts;

  // Filter wards dropdown based on selected district
  const filteredWards = districtFilter 
    ? wards.filter(w => {
        const d = districts.find(dist => dist.name === districtFilter);
        return d && String(w.district_id) === String(d.id);
      })
    : wards;

  return (
    <div className="container-fluid px-0 animate__animated animate__fadeIn">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h3 className="fw-bold mb-1">State Complaints Manager</h3>
          <p className="text-muted mb-0">Oversee district reports, assign officers, and approve completed resolutions.</p>
        </div>
        <span className="badge bg-danger rounded-pill px-3 py-2">
          {complaints.filter(c => c.status === 'pending' || c.status === 'under_review').length} Action Items
        </span>
      </div>

      {/* Unified Filter Box */}
      <div className="card shadow-sm border-0 rounded-4 p-4 mb-4 glass-card">
        <SearchFilter
          search={search}
          onSearchChange={setSearch}
          filters={[
            {
              label: 'State',
              value: stateFilter,
              onChange: (val) => {
                setStateFilter(val);
                setDistrictFilter('');
                setWardFilter('');
              },
              options: ['Tamil Nadu', 'Kerala']
            },
            {
              label: 'District',
              value: districtFilter,
              onChange: (val) => {
                setDistrictFilter(val);
                setWardFilter('');
              },
              options: availableDistricts.map(d => d.name)
            },
            {
              label: 'Ward',
              value: wardFilter,
              onChange: setWardFilter,
              options: filteredWards.map(w => w.name)
            },
            {
              label: 'Status',
              value: statusFilter,
              onChange: setStatusFilter,
              options: Object.keys(STATUS_BADGE)
            }
          ]}
        />
      </div>

      {/* Complaints List Table */}
      <div className="card shadow-sm border-0 rounded-4 overflow-hidden mb-4 glass-card">
        <div className="table-responsive">
          <table className="premium-table mb-0">
            <thead>
              <tr>
                <th>Citizen Details</th>
                <th>Complaint Type</th>
                <th>District</th>
                <th>Ward / Taluk</th>
                <th>Priority</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
             <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan="7" className="text-center py-5 text-muted">
                    No complaints match the filter criteria.
                  </td>
                </tr>
              ) : (
                filtered.slice((currentPage - 1) * 10, currentPage * 10).map((c) => {
                  const recommendedOfficer = officers.find(o => o.district_id === c.district_id);

                  return (
                    <tr key={c.id}>
                      <td>
                        <div className="d-flex align-items-center">
                          <div className="bg-danger bg-opacity-10 text-danger rounded-circle d-flex align-items-center justify-content-center me-3" style={{ width: '40px', height: '40px', fontWeight: 'bold' }}>
                            {(c.citizen_name || 'C').charAt(0).toUpperCase()}
                          </div>
                          <div>
                            <div className="fw-bold">{c.citizen_name || 'Citizen User'}</div>
                            <small className="text-muted text-uppercase" style={{ fontSize: '0.7rem' }}>ID: #{c.id}</small>
                          </div>
                        </div>
                      </td>
                      <td className="text-capitalize">{c.type.replace('_', ' ')}</td>
                      <td>{c.district_name || 'No District'}</td>
                      <td className="fw-semibold">{c.ward_name || 'Unassigned'}</td>
                      <td className={`risk-${c.priority}`}>{c.priority}</td>
                      <td>
                        <span className={`badge bg-${STATUS_BADGE[c.status]}`}>
                          {c.status.toUpperCase().replace('_', ' ')}
                        </span>
                      </td>
                      <td>
                        {c.status === 'pending' && (
                          <button 
                            className="btn btn-sm btn-brand px-3 rounded-pill fw-semibold animate__animated animate__pulse animate__infinite"
                            onClick={() => {
                              setAssignTarget(c);
                              if (recommendedOfficer) {
                                setSelectedOfficerId(recommendedOfficer.id);
                              }
                            }}
                          >
                            Route to Officer
                          </button>
                        )}
                        {c.status === 'under_review' && (
                          <button 
                            className="btn btn-sm btn-success px-3 rounded-pill fw-semibold"
                            onClick={() => handleOpenReview(c.id)}
                          >
                            Review Resolution
                          </button>
                        )}
                        {c.status === 'assigned' && <span className="text-muted small">Officer Assigned</span>}
                        {c.status === 'in_progress' && <span className="text-warning small">In Progress</span>}
                        {c.status === 'resolved' && <span className="text-success small"><i className="bi bi-check-circle-fill"></i> Closed</span>}
                        {c.status === 'rejected' && <span className="text-danger small">Rejected / Rerouting</span>}
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Route to Officer Modal */}
      {assignTarget && (
        <Modal 
          show={!!assignTarget} 
          title="Route Complaint to District Officer" 
          onClose={() => {
            setAssignTarget(null);
            setSelectedOfficerId('');
          }} 
          footer={
            <button className="btn btn-brand rounded-pill px-4" onClick={handleAssign}>Confirm Assignment</button>
          }
        >
          <div className="mb-3">
            <p className="mb-2"><strong>Complaint ID:</strong> #{assignTarget.id}</p>
            <p className="mb-2"><strong>Location Ward:</strong> {assignTarget.ward_name || 'Not Specified'}</p>
            <p className="mb-3"><strong>District:</strong> {assignTarget.district_name || 'Not Assigned'}</p>
            
            {/* System Recommendation Alert */}
            {officers.find(o => o.district_id === assignTarget.district_id) ? (
              <div className="alert alert-success border-0 rounded-3 mb-4 d-flex align-items-center gap-2">
                <i className="bi bi-info-circle-fill"></i>
                <span>
                  <strong>Recommendation:</strong> {officers.find(o => o.district_id === assignTarget.district_id).name} is the designated officer for <strong>{assignTarget.district_name}</strong>.
                </span>
              </div>
            ) : (
              <div className="alert alert-warning border-0 rounded-3 mb-4">
                No officer is currently assigned to this district in the system. Please select manually.
              </div>
            )}

            <label className="form-label fw-bold">Select District Officer</label>
            <select 
              className="form-select" 
              value={selectedOfficerId} 
              onChange={(e) => setSelectedOfficerId(e.target.value)}
            >
              <option value="">-- Choose Officer --</option>
              {officers.map((o) => (
                <option key={o.id} value={o.id}>
                  {o.name} {o.district_id ? `(${districts.find(d => String(d.id) === String(o.district_id))?.name || 'Unknown'})` : '(No District)'}
                </option>
              ))}
            </select>
          </div>
        </Modal>
      )}

      {/* Review Resolution Modal */}
      {activeReview && (
        <Modal 
          show={!!activeReview} 
          title="Review Case Resolution Report" 
          onClose={() => {
            setActiveReview(null);
            setShowRejectForm(false);
            setRejectionComments('');
          }} 
          footer={
            !showRejectForm ? (
              <div className="d-flex gap-2">
                <button className="btn btn-outline-danger rounded-pill px-4" onClick={() => setShowRejectForm(true)}>Reject</button>
                <button className="btn btn-success rounded-pill px-4" onClick={handleApprove}>Approve & Finish Case</button>
              </div>
            ) : (
              <div className="d-flex gap-2 w-100 justify-content-between">
                <button className="btn btn-light rounded-pill px-3" onClick={() => setShowRejectForm(false)}>Back</button>
                <button className="btn btn-danger rounded-pill px-4" onClick={handleReject}>Confirm Rejection</button>
              </div>
            )
          }
        >
          <div className="mb-3">
            <div className="card bg-light border-0 rounded-3 p-3 mb-3">
              <h6 className="fw-bold text-primary mb-2">Original Complaint Details</h6>
              <p className="mb-1"><strong>Type:</strong> <span className="text-capitalize">{activeReview.complaint.type.replace('_', ' ')}</span></p>
              <p className="mb-1"><strong>Address:</strong> {activeReview.complaint.address || 'GPS Coordinates'}</p>
              <p className="mb-0"><strong>Description:</strong> {activeReview.complaint.description}</p>
            </div>

            {activeReview.resolution ? (
              <div className="card bg-success bg-opacity-10 border-success border-opacity-25 rounded-3 p-3 mb-3">
                <h6 className="fw-bold text-success mb-2">Employee Resolution Details</h6>
                <p className="mb-2"><strong>Submitted By:</strong> {activeReview.resolution.employee_name}</p>
                <p className="mb-2"><strong>Findings:</strong> {activeReview.resolution.findings}</p>
                <p className="mb-2"><strong>Action Taken:</strong> {activeReview.resolution.action_taken || 'No action specified'}</p>
                {activeReview.resolution.photo_path && (
                  <div className="mt-3">
                    <strong>Photo Proof:</strong>
                    <div className="mt-2 text-center">
                      <img 
                        src={`http://localhost:8080${activeReview.resolution.photo_path}`} 
                        alt="Resolution Proof" 
                        className="img-fluid rounded-3 border" 
                        style={{ maxHeight: '200px' }} 
                      />
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="alert alert-warning">No resolution report found.</div>
            )}

               {showRejectForm && (
              <div className="mt-3 animate__animated animate__fadeIn">
                <label className="form-label fw-bold text-danger">Rejection Feedback/Comments</label>
                <textarea 
                  className="form-control" 
                  rows="3" 
                  placeholder="Provide instructions to the employee..."
                  value={rejectionComments}
                  onChange={(e) => setRejectionComments(e.target.value)}
                />
              </div>
            )}
          </div>
        </Modal>
      )}

      {/* Pagination component */}
      {Math.ceil(filtered.length / 10) > 1 && (
        <div className="card shadow-sm border-0 rounded-4 p-2 mb-4 glass-card d-flex justify-content-center align-items-center">
          <nav className="mb-0">
            <ul className="pagination pagination-sm mb-0">
              <li className={`page-item ${currentPage === 1 ? 'disabled' : ''}`}>
                <button className="page-link" onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}>
                  Previous
                </button>
              </li>
              {[...Array(Math.ceil(filtered.length / 10))].map((_, idx) => (
                <li key={idx} className={`page-item ${currentPage === idx + 1 ? 'active' : ''}`}>
                  <button className="page-link" onClick={() => setCurrentPage(idx + 1)}>
                    {idx + 1}
                  </button>
                </li>
              ))}
              <li className={`page-item ${currentPage === Math.ceil(filtered.length / 10) ? 'disabled' : ''}`}>
                <button className="page-link" onClick={() => setCurrentPage(prev => Math.min(prev + 1, Math.ceil(filtered.length / 10)))}>
                  Next
                </button>
              </li>
            </ul>
          </nav>
        </div>
      )}

    </div>
  );
}
