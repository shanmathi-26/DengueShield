import React, { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import api from '../../api/axios';
import { useAuth } from '../../context/AuthContext';

export default function ManagerAISummary() {
  const { user } = useAuth();
  const [districts, setDistricts] = useState([]);
  const [selectedState, setSelectedState] = useState('');
  const [selectedDistrict, setSelectedDistrict] = useState(null);
  const [summary, setSummary] = useState('');
  const [generatedAt, setGeneratedAt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [isSending, setIsSending] = useState(false);

  useEffect(() => {
    api.get('/wards/districts')
      .then(({ data }) => {
        setDistricts(data.districts || []);
      })
      .catch(() => {});
  }, []);

  const filteredDistricts = districts.filter(d => d.state === selectedState);

  const handleGenerate = async () => {
    if (!selectedState) {
      toast.error('Please select a state.');
      return;
    }
    if (!selectedDistrict) {
      toast.error('Please select a district.');
      return;
    }

    setIsGenerating(true);
    try {
      const { data } = await api.post('/ai/report-summary', {
        state: selectedState,
        district_id: selectedDistrict.id,
        district_name: selectedDistrict.name,
        manager: user?.name || 'Manager'
      });

      const generatedSummary = data?.summary || data?.result?.summary || data?.summaryText || data?.message || '';
      if (generatedSummary) {
        setSummary(generatedSummary);
        setGeneratedAt(new Date().toISOString().slice(0, 19));
        toast.success('AI summary generated successfully.');
      } else {
        throw new Error('No summary returned');
      }
    } catch (error) {
      toast.error('AI service was unavailable or failed to process the request.');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSendToAdmin = async () => {
    if (!summary) {
      toast.error('Generate an AI summary before sending it to Admin.');
      return;
    }

    setIsSending(true);
    try {
      const regionLabel = selectedDistrict ? `${selectedDistrict.name}, ${selectedState}` : selectedState;
      const { data } = await api.post('/regional-summaries/submit', {
        summary,
        region: regionLabel,
        generatedAt: generatedAt || new Date().toISOString().slice(0, 19)
      });

      if (data?.success) {
        toast.success(data.message || 'Regional AI Summary sent to Admin successfully.');
      } else {
        toast.error(data?.message || 'Unable to send the summary right now.');
      }
    } catch (error) {
      const message = error?.response?.data?.message || 'Unable to send the summary right now.';
      toast.error(message);
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div className="container-fluid py-4">
      <div className="card shadow-sm border-0 rounded-4 p-3 p-md-4">
        <div className="d-flex flex-column flex-lg-row justify-content-between align-items-lg-center mb-4 gap-2">
          <div>
            <h2 className="mb-1 brand-text"><i className="bi bi-file-earmark-text me-2"></i>AI Summary</h2>
            <p className="text-muted mb-0">Generate a regional summary and send it to the Admin for review.</p>
          </div>
        </div>

        <div className="row g-3 mb-4 align-items-end">
          <div className="col-12 col-md-4">
            <label className="form-label fw-bold small text-muted">Select State</label>
            <select 
              className="form-select"
              value={selectedState}
              onChange={(e) => {
                setSelectedState(e.target.value);
                setSelectedDistrict(null);
                setSummary('');
              }}
            >
              <option value="">-- Choose State --</option>
              {[...new Set(districts.map(d => d.state))].map(state => (
                <option key={state} value={state}>{state}</option>
              ))}
            </select>
          </div>

          <div className="col-12 col-md-4">
            <label className="form-label fw-bold small text-muted">Assign District</label>
            <select 
              className="form-select"
              disabled={!selectedState}
              value={selectedDistrict?.id || ''}
              onChange={(e) => {
                const dist = filteredDistricts.find(d => String(d.id) === String(e.target.value));
                setSelectedDistrict(dist || null);
                setSummary('');
              }}
            >
              <option value="">-- Select Assigned District --</option>
              {filteredDistricts.map(d => (
                <option key={d.id} value={d.id}>{d.name}</option>
              ))}
            </select>
          </div>

          <div className="col-12 col-md-4">
            <button className="btn btn-brand rounded-pill px-4 w-100 py-2 fw-bold" onClick={handleGenerate} disabled={isGenerating}>
              {isGenerating ? 'Generating...' : 'Generate AI Summary'}
            </button>
          </div>
        </div>

        {summary ? (
          <div className="border rounded-4 p-3 bg-light">
            <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-2 mb-3">
              <div>
                <h5 className="fw-semibold mb-1">Generated Summary for {selectedDistrict?.name}</h5>
                <p className="text-muted small mb-0">Generated on {generatedAt ? new Date(generatedAt).toLocaleString() : 'just now'}</p>
              </div>
              <button className="btn btn-outline-primary rounded-pill px-4 fw-bold" onClick={handleSendToAdmin} disabled={isSending}>
                {isSending ? 'Sending...' : 'Send to Admin'}
              </button>
            </div>
            <p className="mb-0" style={{ whiteSpace: 'pre-line' }}>{summary}</p>
          </div>
        ) : (
          <div className="border rounded-4 p-4 text-center text-muted">
            Select state and district to generate summary report.
          </div>
        )}
      </div>
    </div>
  );
}
