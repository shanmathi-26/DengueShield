import React, { useState } from 'react';
import axios from '../../api/axios';
import RiskGauge from '../../components/RiskGauge';
import ExplainableAI from '../../components/ExplainableAI';
import { toast } from 'react-toastify';
import { useTranslation } from 'react-i18next';

const RiskPredictor = () => {
  const [formData, setFormData] = useState({
    temperature: 28,
    humidity: 65,
    rainfall: 10,
    water_stagnation: 2,
    mosquito_density: 15,
    population_density: 5000,
    previous_cases: 0
  });

  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const { t } = useTranslation();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: parseFloat(e.target.value) });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await axios.post('/ai/predict-risk', formData);
      if (res.data.success) {
        setResult(res.data);
      } else {
        toast.error(t('prediction_failed'));
      }
    } catch (err) {
      toast.error(t('ai_service_error'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container-fluid py-4">
      <h2 className="mb-4 brand-text"><i className="bi bi-cpu me-2"></i>{t('ai_risk_predictor')}</h2>
      
      <div className="row g-4">
        {/* Input Form */}
        <div className="col-lg-7">
          <div className="card shadow-sm border-0 h-100 rounded-4">
            <div className="card-body p-4">
              <h5 className="card-title mb-4">{t('input_env_data')}</h5>
              <form onSubmit={handleSubmit}>
                <div className="row g-3">
                  <div className="col-md-6">
                    <label className="form-label text-muted small">{t('temp_label')}</label>
                    <input type="number" className="form-control" name="temperature" value={formData.temperature} onChange={handleChange} required />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label text-muted small">{t('humidity_label')}</label>
                    <input type="number" className="form-control" name="humidity" value={formData.humidity} onChange={handleChange} required />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label text-muted small">{t('rainfall_label')}</label>
                    <input type="number" className="form-control" name="rainfall" value={formData.rainfall} onChange={handleChange} required />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label text-muted small">{t('water_stagnation_index')}</label>
                    <input type="number" className="form-control" name="water_stagnation" value={formData.water_stagnation} onChange={handleChange} required max="10" />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label text-muted small">{t('mosquito_density_index')}</label>
                    <input type="number" className="form-control" name="mosquito_density" value={formData.mosquito_density} onChange={handleChange} required />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label text-muted small">{t('prev_cases_area')}</label>
                    <input type="number" className="form-control" name="previous_cases" value={formData.previous_cases} onChange={handleChange} required />
                  </div>
                </div>
                
                <div className="mt-4 pt-3 border-top">
                  <button type="submit" className="btn btn-brand px-4 py-2 w-100 rounded-pill" disabled={loading}>
                    {loading ? <span className="spinner-border spinner-border-sm me-2"></span> : <i className="bi bi-magic me-2"></i>}
                    {loading ? t('analyzing') : t('predict_risk_level')}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>

        {/* Results */}
        <div className="col-lg-5">
          <div className="card shadow-sm border-0 h-100 rounded-4" style={{ backgroundColor: 'rgba(255,255,255,0.8)', backdropFilter: 'blur(10px)' }}>
            <div className="card-body p-4 d-flex flex-column">
              <h5 className="card-title mb-4">{t('ai_analysis_result')}</h5>
              
              {!result && !loading && (
                <div className="text-center text-muted my-auto py-5">
                  <i className="bi bi-robot fs-1 mb-3 d-block opacity-50"></i>
                  <p>{t('enter_data_predict')}</p>
                </div>
              )}

              {loading && (
                <div className="text-center my-auto py-5">
                  <div className="spinner-grow text-brand" style={{ width: '3rem', height: '3rem' }} role="status">
                    <span className="visually-hidden">Loading...</span>
                  </div>
                  <p className="mt-3 text-muted">{t('running_model')}</p>
                </div>
              )}

              {result && !loading && (
                <div className="animate__animated animate__fadeIn">
                  <RiskGauge probability={result.probability} riskLevel={result.risk} />
                  
                  <div className="alert bg-light mt-4 mb-0 border-0 rounded-3">
                    <h6 className="fw-bold"><i className="bi bi-lightbulb-fill text-warning me-2"></i>{t('recommendation')}</h6>
                    <p className="mb-0 small">{result.recommendation}</p>
                  </div>
                  
                  <ExplainableAI explanation={result.explanation} />
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RiskPredictor;
