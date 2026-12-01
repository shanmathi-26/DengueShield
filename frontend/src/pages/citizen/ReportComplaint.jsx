import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { MapContainer, TileLayer, Marker, useMapEvents, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';
import api from '../../api/axios';
import ImageUpload from '../../components/ImageUpload';

let DefaultIcon = L.icon({
    iconUrl: icon,
    shadowUrl: iconShadow,
    iconAnchor: [12, 41]
});
L.Marker.prototype.options.icon = DefaultIcon;

export default function ReportComplaint() {
  const { register, handleSubmit, formState: { errors }, setValue, getValues, watch } = useForm();
  const { t, i18n } = useTranslation();
  const [image, setImage] = useState(null);
  const [photoError, setPhotoError] = useState(false);
  const [coords, setCoords] = useState({ latitude: 13.0827, longitude: 80.2707 }); // Default: Chennai
  const [hasLocation, setHasLocation] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [isSatellite, setIsSatellite] = useState(false);
  const navigate = useNavigate();
  const [wards, setWards] = useState([]);
  const [districts, setDistricts] = useState([]);

  useEffect(() => {
    api.get('/wards').then(({ data }) => {
      if (data && data.wards) setWards(data.wards);
    }).catch(err => console.error("Failed to load wards", err));

    api.get('/wards/districts').then(({ data }) => {
      if (data && data.districts) setDistricts(data.districts);
    }).catch(err => console.error("Failed to load districts", err));
  }, []);

  // Watch ward and district to disable/enable if needed or just use setValue
  
  const reverseGeocode = async (lat, lon) => {
    try {
      const lang = i18n && i18n.language ? i18n.language.split('-')[0].toLowerCase() : 'en';
      const cleanLang = ['en', 'ta', 'hi'].includes(lang) ? lang : 'en';
      const response = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lon}&zoom=18&addressdetails=1&accept-language=${cleanLang}`);
      const data = await response.json();
      if (data && data.address) {
        // Map address fields to Ward and District
        const ward = data.address.suburb || data.address.neighbourhood || data.address.county || data.address.village || '';
        const district = data.address.city || data.address.state_district || data.address.state || '';
        setValue('ward', ward);
        setValue('district', district);
        setValue('address', data.display_name || '');
      }
    } catch (error) {
      console.error("Reverse geocoding failed", error);
    }
  };

  function LocationMarker() {
    const map = useMap();
    
    useEffect(() => {
      if (hasLocation) {
        map.flyTo([coords.latitude, coords.longitude], 16);
      }
    }, [coords.latitude, coords.longitude, hasLocation, map]);

    useMapEvents({
      click(e) {
        const { lat, lng } = e.latlng;
        setCoords({ latitude: lat, longitude: lng });
        setHasLocation(true);
        reverseGeocode(lat, lng);
      },
    });

    return hasLocation ? <Marker position={[coords.latitude, coords.longitude]} /> : null;
  }

  // Map i18n language to SpeechRecognition BCP-47 tags
  const langMap = {
    'en': 'en-US',
    'ta': 'ta-IN',
    'hi': 'hi-IN'
  };
  const [voiceLang, setVoiceLang] = useState('en-US');

  useEffect(() => {
    // Update default voice language if app language changes
    setVoiceLang(langMap[i18n.language?.split('-')[0]] || 'en-US');
  }, [i18n.language]);

  const toggleListening = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      toast.error(t('voice_not_supported'));
      return;
    }

    if (isListening) {
      setIsListening(false);
      return; 
    }

    const recognition = new SpeechRecognition();
    recognition.lang = voiceLang;
    recognition.interimResults = false;
    
    recognition.onstart = () => setIsListening(true);
    
    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      const currentDesc = getValues('description') || '';
      setValue('description', (currentDesc + ' ' + transcript).trim(), { shouldValidate: true });
    };

    recognition.onerror = (event) => {
      toast.error(t('mic_error') + event.error);
      setIsListening(false);
    };

    recognition.onend = () => setIsListening(false);

    recognition.start();
  };

  const detectLocation = () => {
    if (!navigator.geolocation) {
      toast.error(t('geolocation_not_supported'));
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setCoords({ latitude: pos.coords.latitude, longitude: pos.coords.longitude });
        setHasLocation(true);
        reverseGeocode(pos.coords.latitude, pos.coords.longitude);
        toast.success(t('location_captured'));
      },
      () => toast.error(t('location_error')),
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 }
    );
  };

  const onSubmit = async (data) => {
    if (!image) {
      setPhotoError(true);
      toast.error("Please upload a photo before submitting the complaint.");
      return;
    }
    setPhotoError(false);
    setSubmitting(true);
    try {
      const formData = new FormData();

      // Map type to a readable title
      let title = 'Complaint Report';
      if (data.type === 'mosquito_breeding') {
        title = 'Mosquito Breeding';
      } else if (data.type === 'stagnant_water') {
        title = 'Stagnant Water';
      } else if (data.type === 'fever_cluster') {
        title = 'Fever Cluster';
      }
      formData.append('title', title);

      // Find matching ward and district IDs
      let finalWardId = null;
      let finalDistrictId = null;

      if (data.ward) {
        const matchedWard = wards.find(w => 
          w.name.toLowerCase().includes(data.ward.toLowerCase()) || 
          data.ward.toLowerCase().includes(w.name.toLowerCase())
        );
        if (matchedWard) {
          finalWardId = matchedWard.id;
          finalDistrictId = matchedWard.districtId || matchedWard.district_id;
        }
      }

      if (!finalDistrictId && data.district) {
        const matchedDistrict = districts.find(d => 
          d.name.toLowerCase().includes(data.district.toLowerCase()) || 
          data.district.toLowerCase().includes(d.name.toLowerCase())
        );
        if (matchedDistrict) {
          finalDistrictId = matchedDistrict.id;
        }
      }

      // Fallback to logged-in user's ward and district
      try {
        const userStr = localStorage.getItem('user');
        if (userStr) {
          const user = JSON.parse(userStr);
          if (!finalWardId && user.ward_id) finalWardId = user.ward_id;
          if (!finalDistrictId && user.district_id) finalDistrictId = user.district_id;
          if (finalWardId && !finalDistrictId) {
            const userWard = wards.find(w => w.id === finalWardId);
            if (userWard) finalDistrictId = userWard.districtId || userWard.district_id;
          }
        }
      } catch (e) {
        console.error("Error fallback to user ward/district", e);
      }

      // Append all form inputs
      Object.entries(data).forEach(([k, v]) => {
        if (v !== null && v !== undefined) {
          formData.append(k, v);
        }
      });

      formData.append('latitude', coords.latitude);
      formData.append('longitude', coords.longitude);
      if (finalWardId) formData.append('ward_id', finalWardId);
      if (finalDistrictId) formData.append('district_id', finalDistrictId);
      if (image) formData.append('image', image);

      await api.post('/complaints', formData, { headers: { 'Content-Type': 'multipart/form-data' } });
      toast.success(t('complaint_submitted'));
      navigate('/citizen/complaints');
    } catch (err) {
      toast.error(err.response?.data?.message || t('submission_failed'));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="card p-4 p-md-5 shadow-sm mx-auto mt-4 mb-5" style={{ maxWidth: 750 }}>
      <h3 className="fw-bold mb-4 text-center text-primary">{t('report_a_risk')}</h3>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="mb-3">
          <label className="form-label fw-semibold">{t('type_label')}</label>
          <select className="form-select" {...register('type', { required: true })}>
            <option value="mosquito_breeding">{t('mosquito_breeding')}</option>
            <option value="stagnant_water">{t('stagnant_water')}</option>
            <option value="fever_cluster">{t('fever_cluster')}</option>
          </select>
        </div>

        <div className="mb-4">
          <div className="d-flex justify-content-between align-items-center mb-2">
            <label className="form-label fw-semibold mb-0">{t('location_label')} <span className="text-danger">*</span></label>
            <button type="button" className="btn btn-sm btn-outline-primary rounded-pill" onClick={detectLocation}>
              <i className="bi bi-geo-alt-fill me-1"></i> Detect GPS
            </button>
          </div>
          <p className="text-muted small mb-2">{t('map_instructions')}</p>
          <div className="rounded overflow-hidden border border-secondary mb-3 position-relative" style={{ height: '250px' }}>
            <button 
              type="button"
              onClick={(e) => { e.preventDefault(); setIsSatellite(!isSatellite); }} 
              style={{ position: 'absolute', top: 10, right: 10, zIndex: 1000 }}
              className="btn btn-sm btn-light shadow-sm"
              title={isSatellite ? "Switch to Map View" : "Switch to Satellite View"}
            >
              {isSatellite ? <i className="bi bi-map text-primary"></i> : <i className="bi bi-globe text-success"></i>}
            </button>
            <MapContainer center={[coords.latitude, coords.longitude]} zoom={12} style={{ height: '100%', width: '100%' }} attributionControl={false}>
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
              <LocationMarker />
            </MapContainer>
          </div>
          
          
          <div className="mb-3">
            <label className="form-label small text-muted">{t('address_label')}</label>
            <textarea className="form-control bg-light" rows="2" {...register('address')} placeholder="Auto-filled Full Address"></textarea>
          </div>
          
          <div className="row g-3">
            <div className="col-md-6">
              <label className="form-label small text-muted">{t('ward_label')}</label>
              <input type="text" className="form-control bg-light" readOnly {...register('ward')} placeholder="Auto-filled Ward" />
            </div>
            <div className="col-md-6">
              <label className="form-label small text-muted">{t('district_label')}</label>
              <input type="text" className="form-control bg-light" readOnly {...register('district')} placeholder="Auto-filled District" />
            </div>
          </div>
        </div>
        <div className="mb-3">
          <div className="d-flex justify-content-between align-items-center mb-2">
            <label className="form-label mb-0">{t('desc_label')}</label>
            
            <div className="d-flex gap-2 align-items-center">
              <select 
                className="form-select form-select-sm bg-dark text-white border-secondary" 
                style={{ width: 'auto' }}
                value={voiceLang} 
                onChange={(e) => setVoiceLang(e.target.value)}
                disabled={isListening}
                title={t('select_voice_lang')}
              >
                <option value="en-US">{t('english_lang')}</option>
                <option value="ta-IN">{t('tamil_lang')}</option>
                <option value="hi-IN">{t('hindi_lang')}</option>
              </select>

              <button 
                type="button" 
                className={`btn btn-sm ${isListening ? 'btn-danger animate__animated animate__pulse animate__infinite' : 'btn-outline-primary'} rounded-pill d-flex align-items-center gap-1`}
                onClick={toggleListening}
                title={t('dictate_complaint')}
              >
                <i className={`bi ${isListening ? 'bi-mic-fill' : 'bi-mic'}`}></i>
                {isListening ? t('listening') : t('voice_type')}
              </button>
            </div>
            
          </div>
          <textarea
            className={`form-control ${errors.description ? 'is-invalid' : ''}`}
            rows="3"
            placeholder={t('desc_placeholder')}
            {...register('description', { required: t('desc_required') })}
          />
          {errors.description && <div className="invalid-feedback">{errors.description.message}</div>}
        </div>
        <div className="mb-3">
          <ImageUpload 
            onChange={(file) => {
              setImage(file);
              setPhotoError(false);
            }} 
            label={t('upload_photo')} 
          />
          {photoError && <div className="text-danger small mt-1">Please upload a photo before submitting the complaint.</div>}
        </div>
        <button className="btn btn-brand w-100" disabled={submitting}>
          {submitting ? t('submitting') : t('submit_complaint')}
        </button>
      </form>
    </div>
  );
}
