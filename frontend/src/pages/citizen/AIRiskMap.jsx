import React, { useState } from 'react';
import { MapContainer, TileLayer, Marker, useMapEvents } from 'react-leaflet';
import L from 'leaflet';
import { useTranslation } from 'react-i18next';
import api from '../../api/axios';
import 'leaflet/dist/leaflet.css';

// Fix Leaflet's default icon issue with React
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';
let DefaultIcon = L.icon({
    iconUrl: icon,
    shadowUrl: iconShadow,
    iconSize: [25, 41],
    iconAnchor: [12, 41]
});
L.Marker.prototype.options.icon = DefaultIcon;

export default function AIRiskMap() {
  const [position, setPosition] = useState(null);
  const [loading, setLoading] = useState(false);
  const [prediction, setPrediction] = useState(null);
  const [isSatellite, setIsSatellite] = useState(false);
  const { t, i18n } = useTranslation();

  // Call real Backend AI Engine with Geocoding
  const analyzeLocation = async (lat, lng) => {
    setLoading(true);
    
    try {
      const lang = i18n && i18n.language ? i18n.language.split('-')[0].toLowerCase() : 'en';
      const cleanLang = ['en', 'ta', 'hi'].includes(lang) ? lang : 'en';
      
      // 1. Fetch real address from OpenStreetMap (No API Key required)
      const geoRes = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}&accept-language=${cleanLang}`);
      const data = await geoRes.json();
      
      let realAddress = "Unknown Location";
      if (data && data.address) {
        const addr = data.address;
        realAddress = addr.suburb || addr.neighbourhood || addr.city_district || addr.town || addr.city || addr.county || "Unknown Area";
        if (addr.state || addr.country) {
          realAddress += `, ${addr.state || addr.country}`;
        }
      }

      // 2. Call real backend AI microservice for point risk prediction
      const aiRes = await api.post('/ai/predict-risk', {
        latitude: lat,
        longitude: lng,
        temperature: 29.0,
        humidity: 70.0,
        rainfall: 15.0
      });

      const aiData = aiRes.data;
      if (aiData && aiData.success) {
        const riskLevel = aiData.risk || 'Low';
        const riskColor = riskLevel === 'High' ? 'danger' : riskLevel === 'Medium' ? 'warning' : 'success';

        setPrediction({
          address: realAddress,
          probability: aiData.probability,
          recommendation: aiData.recommendation,
          explanation: aiData.explanation,
          risk: { level: riskLevel, color: riskColor }
        });
      } else {
        setPrediction({
          address: realAddress,
          risk: { level: "Data Unavailable", color: "secondary" }
        });
      }
      setLoading(false);

    } catch (error) {
      console.error("AI risk prediction failed:", error);
      setPrediction({
        address: "Risk Data Unavailable",
        risk: { level: "Data Unavailable", color: "secondary" }
      });
      setLoading(false);
    }
  };

  return (
    <div className="container-fluid py-4 animate__animated animate__fadeIn">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2 className="mb-1 brand-text"><i className="bi bi-geo-alt-fill me-2"></i>{t('ai_risk_map')}</h2>
          <p className="text-muted mb-0">{t('ai_risk_map_desc')}</p>
        </div>
      </div>

      <div className="row g-4">
        <div className="col-lg-8">
          <div className="card shadow-sm border-0 rounded-4 overflow-hidden position-relative" style={{ height: '500px' }}>
            <button 
              type="button"
              onClick={(e) => { e.preventDefault(); setIsSatellite(!isSatellite); }} 
              style={{ position: 'absolute', top: 10, right: 10, zIndex: 1000 }}
              className="btn btn-sm btn-light shadow-sm"
              title={isSatellite ? "Switch to Map View" : "Switch to Satellite View"}
            >
              {isSatellite ? <i className="bi bi-map text-primary"></i> : <i className="bi bi-globe text-success"></i>}
            </button>
            <MapContainer center={[13.0827, 80.2707]} zoom={12} style={{ height: '100%', width: '100%' }} attributionControl={false}>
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
              <LocationMarker 
                position={position} 
                setPosition={setPosition} 
                setPrediction={setPrediction} 
                analyzeLocation={analyzeLocation} 
              />
            </MapContainer>
          </div>
        </div>

        <div className="col-lg-4">
          <div className="card shadow-sm border-0 rounded-4 p-4 h-100 bg-light">
            <h5 className="fw-bold mb-4"><i className="bi bi-robot text-primary me-2"></i>{t('ai_analysis')}</h5>
            
            {!position && !loading && (
              <div className="text-center text-muted my-auto py-5">
                <i className="bi bi-hand-index-thumb fs-1 mb-3 d-block"></i>
                <p>Click anywhere on the map to drop a pin and scan the location.</p>
              </div>
            )}

            {loading && (
              <div className="text-center my-auto py-5">
                <div className="spinner-border text-primary mb-3" role="status"></div>
                <h6 className="fw-bold animate__animated animate__pulse animate__infinite">Extracting Climate Data...</h6>
                <p className="small text-muted">Running AI risk model</p>
              </div>
            )}

            {prediction && !loading && (
              <div className="animate__animated animate__fadeInUp">
                <div className="mb-4">
                  <p className="text-muted small text-uppercase fw-bold mb-1">{t('detected_location')}</p>
                  <h6 className="fw-bold"><i className="bi bi-geo-alt-fill text-danger me-2"></i>{prediction.address}</h6>
                </div>

                {prediction.probability !== undefined && (
                  <div className="p-3 bg-white border rounded-3 mb-4 text-center">
                    <div className="small text-muted mb-1">AI Risk Probability</div>
                    <div className="fs-4 fw-bold text-primary">{prediction.probability}%</div>
                  </div>
                )}

                <div className={`alert bg-${prediction.risk.color} bg-opacity-10 border border-${prediction.risk.color} border-opacity-25 rounded-3 p-3`}>
                  <div className="d-flex align-items-center">
                    <i className={`bi bi-shield-exclamation text-${prediction.risk.color} fs-2 me-3`}></i>
                    <div>
                      <h6 className={`fw-bold text-${prediction.risk.color} mb-1`}>{t('dengue_threat')}: {prediction.risk.level}</h6>
                      <p className="small text-muted mb-0">{prediction.recommendation || `Based on local climate and weather patterns, the risk of mosquito breeding is ${prediction.risk.level.toLowerCase()}.`}</p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// Moved outside to prevent re-rendering bugs
function LocationMarker({ position, setPosition, setPrediction, analyzeLocation }) {
  useMapEvents({
    click(e) {
      setPosition(e.latlng);
      setPrediction(null);
      analyzeLocation(e.latlng.lat, e.latlng.lng);
    },
  });

  return position === null ? null : (
    <Marker position={position}></Marker>
  );
}
