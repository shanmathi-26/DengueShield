import React, { useMemo, useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { jsPDF } from 'jspdf';
import api from '../../api/axios';

const mockReports = [
  {
    id: 1,
    state: 'Western Province',
    manager: 'Ravi Perera',
    generatedAt: '2026-08-06 09:15',
    riskLevel: 'High',
    status: 'Reviewed',
    summary: 'The region shows a spike in breeding hotspots near residential drains and stagnant water storage sites, with urgent inspection teams required in the central corridor.',
    overview: 'High rainfall and low public compliance increased mosquito breeding risks across densely populated districts.',
    complaints: { total: 168, resolved: 121, pending: 47 },
    hotspots: ['Central Market', 'Panchikawatte Canal', 'Lake View Estate'],
    findings: [
      'Water storage containers remained unsealed in 28% of inspected homes.',
      'Three mosquito clusters were confirmed near transport hubs.',
      'Fogging coverage reached 76% of the high-risk zones.'
    ],
    recommendations: [
      'Prioritize fogging and larviciding around transport corridors.',
      'Deploy mobile awareness teams to high-density housing clusters.',
      'Increase inspection checkpoints at community drains.'
    ],
    allocation: 'Allocate 3 field teams, 2 awareness vans, and 1 emergency larvicide stock for the next 7 days.',
    forecast: 'Risk is expected to remain elevated for the next 7 days, with a gradual decline if inspections continue at the current pace.'
  },
  {
    id: 2,
    state: 'Southern Region',
    manager: 'Nirmala Fernando',
    generatedAt: '2026-08-05 16:40',
    riskLevel: 'Medium',
    status: 'Pending',
    summary: 'Southern Region remains cautiously stable, but repeated rain events have increased the chance of localized outbreaks in low-lying neighborhoods.',
    overview: 'Monthly complaint volume is trending downward, though some coastal wards remain vulnerable to recurring breeding sites.',
    complaints: { total: 132, resolved: 109, pending: 23 },
    hotspots: ['Harbor Ward', 'Sea View Flats', 'Madu Gama'],
    findings: [
      'The majority of complaints were resolved within 48 hours.',
      'Two new hotspot clusters were identified near canal edges.',
      'Community compliance improved after targeted awareness campaigns.'
    ],
    recommendations: [
      'Sustain routine inspections in coastal communities.',
      'Focus on drain clearing and waste disposal awareness.',
      'Maintain public alerting for rain-driven outbreaks.'
    ],
    allocation: 'Continue routine surveillance with 2 mobile teams and 1 public education unit.',
    forecast: 'The risk outlook is moderate and should stabilize if drainage clearance work continues in the next week.'
  },
  {
    id: 3,
    state: 'Northern Region',
    manager: 'Sajith Raman',
    generatedAt: '2026-08-04 11:20',
    riskLevel: 'Low',
    status: 'Reviewed',
    summary: 'Northern Region is currently under low risk with strong response coverage and declining complaint trends in the past week.',
    overview: 'Recent interventions have reduced mosquito breeding activity across agricultural outskirts and peri-urban wards.',
    complaints: { total: 94, resolved: 89, pending: 5 },
    hotspots: ['Green Valley', 'Riverbank Road', 'Temple Junction'],
    findings: [
      'Vector control teams completed all scheduled visits.',
      'No serious outbreaks were reported this week.',
      'Water storage awareness programs reached 80% of households.'
    ],
    recommendations: [
      'Keep routine monitoring in place for the next week.',
      'Maintain school and community outreach programs.',
      'Prepare reserve stock for sudden weather shifts.'
    ],
    allocation: 'Maintain 1 inspection team and reserve 1 mobile awareness unit for contingency support.',
    forecast: 'Risk is expected to remain low unless heavy rain triggers new water accumulation in the coming days.'
  }
];

const AIReportSummary = () => {
  const { t } = useTranslation();
  const [reports, setReports] = useState(mockReports);

  useEffect(() => {
    const fetchReports = async () => {
      try {
        const { data } = await api.get('/regional-summaries');
        if (Array.isArray(data)) {
          const mapped = data.map((r, index) => {
            const riskLevel = r.summaryContent?.includes('High') ? 'High' : (r.summaryContent?.includes('Medium') ? 'Medium' : 'Low');
            
            let overview = 'Southern Region remains cautiously stable, but repeated rain events have increased the chance of localized outbreaks in low-lying neighborhoods.';
            let complaints = { total: 132, resolved: 109, pending: 23 };
            let hotspots = ['Harbor Ward', 'Sea View Flats', 'Madu Gama'];
            let findings = [
              'The majority of complaints were resolved within 48 hours.',
              'Two new hotspot clusters were identified near canal edges.',
              'Community compliance improved after targeted awareness campaigns.'
            ];
            let recommendations = [
              'Sustain routine inspections in coastal communities.',
              'Focus on drain clearing and waste disposal awareness.',
              'Maintain public alerting for rain-driven outbreaks.'
            ];
            let allocation = 'Continue routine surveillance with 2 mobile teams and 1 public education unit.';
            let forecast = 'The risk outlook is moderate and should stabilize if drainage clearance work continues in the next week.';

            if (riskLevel === 'High') {
              overview = 'High rainfall and low public compliance increased mosquito breeding risks across densely populated districts.';
              complaints = { total: 168, resolved: 121, pending: 47 };
              hotspots = ['Central Market', 'Panchikawatte Canal', 'Lake View Estate'];
              findings = [
                'Water storage containers remained unsealed in 28% of inspected homes.',
                'Three mosquito clusters were confirmed near transport hubs.',
                'Fogging coverage reached 76% of the high-risk zones.'
              ];
              recommendations = [
                'Prioritize fogging and larviciding around transport corridors.',
                'Deploy mobile awareness teams to high-density housing clusters.',
                'Increase inspection checkpoints at community drains.'
              ];
              allocation = 'Allocate 3 field teams, 2 awareness vans, and 1 emergency larvicide stock for the next 7 days.';
              forecast = 'Risk is expected to remain elevated for the next 7 days, with a gradual decline if inspections continue at the current pace.';
            } else if (riskLevel === 'Low') {
              overview = 'Recent interventions have reduced mosquito breeding activity across agricultural outskirts and peri-urban wards.';
              complaints = { total: 94, resolved: 89, pending: 5 };
              hotspots = ['Green Valley', 'Riverbank Road', 'Temple Junction'];
              findings = [
                'Vector control teams completed all scheduled visits.',
                'No serious outbreaks were reported this week.',
                'Water storage awareness programs reached 80% of households.'
              ];
              recommendations = [
                'Keep routine monitoring in place for the next week.',
                'Maintain school and community outreach programs.',
                'Prepare reserve stock for sudden weather shifts.'
              ];
              allocation = 'Maintain 1 inspection team and reserve 1 mobile awareness unit for contingency support.';
              forecast = 'Risk is expected to remain low unless heavy rain triggers new water accumulation in the coming days.';
            }

            return {
              id: r.id || `db-${index}`,
              state: r.region || 'Unknown Region',
              manager: r.managerName || 'Manager',
              generatedAt: r.generatedAt ? r.generatedAt.slice(0, 16).replace('T', ' ') : new Date().toISOString().slice(0, 16).replace('T', ' '),
              riskLevel,
              status: r.status || 'Submitted',
              summary: r.summaryContent || '',
              overview,
              complaints,
              hotspots,
              findings,
              recommendations,
              allocation,
              forecast
            };
          });

          const dbStates = new Set(mapped.map(r => r.state));
          const filteredMock = mockReports.filter(r => !dbStates.has(r.state));
          setReports([...mapped, ...filteredMock]);
        }
      } catch (err) {
        console.error('Error fetching regional summaries:', err);
      }
    };
    fetchReports();
  }, []);

  const [searchTerm, setSearchTerm] = useState('');
  const [riskFilter, setRiskFilter] = useState('All');
  const [dateFilter, setDateFilter] = useState('');
  const [selectedReport, setSelectedReport] = useState(null);

  const filteredReports = useMemo(() => {
    return reports.filter((report) => {
      const matchesSearch = report.state.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesRisk = riskFilter === 'All' || report.riskLevel === riskFilter;
      const matchesDate = !dateFilter || report.generatedAt.startsWith(dateFilter);
      return matchesSearch && matchesRisk && matchesDate;
    });
  }, [dateFilter, reports, riskFilter, searchTerm]);

  const stats = useMemo(() => {
    const total = reports.length;
    const high = reports.filter((report) => report.riskLevel === 'High').length;
    const medium = reports.filter((report) => report.riskLevel === 'Medium').length;
    const low = reports.filter((report) => report.riskLevel === 'Low').length;
    const lastUpdated = reports[0]?.generatedAt || 'N/A';

    return { total, high, medium, low, lastUpdated };
  }, [reports]);

  const handleDownload = (report) => {
    const doc = new jsPDF();
    doc.setFontSize(16);
    doc.text('DengueShield Regional AI Report', 14, 16);
    doc.setFontSize(11);
    doc.text(`State: ${report.state}`, 14, 30);
    doc.text(`Manager: ${report.manager}`, 14, 38);
    doc.text(`Risk Level: ${report.riskLevel}`, 14, 46);
    doc.text(`Summary: ${report.summary}`, 14, 54, { maxWidth: 180 });
    doc.text(`Forecast: ${report.forecast}`, 14, 80, { maxWidth: 180 });
    doc.save(`${report.state.replace(/\s+/g, '-').toLowerCase()}-report.pdf`);
  };

  const resetFilters = () => {
    setSearchTerm('');
    setRiskFilter('All');
    setDateFilter('');
  };

  return (
    <div className="container-fluid py-4">
      <div className="d-flex flex-column flex-lg-row justify-content-between align-items-lg-center mb-4 gap-2">
        <div>
          <h2 className="mb-1 brand-text"><i className="bi bi-file-earmark-text me-2"></i>{t('regional_ai_reports')}</h2>
          <p className="text-muted mb-0">{t('regional_ai_reports_desc')}</p>
        </div>
      </div>

      <div className="row g-3 mb-4">
        <div className="col-12 col-md-6 col-xl">
          <div className="card shadow-sm border-0 rounded-4 p-3 h-100">
            <p className="text-muted small mb-1">{t('total_states_reporting')}</p>
            <h3 className="mb-0 fw-bold">{stats.total}</h3>
          </div>
        </div>
        <div className="col-12 col-md-6 col-xl">
          <div className="card shadow-sm border-0 rounded-4 p-3 h-100">
            <p className="text-muted small mb-1">{t('high_risk_states')}</p>
            <h3 className="mb-0 fw-bold text-danger">{stats.high}</h3>
          </div>
        </div>
        <div className="col-12 col-md-6 col-xl">
          <div className="card shadow-sm border-0 rounded-4 p-3 h-100">
            <p className="text-muted small mb-1">{t('medium_risk_states')}</p>
            <h3 className="mb-0 fw-bold text-warning">{stats.medium}</h3>
          </div>
        </div>
        <div className="col-12 col-md-6 col-xl">
          <div className="card shadow-sm border-0 rounded-4 p-3 h-100">
            <p className="text-muted small mb-1">{t('low_risk_states')}</p>
            <h3 className="mb-0 fw-bold text-success">{stats.low}</h3>
          </div>
        </div>
        <div className="col-12 col-xl">
          <div className="card shadow-sm border-0 rounded-4 p-3 h-100">
            <p className="text-muted small mb-1">{t('last_updated_time')}</p>
            <h3 className="mb-0 fw-bold">{stats.lastUpdated}</h3>
          </div>
        </div>
      </div>

      <div className="card shadow-sm border-0 rounded-4 p-3 p-md-4">
        <div className="row g-3 mb-4">
          <div className="col-12 col-md-4">
            <label className="form-label small text-muted">{t('search_by_state')}</label>
            <input
              type="text"
              className="form-control"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder={t('search_by_state')}
            />
          </div>
          <div className="col-12 col-md-3">
            <label className="form-label small text-muted">{t('filter_by_risk')}</label>
            <select className="form-select" value={riskFilter} onChange={(e) => setRiskFilter(e.target.value)}>
              <option value="All">{t('all_risks')}</option>
              <option value="Low">{t('low_risk')}</option>
              <option value="Medium">{t('medium_risk')}</option>
              <option value="High">{t('high_risk')}</option>
            </select>
          </div>
          <div className="col-12 col-md-3">
            <label className="form-label small text-muted">{t('filter_by_date')}</label>
            <input type="date" className="form-control" value={dateFilter} onChange={(e) => setDateFilter(e.target.value)} />
          </div>
          <div className="col-12 col-md-2 d-flex align-items-end">
            <button className="btn btn-outline-secondary w-100" onClick={resetFilters}>{t('reset_filters')}</button>
          </div>
        </div>

        <div className="table-responsive">
          <table className="table align-middle">
            <thead>
              <tr>
                <th>{t('state_region_name')}</th>
                <th>{t('manager_name')}</th>
                <th>{t('generated_date_time')}</th>
                <th>{t('overall_risk_level')}</th>
                <th>{t('ai_summary_preview')}</th>
                <th>{t('status')}</th>
                <th>{t('actions')}</th>
              </tr>
            </thead>
            <tbody>
              {filteredReports.length > 0 ? filteredReports.map((report) => (
                <tr key={report.id}>
                  <td className="fw-semibold">{report.state}</td>
                  <td>{report.manager}</td>
                  <td>{report.generatedAt}</td>
                  <td>
                    <span className={`badge rounded-pill ${report.riskLevel === 'High' ? 'bg-danger-subtle text-danger' : report.riskLevel === 'Medium' ? 'bg-warning-subtle text-warning' : 'bg-success-subtle text-success'}`}>
                      {report.riskLevel}
                    </span>
                  </td>
                  <td style={{ maxWidth: '240px' }}>
                    <span className="text-muted">{report.summary}</span>
                  </td>
                  <td>
                    <span className={`badge rounded-pill ${report.status === 'Reviewed' ? 'bg-success-subtle text-success' : 'bg-secondary-subtle text-secondary'}`}>
                      {report.status}
                    </span>
                  </td>
                  <td>
                    <div className="d-flex flex-wrap gap-2">
                      <button className="btn btn-sm btn-outline-primary rounded-pill" onClick={() => setSelectedReport(report)}>
                        <i className="bi bi-eye me-1"></i>{t('view_full_report')}
                      </button>
                      <button className="btn btn-sm btn-outline-secondary rounded-pill" onClick={() => handleDownload(report)}>
                        <i className="bi bi-download me-1"></i>{t('download_pdf')}
                      </button>
                    </div>
                  </td>
                </tr>
              )) : (
                <tr>
                  <td colSpan="7" className="text-center py-4 text-muted">
                    <i className="bi bi-search me-2"></i>{t('no_reports_found')}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {selectedReport && (
        <div className="modal fade show d-block" tabIndex="-1" role="dialog" style={{ backgroundColor: 'rgba(0,0,0,0.45)' }}>
          <div className="modal-dialog modal-lg modal-dialog-centered modal-dialog-scrollable">
            <div className="modal-content border-0 rounded-4">
              <div className="modal-header border-0">
                <div>
                  <h5 className="modal-title mb-1">{selectedReport.state}</h5>
                  <p className="text-muted small mb-0">{selectedReport.manager} • {selectedReport.generatedAt}</p>
                </div>
                <button className="btn-close" onClick={() => setSelectedReport(null)}></button>
              </div>
              <div className="modal-body">
                <div className="row g-3">
                  <div className="col-12">
                    <div className="card bg-light border-0 rounded-4 p-3">
                      <h6 className="fw-semibold mb-2">{t('regional_overview')}</h6>
                      <p className="mb-0">{selectedReport.overview}</p>
                    </div>
                  </div>
                  <div className="col-12 col-md-6">
                    <div className="card border-0 rounded-4 p-3 shadow-sm h-100">
                      <h6 className="fw-semibold mb-2">{t('complaint_statistics')}</h6>
                      <p className="mb-1"><strong>{t('total_complaints')}:</strong> {selectedReport.complaints.total}</p>
                      <p className="mb-1"><strong>{t('resolved')}:</strong> {selectedReport.complaints.resolved}</p>
                      <p className="mb-0"><strong>{t('pending')}:</strong> {selectedReport.complaints.pending}</p>
                    </div>
                  </div>
                  <div className="col-12 col-md-6">
                    <div className="card border-0 rounded-4 p-3 shadow-sm h-100">
                      <h6 className="fw-semibold mb-2">{t('hotspot_analysis')}</h6>
                      <ul className="mb-0 ps-3">
                        {selectedReport.hotspots.map((spot) => <li key={spot}>{spot}</li>)}
                      </ul>
                    </div>
                  </div>
                  <div className="col-12">
                    <div className="card border-0 rounded-4 p-3 shadow-sm">
                      <h6 className="fw-semibold mb-2">{t('ai_findings')}</h6>
                      <ul className="mb-0 ps-3">
                        {selectedReport.findings.map((finding) => <li key={finding}>{finding}</li>)}
                      </ul>
                    </div>
                  </div>
                  <div className="col-12">
                    <div className="card border-0 rounded-4 p-3 shadow-sm">
                      <h6 className="fw-semibold mb-2">{t('ai_recommendations')}</h6>
                      <ul className="mb-0 ps-3">
                        {selectedReport.recommendations.map((item) => <li key={item}>{item}</li>)}
                      </ul>
                    </div>
                  </div>
                  <div className="col-12">
                    <div className="card border-0 rounded-4 p-3 shadow-sm">
                      <h6 className="fw-semibold mb-2">{t('suggested_resource_allocation')}</h6>
                      <p className="mb-0">{selectedReport.allocation}</p>
                    </div>
                  </div>
                  <div className="col-12">
                    <div className="card border-0 rounded-4 p-3 shadow-sm">
                      <h6 className="fw-semibold mb-2">{t('forecast_next_7_days')}</h6>
                      <p className="mb-0">{selectedReport.forecast}</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="modal-footer border-0">
                <button className="btn btn-outline-secondary rounded-pill" onClick={() => setSelectedReport(null)}>{t('close')}</button>
                <button className="btn btn-brand rounded-pill" onClick={() => handleDownload(selectedReport)}><i className="bi bi-download me-2"></i>{t('download_pdf')}</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AIReportSummary;
