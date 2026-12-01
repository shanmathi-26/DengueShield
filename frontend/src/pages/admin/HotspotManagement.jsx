import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'react-toastify';
import { useTranslation } from 'react-i18next';
import api from '../../api/axios';
import Loader from '../../components/Loader';
import Modal from '../../components/Modal';
import ConfirmDialog from '../../components/ConfirmDialog';
import RiskMap from '../../components/RiskMap';

export default function HotspotManagement() {
  const [hotspots, setHotspots] = useState(null);
  const [wards, setWards] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [confirmId, setConfirmId] = useState(null);
  const { register, handleSubmit, reset } = useForm();
  const { t } = useTranslation();

  const load = () => api.get('/hotspots').then(({ data }) => setHotspots(data.hotspots)).catch(() => {});
  useEffect(() => {
    load();
    api.get('/wards').then(({ data }) => setWards(data.wards)).catch(() => {});
  }, []);

  const onCreate = async (data) => {
    try {
      const selectedWard = wards.find(w => String(w.id) === String(data.ward_id));
      const wardName = selectedWard ? selectedWard.name : (data.ward_id ? `Ward ${data.ward_id}` : 'Hotspot Area');
      const score = Number(data.risk_score || 50);
      const riskLevel = score >= 70 ? 'High' : score >= 35 ? 'Medium' : 'Low';

      const payload = {
        name: wardName,
        ward_id: data.ward_id,
        latitude: parseFloat(data.latitude),
        longitude: parseFloat(data.longitude),
        risk_score: score,
        risk_level: riskLevel,
        case_count: parseInt(data.case_count || 0, 10),
        cases_count: parseInt(data.case_count || 0, 10)
      };

      await api.post('/hotspots', payload);
      toast.success(t('hotspot_added'));
      setShowModal(false);
      reset();
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || t('creation_failed'));
    }
  };

  const handleDelete = async () => {
    await api.delete(`/hotspots/${confirmId}`);
    toast.success(t('hotspot_removed'));
    setConfirmId(null);
    load();
  };

  if (!hotspots) return <Loader />;

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h3 className="fw-bold">{t('hotspot_management')}</h3>
        <button className="btn btn-brand" onClick={() => setShowModal(true)}>{t('add_hotspot')}</button>
      </div>

      <RiskMap hotspots={hotspots} />

      <div className="table-responsive mt-4">
        <table className="table table-hover bg-white">
          <thead><tr><th>{t('ward')}</th><th>{t('risk_score')}</th><th>{t('risk_level')}</th><th>{t('cases')}</th><th></th></tr></thead>
          <tbody>
            {hotspots.map((h) => (
              <tr key={h.id}>
                <td>{h.ward_name}</td><td>{h.risk_score}</td>
                <td className={`risk-${h.risk_level}`}>{h.risk_level}</td><td>{h.case_count}</td>
                <td><button className="btn btn-sm btn-outline-danger" onClick={() => setConfirmId(h.id)}>{t('delete')}</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Modal show={showModal} title={t('add_hotspot')} onClose={() => setShowModal(false)}>
        <form onSubmit={handleSubmit(onCreate)}>
          <div className="mb-2">
            <select className="form-select" {...register('ward_id', { required: true })}>
              <option value="">{t('select_ward')}</option>
              {wards.map((w) => <option key={w.id} value={w.id}>{w.name}</option>)}
            </select>
          </div>
          <div className="mb-2"><input className="form-control" placeholder={t('latitude')} {...register('latitude', { required: true })} /></div>
          <div className="mb-2"><input className="form-control" placeholder={t('longitude')} {...register('longitude', { required: true })} /></div>
          <div className="mb-2"><input type="number" className="form-control" placeholder={t('risk_score_placeholder')} {...register('risk_score', { required: true })} /></div>
          <div className="mb-2"><input type="number" className="form-control" placeholder={t('case_count')} {...register('case_count')} /></div>
          <button className="btn btn-brand w-100 mt-2">{t('add_hotspot')}</button>
        </form>
      </Modal>
      <ConfirmDialog show={!!confirmId} message={t('confirm_remove_hotspot')} onConfirm={handleDelete} onCancel={() => setConfirmId(null)} />
    </div>
  );
}
