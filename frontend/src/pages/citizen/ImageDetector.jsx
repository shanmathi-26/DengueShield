import React, { useState, useRef, useEffect } from 'react';
import axios from '../../api/axios';
import { toast } from 'react-toastify';
import { useTranslation } from 'react-i18next';

const ImageDetector = () => {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [isCameraActive, setIsCameraActive] = useState(false);
  const { t } = useTranslation();

  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const streamRef = useRef(null);

  useEffect(() => {
    return () => stopCamera(); // Cleanup on unmount
  }, []);

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { facingMode: 'environment' } 
      });
      videoRef.current.srcObject = stream;
      streamRef.current = stream;
      setIsCameraActive(true);
      setFile(null);
      setPreview(null);
      setResult(null);
    } catch (err) {
      toast.error(t('camera_error'));
    }
  };

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
    }
    setIsCameraActive(false);
  };

  const captureFrame = () => {
    if (!videoRef.current || !canvasRef.current) return;
    
    const video = videoRef.current;
    const canvas = canvasRef.current;
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    
    const ctx = canvas.getContext('2d');
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
    
    canvas.toBlob((blob) => {
      const file = new File([blob], "scan.jpg", { type: "image/jpeg" });
      setPreview(URL.createObjectURL(blob));
      setFile(file);
      stopCamera();
      // Auto scan after capture
      handleScan(file);
    }, 'image/jpeg', 0.8);
  };

  const handleFileChange = (e) => {
    const selected = e.target.files[0];
    if (selected) {
      setFile(selected);
      setPreview(URL.createObjectURL(selected));
      setResult(null);
      if (isCameraActive) stopCamera();
    }
  };

  const handleScan = async (targetFile = file) => {
    if (!targetFile) return;
    
    setLoading(true);
    const formData = new FormData();
    formData.append('image', targetFile);

    try {
      const res = await axios.post('/ai/detect-image', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      
      if (res.data.success) {
        setResult(res.data);
      } else {
        toast.error(res.data.message || 'Detection failed');
      }
    } catch (err) {
      toast.error('Error connecting to AI vision service');
    } finally {
      setLoading(false);
    }
  };

  const getResultUI = (label) => {
    if (label.includes('Water') || label.includes('Breeding')) return { color: 'danger', icon: 'bi-droplet-fill' };
    if (label.includes('Garbage')) return { color: 'warning', icon: 'bi-trash-fill' };
    return { color: 'success', icon: 'bi-check-circle-fill' };
  };

  return (
    <div className="container-fluid py-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="mb-0 brand-text"><i className="bi bi-camera me-2"></i>{t('ar_scanner')}</h2>
        {!isCameraActive && (
          <button className="btn btn-brand rounded-pill px-4 shadow-sm" onClick={startCamera}>
            <i className="bi bi-webcam me-2"></i>{t('live_camera')}
          </button>
        )}
      </div>
      <p className="text-muted">{t('scanner_desc')}</p>
      
      <div className="row justify-content-center">
        <div className="col-md-8 col-lg-6">
          <div className="card shadow-sm border-0 rounded-4 text-center p-4">
            
            {/* AR Live Camera View */}
            <div className={isCameraActive ? 'd-block' : 'd-none'}>
              <div className="scanner-container mb-4">
                <video ref={videoRef} autoPlay playsInline className="scanner-video"></video>
                <div className="scanner-overlay">
                  <div className="scanner-crosshair"></div>
                  <div className="scanner-laser"></div>
                  <div className="position-absolute bottom-0 start-50 translate-middle-x mb-3 text-white fw-bold" style={{ textShadow: '0 2px 4px rgba(0,0,0,0.8)' }}>
                    <span className="spinner-grow spinner-grow-sm text-danger me-2"></span>
                    {t('analyzing_env')}
                  </div>
                </div>
              </div>
              <button className="btn btn-danger btn-lg rounded-pill px-5 shadow mb-3 animate__animated animate__pulse animate__infinite" onClick={captureFrame}>
                <i className="bi bi-record-circle me-2"></i>{t('capture_analyze')}
              </button>
              <br/>
              <button className="btn btn-sm btn-link text-muted" onClick={stopCamera}>{t('cancel_camera')}</button>
            </div>

            {/* Static File Upload View */}
            {!isCameraActive && (
              <>
                <div 
                  className="border-dashed rounded-4 p-5 mb-4 position-relative bg-light"
                  style={{ border: '2px dashed var(--theme-border)', cursor: 'pointer' }}
                  onClick={() => document.getElementById('imageUpload').click()}
                >
                  {preview ? (
                    <img src={preview} alt="Preview" className="img-fluid rounded" style={{ maxHeight: '300px', objectFit: 'cover' }} />
                  ) : (
                    <div className="py-4">
                      <i className="bi bi-cloud-arrow-up text-brand" style={{ fontSize: '4rem', color: 'var(--brand-primary)' }}></i>
                      <h5 className="mt-3 fw-bold">{t('tap_upload')}</h5>
                      <p className="text-secondary small fw-medium">{t('max_5mb')}</p>
                    </div>
                  )}
                  <input type="file" id="imageUpload" className="d-none" accept="image/*" onChange={handleFileChange} />
                </div>

                {file && !result && (
                  <button 
                    className="btn btn-brand px-5 py-2 rounded-pill shadow-sm"
                    onClick={() => handleScan(file)}
                    disabled={loading}
                  >
                    {loading ? (
                      <><span className="spinner-border spinner-border-sm me-2"></span> {t('analyzing_pixels')}</>
                    ) : (
                      <><i className="bi bi-search me-2"></i> {t('scan_image')}</>
                    )}
                  </button>
                )}
              </>
            )}

            {/* Hidden Canvas for Frame Capture */}
            <canvas ref={canvasRef} className="d-none"></canvas>

            {/* Results */}
            {result && (
              <div className="animate__animated animate__fadeInUp mt-3">
                <div className={`alert bg-${getResultUI(result.detected_label).color} bg-opacity-10 border-${getResultUI(result.detected_label).color} border rounded-3 p-4`}>
                  <h4 className={`text-${getResultUI(result.detected_label).color} mb-2`}>
                    <i className={`bi ${getResultUI(result.detected_label).icon} me-2`}></i>
                    {result.detected_label}
                  </h4>
                  <div className="d-flex align-items-center justify-content-center mt-3">
                    <div className="progress w-75 me-3" style={{ height: '10px' }}>
                      <div 
                        className={`progress-bar bg-${getResultUI(result.detected_label).color}`}
                        style={{ width: `${result.confidence}%` }}
                      ></div>
                    </div>
                    <span className="fw-bold">{result.confidence}%</span>
                  </div>
                  <p className="small text-muted mt-2 mb-0">{t('ai_confidence')}</p>
                </div>
                
                <button className="btn btn-outline-secondary rounded-pill mt-3 px-4" onClick={() => { setFile(null); setPreview(null); setResult(null); }}>
                  <i className="bi bi-arrow-counterclockwise me-2"></i>{t('scan_another')}
                </button>
              </div>
            )}

          </div>
        </div>
      </div>
    </div>
  );
};

export default ImageDetector;
