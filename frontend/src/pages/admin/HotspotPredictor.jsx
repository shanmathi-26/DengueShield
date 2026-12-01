import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { MapContainer, TileLayer, CircleMarker, Tooltip } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import axios from '../../api/axios';

const HotspotPredictor = () => {
  const [loading, setLoading] = useState(false);
  const [predictions, setPredictions] = useState(null);
  const [isSatellite, setIsSatellite] = useState(false);
  const { t } = useTranslation();

  const generatePrediction = async () => {
    setLoading(true);
    try {
      const mockHistory = [
        { id: 1, name: 'Ward 1', latitude: 11.0168, longitude: 76.9558, recent_cases: 5, stagnant_reports: 12, weather_multiplier: 1.2 },
        { id: 2, name: 'Ward 2', latitude: 11.0250, longitude: 76.9600, recent_cases: 15, stagnant_reports: 25, weather_multiplier: 1.5 },
        { id: 3, name: 'Ward 3', latitude: 11.0100, longitude: 76.9400, recent_cases: 2, stagnant_reports: 5, weather_multiplier: 1.0 },
        { id: 15, name: 'Ward 15', latitude: 11.0300, longitude: 76.9700, recent_cases: 8, stagnant_reports: 18, weather_multiplier: 1.3 }
      ];

      const res = await axios.post('/ai/predict-hotspots', { ward_history: mockHistory });
      if (res.data.success) {
        setPredictions(res.data.predictions);
      }
    } catch (err) {
      console.error("AI service error", err);
    } finally {
      setLoading(false);
    }
  };

  const getRiskColor = (cases) => {
    if (cases > 15) return '#dc3545'; // High - Red
    if (cases >= 5) return '#fd7e14'; // Medium - Orange
    return '#198754'; // Low - Green
  };

  return (
    <div className="container-fluid py-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="brand-text m-0"><i className="bi bi-radar me-2"></i>{t('hotspot_predictor_forecast', 'Hotspot Risk Forecast')}</h2>
        <button className="btn btn-brand rounded-pill px-4" onClick={generatePrediction} disabled={loading}>
          {loading ? (
            <><span className="spinner-border spinner-border-sm me-2"></span> {t('generating', 'Generating...')}</>
          ) : (
            <><i className="bi bi-cpu-fill me-2"></i> {t('run_ai_forecast', 'Run AI Forecast')}</>
          )}
        </button>
      </div>

      <div className="row">
        <div className="col-lg-8">
          <div className="card shadow-sm border-0 rounded-4 overflow-hidden mb-4">
            <div className="card-header bg-white border-bottom-0 pt-4 pb-0">
              <h5 className="fw-bold">{t('ai_projected_risk_heatmap', 'AI Projected Risk Heatmap')}</h5>
            </div>
            <div className="card-body p-0 position-relative" style={{ height: '500px' }}>
              {predictions ? (
                <>
                  <button 
                    type="button"
                    onClick={(e) => { e.preventDefault(); setIsSatellite(!isSatellite); }} 
                    style={{ position: 'absolute', top: 10, right: 10, zIndex: 1000 }}
                    className="btn btn-sm btn-light shadow-sm"
                    title={isSatellite ? "Switch to Map View" : "Switch to Satellite View"}
                  >
                    {isSatellite ? <i className="bi bi-map text-primary"></i> : <i className="bi bi-globe text-success"></i>}
                  </button>
                  <MapContainer center={[11.0168, 76.9558]} zoom={12} style={{ height: '100%', width: '100%' }} attributionControl={false}>
                    <TileLayer 
                      url={isSatellite 
                        ? "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}" 
                        : "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"} 
                      attribution={isSatellite 
                        ? 'Tiles &copy; Esri' 
                        : '&copy; OpenStreetMap contributors'}
                    />
                    {isSatellite && (
                      <TileLayer 
                        url="https://server.arcgisonline.com/ArcGIS/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}" 
                      />
                    )}
                  {predictions.map((p, idx) => (
                    p.lat && p.lng && (
                      <CircleMarker
                        key={idx}
                        center={[p.lat, p.lng]}
                        radius={Math.max(8, Math.sqrt(p.predicted_cases_7d || 1) * 4)}
                        pathOptions={{ 
                          color: getRiskColor(p.predicted_cases_7d), 
                          fillColor: getRiskColor(p.predicted_cases_7d),
                          fillOpacity: 0.6,
                          weight: 0
                        }}
                      >
                        <Tooltip>
                          <strong>{p.ward_name}</strong><br/>
                          {t('predicted_cases', 'Predicted 7-Day Cases')}: {p.predicted_cases_7d}<br/>
                          {t('risk_level', 'Risk Level')}: {p.risk_level}
                        </Tooltip>
                      </CircleMarker>
                    )
                  ))}
                  </MapContainer>
                </>
              ) : (
                <div className="d-flex h-100 justify-content-center align-items-center bg-light">
                  <div className="text-muted text-center">
                    <i className="bi bi-map fs-1 mb-2"></i>
                    <p>{t('click_run_forecast', 'Click "Run AI Forecast" to generate hotspot predictions.')}</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="col-lg-4">
          <div className="card shadow-sm border-0 rounded-4 h-100">
            <div className="card-body p-4">
              <h5 className="fw-bold mb-4">{t('ward_predictions', 'Ward Predictions')}</h5>
              {predictions ? (
                <div className="d-flex flex-column gap-3">
                  {predictions.sort((a,b) => b.predicted_cases_7d - a.predicted_cases_7d).map((p, idx) => (
                    <div key={idx} className="p-3 rounded-3 border">
                      <div className="d-flex justify-content-between align-items-center mb-2">
                        <h6 className="m-0 fw-bold">{p.ward_name}</h6>
                        <span className="badge rounded-pill" style={{backgroundColor: getRiskColor(p.predicted_cases_7d)}}>
                          {p.risk_level} {t('risk', 'Risk')}
                        </span>
                      </div>
                      <div className="d-flex justify-content-between small text-muted">
                        <span>{t('current_cases', 'Current')}: {p.current_cases}</span>
                        <span className="fw-bold text-dark">{t('predicted_7d', '7-Day Forecast')}: {p.predicted_cases_7d}</span>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-muted text-center mt-5">{t('no_data_generated_yet', 'No prediction data generated yet.')}</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HotspotPredictor;

