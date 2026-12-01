import React, { useState } from 'react';
import { MapContainer, TileLayer, CircleMarker, Popup } from 'react-leaflet';

const RISK_COLOR = { high: '#c0392b', medium: '#d68910', low: '#1e8449' };

export default function RiskMap({ hotspots = [], complaints = [], center = [11.193, 77.268], height = 420 }) {
  const [isSatellite, setIsSatellite] = useState(false);

  return (
    <div className="position-relative" style={{ height, width: '100%', borderRadius: 10 }}>
      <button 
        type="button"
        onClick={(e) => { e.preventDefault(); setIsSatellite(!isSatellite); }} 
        style={{ position: 'absolute', top: 10, right: 10, zIndex: 1000 }}
        className="btn btn-sm btn-light shadow-sm"
        title={isSatellite ? "Switch to Map View" : "Switch to Satellite View"}
      >
        {isSatellite ? <i className="bi bi-map text-primary"></i> : <i className="bi bi-globe text-success"></i>}
      </button>
      <MapContainer center={center} zoom={13} style={{ height: '100%', width: '100%', borderRadius: 10 }} attributionControl={false}>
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
      {hotspots.map((h) => (
        <CircleMarker
          key={`hs-${h.id}`}
          center={[h.latitude, h.longitude]}
          radius={10 + (h.risk_score / 10)}
          pathOptions={{ color: RISK_COLOR[h.risk_level] || '#888', fillOpacity: 0.5 }}
        >
          <Popup>
            <strong>{h.ward_name}</strong><br />
            Risk: {h.risk_level} ({h.risk_score})<br />
            Cases: {h.case_count}
          </Popup>
        </CircleMarker>
      ))}
      {complaints.map((c) => (
        c.latitude && c.longitude && (
          <CircleMarker
            key={`c-${c.id}`}
            center={[c.latitude, c.longitude]}
            radius={6}
            pathOptions={{ color: RISK_COLOR[c.priority] || '#3388ff', fillOpacity: 0.7 }}
          >
            <Popup>
              <strong>{c.type.replace('_', ' ')}</strong><br />
              {c.description}<br />
              Status: {c.status}
            </Popup>
          </CircleMarker>
        )
      ))}
    </MapContainer>
    </div>
  );
}
