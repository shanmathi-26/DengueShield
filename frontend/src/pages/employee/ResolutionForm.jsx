import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useParams, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import api from '../../api/axios';
import Loader from '../../components/Loader';
import ImageUpload from '../../components/ImageUpload';

export default function ResolutionForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { register, handleSubmit, formState: { errors }, setValue } = useForm();
  const [complaint, setComplaint] = useState(null);
  const [resolutionReport, setResolutionReport] = useState(null);
  const [photo, setPhoto] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    api.get(`/complaints/${id}`)
      .then(({ data }) => {
        setComplaint(data.complaint);
        setResolutionReport(data.resolution);
        if (data.resolution) {
          setValue('findings', data.resolution.findings);
          setValue('action_taken', data.resolution.action_taken);
        }
      })
      .catch(() => {
        toast.error('Failed to load complaint details.');
      });
  }, [id, setValue]);

  const applyTemplate = (findings, actionTaken) => {
    setValue('findings', findings, { shouldValidate: true });
    setValue('action_taken', actionTaken);
    toast.info('Quick template applied successfully.');
  };

  const onSubmit = async (data) => {
    setSubmitting(true);
    try {
      const formData = new FormData();
      formData.append('findings', data.findings);
      formData.append('action_taken', data.action_taken);
      if (photo) {
        formData.append('photo', photo);
      }

      await api.post(`/complaints/${id}/submit-resolution`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      toast.success('Resolution report successfully submitted for review!');
      navigate('/employee/assigned');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Resolution submission failed.');
    } finally {
      setSubmitting(false);
    }
  };

  if (!complaint) return <Loader />;

  return (
    <div className="container-fluid py-2 animate__animated animate__fadeIn">
      <div className="row justify-content-center">
        <div className="col-lg-8">
          
          <div className="d-flex justify-content-between align-items-center mb-4">
            <h3 className="fw-bold mb-0">Submit Resolution Report</h3>
            <span className="badge bg-primary px-3 py-2 rounded-pill">Task #{id}</span>
          </div>

          {/* Original Complaint Details */}
          <div className="card shadow-sm border-0 rounded-4 mb-4" style={{ backgroundColor: 'rgba(30, 64, 175, 0.05)' }}>
            <div className="card-body">
              <h6 className="fw-bold text-primary mb-2">Original Complaint Information</h6>
              <p className="mb-1"><strong>Type:</strong> <span className="text-capitalize">{complaint.type.replace('_', ' ')}</span></p>
              <p className="mb-1"><strong>Location Address:</strong> {complaint.address || 'GPS Coordinates Provided'}</p>
              <p className="mb-0"><strong>Details/Description:</strong> {complaint.description}</p>
            </div>
          </div>

          {/* Rejection Alert if applicable */}
          {complaint.status === 'rejected' && resolutionReport && (
            <div className="alert alert-danger border-0 rounded-4 mb-4 shadow-sm">
              <h6 className="fw-bold"><i className="bi bi-exclamation-triangle-fill me-2"></i>Previous Submission Rejected by Officer</h6>
              <p className="mb-0 small mt-1"><strong>Officer Feedback:</strong> Please review and correct the findings below.</p>
            </div>
          )}

          {/* Quick templates */}
          <div className="card shadow-sm border-0 rounded-4 p-4 mb-4 glass-card">
            <h6 className="fw-bold mb-3"><i className="bi bi-lightning-fill text-warning me-2"></i>Quick Resolution Templates</h6>
            <div className="d-flex flex-wrap gap-2">
              <button 
                type="button" 
                className="btn btn-sm btn-outline-success rounded-pill px-3"
                onClick={() => applyTemplate('Fogging operation executed in breeding area.', 'Completed thermal fogging. Educated nearby citizens.')}
              >
                Fogging Completed
              </button>
              <button 
                type="button" 
                className="btn btn-sm btn-outline-info rounded-pill px-3"
                onClick={() => applyTemplate('Discarded containers and trash containing standing water cleared.', 'Drained standing water and applied larvicide compound.')}
              >
                Cleared Stagnant Water
              </button>
              <button 
                type="button" 
                className="btn btn-sm btn-outline-secondary rounded-pill px-3"
                onClick={() => applyTemplate('Inspected site. No active mosquito breeding detected.', 'Informed citizen. No action required.')}
              >
                No Breeding Found
              </button>
            </div>
          </div>

          {/* Resolution Form */}
          <div className="card shadow-sm border-0 rounded-4 p-4 glass-card">
            <form onSubmit={handleSubmit(onSubmit)}>
              <div className="mb-3">
                <label className="form-label fw-bold">Inspection Findings <span className="text-danger">*</span></label>
                <textarea
                  className={`form-control ${errors.findings ? 'is-invalid' : ''}`}
                  rows="3"
                  placeholder="Describe what you observed at the location..."
                  {...register('findings', { required: 'Please enter your findings' })}
                />
                {errors.findings && <div className="invalid-feedback">{errors.findings.message}</div>}
              </div>
              
              <div className="mb-3">
                <label className="form-label fw-bold">Action Taken</label>
                <textarea 
                  className="form-control" 
                  rows="2" 
                  placeholder="Details of spraying, fogging, cleaning, etc..."
                  {...register('action_taken')} 
                />
              </div>

              <div className="mb-4">
                <ImageUpload onChange={setPhoto} label="Upload Proof of Resolution" />
              </div>

              <button className="btn btn-brand w-100 py-3 rounded-pill fw-bold fs-5 shadow-sm" disabled={submitting}>
                {submitting ? 'Submitting Report...' : 'Submit Resolution for Officer Review'}
              </button>
            </form>
          </div>

        </div>
      </div>
    </div>
  );
}
