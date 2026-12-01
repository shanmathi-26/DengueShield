import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import api from '../../api/axios';
import Loader from '../../components/Loader';
import RiskMap from '../../components/RiskMap';
import AIHeatmap from '../../components/AIHeatmap';

export default function RiskMapPage() {
  const [hotspots, setHotspots] = useState(null);
  const [complaints, setComplaints] = useState([]);
  const [viewMode, setViewMode] = useState('standard'); // 'standard' or 'heatmap'
  const { t } = useTranslation();

  useEffect(() => {
    api.get('/hotspots').then(({ data }) => setHotspots(data.hotspots)).catch(() => {});
    api.get('/complaints/assigned').then(({ data }) => setComplaints(data.complaints)).catch(() => {});
  }, []);

  if (!hotspots) return <Loader />;

  // Format data for Heatmap (requires lat, lng, intensity)
  // We use risk_score (0-100) mapped to 0.0 - 1.0 for intensity
  const heatData = hotspots.map(h => ({
    lat: h.latitude,
    lng: h.longitude,
    intensity: h.risk_score ? (h.risk_score / 100) : 0.8
  }));

  return (
    <div className="animate__animated animate__fadeInUp">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h3 className="fw-bold m-0">{t('live_risk_map')}</h3>
        <div className="btn-group shadow-sm" role="group">
          <button 
            type="button" 
            className={`btn btn-sm ${viewMode === 'standard' ? 'btn-primary' : 'btn-outline-primary'}`}
            onClick={() => setViewMode('standard')}
          >
            <i className="bi bi-geo-alt-fill me-1"></i>{t('standard_view')}
          </button>
          <button 
            type="button" 
            className={`btn btn-sm ${viewMode === 'heatmap' ? 'btn-danger' : 'btn-outline-danger'}`}
            onClick={() => setViewMode('heatmap')}
          >
            <i className="bi bi-fire me-1"></i>{t('ai_heatmap')}
          </button>
        </div>
      </div>
      
      <div className="card shadow-sm border-0 p-1">
        {viewMode === 'standard' ? (
          <RiskMap hotspots={hotspots} complaints={complaints} />
        ) : (
          <AIHeatmap data={heatData} />
        )}
      </div>
    </div>
  );
}
