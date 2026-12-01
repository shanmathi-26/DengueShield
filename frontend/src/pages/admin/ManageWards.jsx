import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'react-toastify';
import { useTranslation } from 'react-i18next';
import api from '../../api/axios';
import Loader from '../../components/Loader';
import Modal from '../../components/Modal';
import ConfirmDialog from '../../components/ConfirmDialog';

export default function ManageWards() {
  const [wards, setWards] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [confirmId, setConfirmId] = useState(null);
  const { register, handleSubmit, reset } = useForm();
  const { t } = useTranslation();

  const load = () => api.get('/wards').then(({ data }) => setWards(data.wards)).catch(() => {});
  useEffect(() => { load(); }, []);

  const onCreate = async (data) => {
    try {
      await api.post('/wards', data);
      toast.success(t('ward_created'));
      setShowModal(false);
      reset();
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || t('creation_failed'));
    }
  };

  const handleDelete = async () => {
    await api.delete(`/wards/${confirmId}`);
    toast.success(t('ward_deleted'));
    setConfirmId(null);
    load();
  };

  if (!wards) return <Loader />;

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h3 className="fw-bold">{t('manage_wards')}</h3>
        <button className="btn btn-brand" onClick={() => setShowModal(true)}>+ {t('add_ward')}</button>
      </div>
      <div className="table-responsive">
        <table className="table table-hover bg-white">
          <thead><tr><th>{t('name')}</th><th>{t('city')}</th><th>{t('population')}</th><th>{t('coordinates')}</th><th></th></tr></thead>
          <tbody>
            {wards.map((w) => {
              const coordinates = [w.latitude, w.longitude].filter((value) => value !== null && value !== undefined && value !== '').join(', ');
              return (
                <tr key={w.id}>
                  <td>{w.name}</td>
                  <td>{w.city ?? ''}</td>
                  <td>{w.population ?? ''}</td>
                  <td>{coordinates}</td>
                  <td><button className="btn btn-sm btn-outline-danger" onClick={() => setConfirmId(w.id)}>{t('delete')}</button></td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <Modal show={showModal} title={t('add_ward')} onClose={() => setShowModal(false)}>
        <form onSubmit={handleSubmit(onCreate)}>
          <div className="mb-2"><input className="form-control" placeholder={t('ward_name')} {...register('name', { required: true })} /></div>
          <div className="mb-2"><input className="form-control" placeholder={t('city')} {...register('city', { required: true })} /></div>
          <div className="mb-2"><input type="number" className="form-control" placeholder={t('population')} {...register('population')} /></div>
          <div className="mb-2"><input className="form-control" placeholder={t('latitude')} {...register('latitude')} /></div>
          <div className="mb-2"><input className="form-control" placeholder={t('longitude')} {...register('longitude')} /></div>
          <button className="btn btn-brand w-100 mt-2">{t('create_ward')}</button>
        </form>
      </Modal>
      <ConfirmDialog show={!!confirmId} message={t('delete_confirm')} onConfirm={handleDelete} onCancel={() => setConfirmId(null)} />
    </div>
  );
}
