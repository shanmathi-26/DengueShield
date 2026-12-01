import React, { useEffect, useState } from 'react';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, PointElement, LineElement, ArcElement, Title, Tooltip, Legend } from 'chart.js';
import { Bar } from 'react-chartjs-2';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import { useTranslation } from 'react-i18next';
import api from '../../api/axios';
import Loader from '../../components/Loader';

// Register Chart.js components
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  ArcElement,
  Title,
  Tooltip,
  Legend
);


export default function Analytics() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const { t } = useTranslation();

  useEffect(() => {
    let active = true;

    const loadStats = async () => {
      try {
        const { data } = await api.get('/dashboard/admin');
        if (active) setStats(data);
      } catch (err) {
        if (active) setError(err.response?.data?.message || 'Unable to load analytics data.');
      } finally {
        if (active) setLoading(false);
      }
    };

    loadStats();
    return () => { active = false; };
  }, []);

  const generatePDF = () => {
    if (!stats) return;
    const doc = new jsPDF();
    
    // Header
    doc.setFontSize(22);
    doc.setTextColor(14, 124, 102); // Brand primary
    doc.text('DengueShield Analytics Report', 14, 22);
    
    doc.setFontSize(11);
    doc.setTextColor(100);
    doc.text(`Generated on: ${new Date().toLocaleString()}`, 14, 30);
    
    // Officer Performance Table
    doc.setFontSize(14);
    doc.setTextColor(40);
    doc.text(t('officer_performance'), 14, 45);
    
    const tableData = stats.officerPerf.map(o => [o.officer, o.assigned, o.resolved]);
    autoTable(doc, {
      startY: 50,
      head: [[t('officer_name_col'), t('assigned_complaints_col'), t('resolved_complaints_col')]],
      body: tableData,
      theme: 'grid',
      headStyles: { fillColor: [14, 124, 102] }
    });
    
    // Ward Distribution
    const finalY = doc.lastAutoTable.finalY || 50;
    doc.text(t('ward_wise_case_distribution'), 14, finalY + 15);
    
    const wardData = stats.wardWise.map(w => [w.ward, w.cases]);
    autoTable(doc, {
      startY: finalY + 20,
      head: [[t('ward_location_col'), t('total_cases_reported_col')]],
      body: wardData,
      theme: 'grid',
      headStyles: { fillColor: [14, 124, 102] }
    });

    doc.save('DengueShield_Report.pdf');
  };

  if (loading) return <Loader />;
  if (error) return <div className="alert alert-danger">{error}</div>;
  if (!stats) return null;

  return (
    <div className="container-fluid px-0">
      <div className="d-flex justify-content-between align-items-end mb-4">
        <div>
          <h2 className="fw-bolder mb-1">{t('analytics_reports')}</h2>
          <p className="text-muted mb-0">{t('system_wide_stats')}</p>
        </div>
        <button className="btn btn-primary" onClick={generatePDF}>
          <i className="bi bi-file-earmark-pdf me-2"></i> {t('export_to_pdf')}
        </button>
      </div>
      <div className="card stat-card p-3 mb-4">
        <h6>{t('ward_wise_case_distribution')}</h6>
        <Bar data={{
          labels: stats.wardWise.map((w) => w.ward),
          datasets: [{ label: 'Cases', data: stats.wardWise.map((w) => w.cases), backgroundColor: '#0e7c66' }]
        }} />
      </div>
      <div className="card stat-card p-3">
        <h6>{t('officer_performance')}</h6>
        <table className="table">
          <thead><tr><th>{t('officer_name_col')}</th><th>{t('assigned_complaints_col')}</th><th>{t('resolved_complaints_col')}</th></tr></thead>
          <tbody>
            {stats.officerPerf.map((o, idx) => (
              <tr key={idx}><td>{o.officer}</td><td>{o.assigned}</td><td>{o.resolved}</td></tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
