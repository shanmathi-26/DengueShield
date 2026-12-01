import React, { useEffect, useRef, useState } from 'react';
import { MapContainer, TileLayer, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import 'leaflet.heat'; // Requires: npm install leaflet.heat

// Component to add heat layer to react-leaflet
const HeatmapLayer = ({ points }) => {
  const map = useMap();
  const layerRef = useRef(null);

  useEffect(() => {
    if (!map) return;

    // Convert points to [lat, lng, intensity]
    const heatPoints = points.map(p => [p.lat, p.lng, p.intensity || 0.5]);

    if (layerRef.current) {
      map.removeLayer(layerRef.current);
    }

    layerRef.current = L.heatLayer(heatPoints, {
      radius: 25,
      blur: 15,
      maxZoom: 13,
      gradient: { 0.4: 'blue', 0.6: 'lime', 0.8: 'yellow', 1.0: 'red' }
    }).addTo(map);

    return () => {
      if (layerRef.current && map) {
        map.removeLayer(layerRef.current);
      }
    };
  }, [map, points]);

  return null;
};

const AIHeatmap = ({ data, center = [11.0168, 76.9558], zoom = 12 }) => {
  const [isSatellite, setIsSatellite] = useState(false);
  return (
    <div style={{ height: '400px', width: '100%', borderRadius: '12px', overflow: 'hidden', position: 'relative' }}>
      <button 
        type="button"
        onClick={(e) => { e.preventDefault(); setIsSatellite(!isSatellite); }} 
        style={{ position: 'absolute', top: 10, right: 10, zIndex: 1000 }}
        className="btn btn-sm btn-light shadow-sm"
        title={isSatellite ? "Switch to Map View" : "Switch to Satellite View"}
      >
        {isSatellite ? <i className="bi bi-map text-primary"></i> : <i className="bi bi-globe text-success"></i>}
      </button>
      <MapContainer center={center} zoom={zoom} style={{ height: '100%', width: '100%' }} attributionControl={false}>
        <TileLayer
          url={isSatellite 
            ? "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}" 
            : "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"} 
          attribution={isSatellite 
            ? 'Tiles &copy; Esri' 
            : '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'}
        />
        {isSatellite && (
          <TileLayer 
            url="https://server.arcgisonline.com/ArcGIS/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}" 
          />
        )}
        {data && data.length > 0 && <HeatmapLayer points={data} />}
      </MapContainer>
    </div>
  );
};

export default AIHeatmap;
