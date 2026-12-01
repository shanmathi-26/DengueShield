import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useParams, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { useTranslation } from 'react-i18next';
import api from '../../api/axios';
import Loader from '../../components/Loader';
import ImageUpload from '../../components/ImageUpload';

export default function InspectionForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { register, handleSubmit, formState: { errors }, setValue, watch } = useForm();
  const [complaint, setComplaint] = useState(null);
  const [photo, setPhoto] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const { t } = useTranslation();

  useEffect(() => {
    api.get(`/complaints/${id}`).then(({ data }) => setComplaint(data.complaint)).catch(() => {});
  }, [id]);

  const applyTemplate = (findings, actionTaken, breedingFound) => {
    setValue('findings', findings, { shouldValidate: true });
    setValue('action_taken', actionTaken);
    setValue('breeding_found', breedingFound);
    toast.info(t('quick_template_applied'));
  };

  const onSubmit = async (data) => {
    setSubmitting(true);
    try {
      const formData = new FormData();
      formData.append('complaint_id', id);
      formData.append('findings', data.findings);
      formData.append('action_taken', data.action_taken);
      formData.append('breeding_found', data.breeding_found ? 1 : 0);
      if (photo) formData.append('photo', photo);

      await api.post('/inspections', formData, { headers: { 'Content-Type': 'multipart/form-data' } });
      toast.success(t('inspection_resolved'));
      navigate('/officer/assigned');
    } catch (err) {
      toast.error(err.response?.data?.message || t('submission_failed'));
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
            <h3 className="fw-bold mb-0">{t('resolve_case')}{id}</h3>
            <span className="badge bg-primary px-3 py-2 rounded-pill">{t('citizen_report')}</span>
          </div>

          <div className="card shadow-sm border-0 rounded-4 mb-4" style={{ backgroundColor: 'rgba(30, 64, 175, 0.05)' }}>
            <div className="card-body">
              <h6 className="fw-bold text-primary mb-2">{t('original_complaint')}</h6>
              <p className="mb-1"><strong>{t('type')}</strong> <span className="text-capitalize">{complaint.type.replace('_', ' ')}</span></p>
              <p className="mb-1"><strong>{t('location_label')}</strong> {complaint.address || t('gps_provided')}</p>
              <p className="mb-0"><strong>{t('description')}</strong> {complaint.description}</p>
            </div>
          </div>

          <div className="card shadow-sm border-0 rounded-4 p-4">
            <div className="mb-4">
              <h6 className="fw-bold mb-3"><i className="bi bi-lightning-fill text-warning me-2"></i>{t('quick_resolve_templates')}</h6>
              <div className="d-flex flex-wrap gap-2">
                <button 
                  type="button" 
                  className="btn btn-sm btn-outline-success rounded-pill"
                  onClick={() => applyTemplate('High mosquito density found in area.', 'Thermal fogging completed. Area sanitized.', true)}
                >
                  <i className="bi bi-cloud-haze2 me-1"></i> {t('fogging_completed')}
                </button>
                <button 
                  type="button" 
                  className="btn btn-sm btn-outline-info rounded-pill"
                  onClick={() => applyTemplate('Stagnant water found in discarded containers.', 'Emptied containers and applied Temephos larvicide.', true)}
                >
                  <i className="bi bi-droplet me-1"></i> {t('cleared_stagnant_water')}
                </button>
                <button 
                  type="button" 
                  className="btn btn-sm btn-outline-secondary rounded-pill"
                  onClick={() => applyTemplate('No evidence of mosquito breeding found on site.', 'No action required. Educated citizen on prevention.', false)}
                >
                  <i className="bi bi-x-circle me-1"></i> {t('false_alarm')}
                </button>
              </div>
            </div>

            <form onSubmit={handleSubmit(onSubmit)}>
              <div className="mb-3">
                <label className="form-label fw-medium">{t('officer_findings')} <span className="text-danger">*</span></label>
                <textarea
                  className={`form-control bg-light border-0 ${errors.findings ? 'is-invalid' : ''}`}
                  rows="3"
                  placeholder={t('findings_placeholder')}
                  {...register('findings', { required: t('findings_required') })}
                />
                {errors.findings && <div className="invalid-feedback">{errors.findings.message}</div>}
              </div>
              
              <div className="mb-3">
                <label className="form-label fw-medium">{t('action_taken_label')}</label>
                <textarea 
                  className="form-control bg-light border-0" 
                  rows="2" 
                  placeholder={t('action_taken_placeholder')}
                  {...register('action_taken')} 
                />
              </div>

              <div className="form-check form-switch mb-4 mt-3">
                <input className="form-check-input" type="checkbox" id="breeding" {...register('breeding_found')} style={{ cursor: 'pointer' }} />
                <label className="form-check-label fw-medium text-danger" htmlFor="breeding" style={{ cursor: 'pointer' }}>
                  {t('critical_breeding_confirmed')}
                </label>
              </div>

              <div className="mb-4">
                <ImageUpload onChange={setPhoto} label={t('upload_proof')} />
              </div>

              <button className="btn btn-brand w-100 py-3 rounded-3 fw-bold fs-5" disabled={submitting}>
                {submitting ? t('resolving_case') : t('mark_case_resolved')}
              </button>
            </form>
          </div>

        </div>
      </div>
    </div>
  );
}
