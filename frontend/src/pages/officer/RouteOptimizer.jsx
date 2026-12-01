import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import axios from '../../api/axios';
import { MapContainer, TileLayer, Marker, Polyline } from 'react-leaflet';
import L from 'leaflet';
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';
import 'leaflet/dist/leaflet.css';
import { toast } from 'react-toastify';
import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';

// Fix Leaflet's default icon paths in React
let DefaultIcon = L.icon({
  iconUrl: icon,
  shadowUrl: iconShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41]
});
L.Marker.prototype.options.icon = DefaultIcon;

const RouteOptimizer = () => {
  const [loading, setLoading] = useState(false);
  const [route, setRoute] = useState(null);
  const { t } = useTranslation();
  
  const generateRoute = async () => {
    setLoading(true);
    try {
      // Try to load real pending complaints from backend; fall back to mock data
      let waypoints = [];
      try {
        const complaintsRes = await axios.get('/complaints?status=pending');
        if (complaintsRes && complaintsRes.data && complaintsRes.data.success && Array.isArray(complaintsRes.data.complaints) && complaintsRes.data.complaints.length > 0) {
          waypoints = complaintsRes.data.complaints
            .filter(c => c.latitude && c.longitude)
            .map(c => ({ id: c.id || c._id || String(c._id || c.id), lat: Number(c.latitude), lng: Number(c.longitude), priority: c.priority || 'Low', desc: c.title || c.description || 'Complaint' }));
        }
      } catch (e) {
        console.warn('Failed to load complaints, using fallback mock waypoints', e);
      }

      if (waypoints.length === 0) {
        waypoints = [
          { id: 'CMP-101', lat: 11.0250, lng: 76.9600, priority: 'High', desc: 'Stagnant Water at School' },
          { id: 'CMP-102', lat: 11.0100, lng: 76.9400, priority: 'Low', desc: 'Garbage dump' },
          { id: 'CMP-103', lat: 11.0300, lng: 76.9700, priority: 'Medium', desc: 'Residential Area complaint' },
          { id: 'CMP-104', lat: 11.0150, lng: 76.9800, priority: 'High', desc: 'Fever Cluster reported' }
        ];
      }

      const payload = {
        start_location: { lat: 11.0168, lng: 76.9558 },
        waypoints
      };

      const res = await axios.post('/ai/optimize-route', payload);
      
      if (res.data && res.data.success) {
        // compute estimated travel time (minutes) using a conservative urban speed
        const avgSpeedKmh = 30; // configurable constant
        const totalKm = Number(res.data.total_distance_km) || 0;
        const estimatedMinutes = Math.round((totalKm / avgSpeedKmh) * 60);
        const enriched = { ...res.data, estimated_time_minutes: estimatedMinutes, start_location: payload.start_location };
        setRoute(enriched);
        toast.success(t('route_optimized_success', { defaultValue: 'Route optimized successfully!' }));
      } else {
        toast.error(res.data?.message || t('route_optimized_failed', { defaultValue: 'Failed to optimize route.' }));
      }
    } catch (err) {
      console.error(err);
      toast.error(err.response?.data?.message || t('route_optimized_error', { defaultValue: 'Error occurred during route optimization.' }));
    } finally {
      setLoading(false);
    }
  };

  const downloadItinerary = () => {
    if (!route || !route.optimized_route) return;
    
    const doc = new jsPDF();
    
    // Header
    doc.setFontSize(22);
    doc.setTextColor(14, 124, 102); // Brand primary color
    doc.text('DengueShield - Daily Inspection Itinerary', 14, 22);
    
    doc.setFontSize(11);
    doc.setTextColor(100);
    doc.text(`Generated on: ${new Date().toLocaleString()}`, 14, 30);
    
    // Route Stats
    doc.setFontSize(14);
    doc.setTextColor(40);
    doc.text('Route Statistics', 14, 45);
    
    const estHours = Math.floor(route.estimated_time_minutes / 60);
    const estMins = route.estimated_time_minutes % 60;
    const timeStr = route.estimated_time_minutes ? `${estHours}h ${estMins}m` : 'N/A';
    
    doc.setFontSize(11);
    doc.text(`Total Distance: ${route.total_distance_km} km`, 14, 52);
    doc.text(`Estimated Travel Time: ${timeStr}`, 14, 58);
    
    // Optimized Sequence Table
    doc.setFontSize(14);
    doc.setTextColor(40);
    doc.text('Optimized Sequence of Inspections', 14, 72);
    
    const tableData = route.optimized_route.map((wp, idx) => [
      idx + 1,
      wp.id,
      wp.desc,
      wp.priority,
      `${wp.lat.toFixed(4)}, ${wp.lng.toFixed(4)}`
    ]);
    
    autoTable(doc, {
      startY: 76,
      head: [['Seq', 'ID', 'Description', 'Priority', 'Coordinates']],
      body: tableData,
      theme: 'grid',
      headStyles: { fillColor: [14, 124, 102] }
    });
    
    doc.save(`itinerary-${new Date().toISOString().slice(0, 10)}.pdf`);
    toast.success(t('itinerary_download_success', { defaultValue: 'Itinerary PDF downloaded!' }));
  };

  return (
    <div className="container-fluid py-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2 className="brand-text m-0"><i className="bi bi-signpost-split me-2"></i>{t('ai_route_optimizer')}</h2>
          <p className="text-muted mt-1 mb-0">{t('generate_shortest_path')}</p>
        </div>
        <button className="btn btn-brand rounded-pill px-4" onClick={generateRoute} disabled={loading}>
          {loading ? <span className="spinner-border spinner-border-sm me-2"></span> : <i className="bi bi-magic me-2"></i>}
          {t('optimize_route')}
        </button>
      </div>

      {route ? (
        <div className="row g-4 animate__animated animate__fadeIn">
          <div className="col-lg-4">
            <div className="card shadow-sm border-0 rounded-4 bg-brand text-white" style={{ backgroundColor: 'var(--brand-primary)' }}>
              <div className="card-body p-4">
                <h5 className="opacity-75">{t('total_estimated_distance')}</h5>
                <h1 className="display-4 fw-bold">{route.total_distance_km} <span className="fs-4">{t('km')}</span></h1>
                <p className="mb-0 mt-2"><strong>{t('estimated_travel_time')}:</strong> {route.estimated_time_minutes ? `${Math.floor(route.estimated_time_minutes/60)}h ${route.estimated_time_minutes%60}m` : 'N/A'}</p>
                <p className="mb-0 mt-3"><i className="bi bi-info-circle me-2"></i>{t('ai_prioritizes_high_risk')}</p>
              </div>
            </div>
            
            <div className="mt-4">
              <button className="btn btn-outline-primary w-100 rounded-pill mb-2"><i className="bi bi-google me-2"></i>{t('open_in_maps')}</button>
              <button className="btn btn-outline-secondary w-100 rounded-pill" onClick={downloadItinerary}><i className="bi bi-download me-2"></i>{t('download_itinerary')}</button>
            </div>
          </div>
          
          <div className="col-lg-8">
            <div className="card shadow-sm border-0 rounded-4">
              <div className="card-header bg-white border-bottom p-3">
                <h5 className="mb-0 fw-bold">{t('optimized_sequence')}</h5>
              </div>
              <div className="card-body p-0">
                {/* Map preview of optimized route */}
                <div style={{ height: 320, width: '100%' }}>
                  <MapContainer center={[route.start_location.lat, route.start_location.lng]} zoom={13} style={{ height: '100%', width: '100%' }} attributionControl={false}>
                    <TileLayer url={'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png'} attribution={'&copy; OpenStreetMap contributors'} />
                    {route && route.optimized_route && (
                      <>
                        <Marker position={[route.start_location.lat, route.start_location.lng]} />
                        <Polyline positions={[[route.start_location.lat, route.start_location.lng], ...route.optimized_route.map(wp => [wp.lat, wp.lng])]} pathOptions={{ color: '#007bff' }} />
                        {route.optimized_route.map((wp, i) => (
                          <Marker key={`m-${i}`} position={[wp.lat, wp.lng]} />
                        ))}
                      </>
                    )}
                  </MapContainer>
                </div>
                <ul className="list-group list-group-flush">
                  <li className="list-group-item p-4 bg-light">
                    <div className="d-flex align-items-center">
                      <div className="bg-success text-white rounded-circle d-flex align-items-center justify-content-center me-3" style={{width: '40px', height: '40px'}}>
                        <i className="bi bi-geo-alt-fill"></i>
                      </div>
                      <div>
                        <h6 className="mb-0 fw-bold">{t('current_location_start')}</h6>
                      </div>
                    </div>
                  </li>
                  
                  {route.optimized_route.map((wp, idx) => (
                    <li key={idx} className="list-group-item p-4">
                      <div className="d-flex align-items-center">
                        <div className="bg-primary text-white rounded-circle d-flex align-items-center justify-content-center me-3 fs-5 fw-bold" style={{width: '40px', height: '40px'}}>
                          {idx + 1}
                        </div>
                        <div className="flex-grow-1">
                          <div className="d-flex justify-content-between">
                            <h6 className="mb-1 fw-bold">{wp.id} - {wp.desc}</h6>
                            <span className={`badge ${wp.priority === 'High' ? 'bg-danger' : (wp.priority === 'Medium' ? 'bg-warning text-dark' : 'bg-success')}`}>
                              {wp.priority}
                            </span>
                          </div>
                          <small className="text-muted"><i className="bi bi-geo me-1"></i>{wp.lat.toFixed(4)}, {wp.lng.toFixed(4)}</small>
                        </div>
                        <div className="ms-3">
                          <button className="btn btn-sm btn-outline-primary rounded-circle"><i className="bi bi-check-lg"></i></button>
                        </div>
                      </div>
                    </li>
                  ))}
                  
                  <li className="list-group-item p-4 bg-light text-center">
                    <span className="text-muted"><i className="bi bi-flag-fill me-2"></i>{t('end_of_route')}</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="card shadow-sm border-0 rounded-4 py-5 mt-4">
          <div className="text-center text-muted">
            <i className="bi bi-signpost-2 fs-1 mb-3"></i>
            <h4>{t('no_route_generated')}</h4>
            <p>{t('click_optimize_route')}</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default RouteOptimizer;
