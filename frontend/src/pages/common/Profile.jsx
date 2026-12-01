import React, { useEffect, useState, useRef } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'react-toastify';
import { useTranslation } from 'react-i18next';
import api from '../../api/axios';
import Loader from '../../components/Loader';
import { useAuth } from '../../context/AuthContext';

export default function Profile() {
  const { register, handleSubmit, reset } = useForm();
  const [userProfile, setUserProfile] = useState(null);
  const [avatar, setAvatar] = useState(null);
  const [districts, setDistricts] = useState([]);
  const [wards, setWards] = useState([]);
  const [isEditing, setIsEditing] = useState(false);
  const { t } = useTranslation();
  const fileInputRef = useRef(null);

  useEffect(() => {
    api.get('/auth/me')
      .then(({ data }) => {
        setUserProfile(data.user);
        reset(data.user);
        const savedAvatar = localStorage.getItem(`avatar_${data.user.id}`);
        if (savedAvatar) setAvatar(savedAvatar);
      })
      .catch(() => {});

    api.get('/wards/districts')
      .then(({ data }) => setDistricts(data.districts || []))
      .catch(() => {});
    api.get('/wards')
      .then(({ data }) => setWards(data.wards || []))
      .catch(() => {});
  }, [reset]);

  const onSubmit = async (data) => {
    try {
      await api.put(`/users/${userProfile.id}`, data);
      toast.success(t('profile_update_success') || 'Profile updated successfully!');
      setUserProfile(prev => ({ ...prev, ...data }));
      setIsEditing(false);
    } catch (err) {
      toast.error(err.response?.data?.message || t('update_failed') || 'Failed to update profile');
    }
  };

  const handleAvatarChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setAvatar(reader.result);
        localStorage.setItem(`avatar_${userProfile.id}`, reader.result);
        toast.success(t('avatar_updated') || 'Profile picture updated successfully!');
        window.dispatchEvent(new Event('avatar-updated'));
      };
      reader.readAsDataURL(file);
    }
  };

  if (!userProfile) return <Loader />;

  // Dynamic formatting & fields mapping
  const getRoleBadge = (role) => {
    const mapping = {
      citizen: { label: 'Citizen', color: 'bg-success bg-opacity-10 text-success border border-success border-opacity-20' },
      officer: { label: 'Health Officer', color: 'bg-primary bg-opacity-10 text-primary border border-primary border-opacity-20' },
      employee: { label: 'Field Employee', color: 'bg-warning bg-opacity-10 text-warning border border-warning border-opacity-20' },
      manager: { label: 'Manager', color: 'bg-info bg-opacity-10 text-info border border-info border-opacity-20' },
      admin: { label: 'Admin', color: 'bg-danger bg-opacity-10 text-danger border border-danger border-opacity-20' }
    };
    return mapping[role] || { label: role, color: 'bg-secondary bg-opacity-10 text-secondary' };
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'Not available';
    try {
      const d = new Date(dateString);
      return d.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
    } catch {
      return dateString;
    }
  };

  const roleInfo = getRoleBadge(userProfile.role);
  const districtName = districts.find(d => String(d.id) === String(userProfile.district_id))?.name || 'Not assigned yet';
  const wardName = wards.find(w => w.id === userProfile.ward_id)?.name || 'Not assigned yet';

  let idLabel = 'USER ID';
  let idValue = `DS-${String(userProfile.id).padStart(4, '0')}`;
  
  if (userProfile.role === 'officer') {
    idLabel = 'OFFICER ID';
    idValue = `OFF-${String(userProfile.id).padStart(3, '0')}`;
  } else if (userProfile.role === 'employee') {
    idLabel = 'EMPLOYEE ID';
    idValue = `EMP-${String(userProfile.id).padStart(3, '0')}`;
  } else if (userProfile.role === 'manager') {
    idLabel = 'MANAGER ID';
    idValue = `MGR-${String(userProfile.id).padStart(3, '0')}`;
  } else if (userProfile.role === 'admin') {
    idLabel = 'ADMIN ID';
    idValue = `ADM-${String(userProfile.id).padStart(3, '0')}`;
  }

  let wardLabel = 'WARD';
  let wardValue = wardName;
  let districtValue = districtName;

  if (userProfile.role === 'officer') {
    wardLabel = 'ASSIGNED WARDS';
    wardValue = wards
      .filter(w => String(w.districtId) === String(userProfile.district_id))
      .map(w => w.name)
      .join(', ') || 'None';
  } else if (userProfile.role === 'employee') {
    wardLabel = 'ASSIGNED WARD';
    // Use the ward's district for field employee if userProfile.district_id is null
    const w = wards.find(ward => ward.id === userProfile.ward_id);
    const d = w ? districts.find(dist => dist.id === w.districtId) : null;
    districtValue = d ? d.name : districtName;
  } else if (userProfile.role === 'manager') {
    wardLabel = 'MANAGED WARDS';
    wardValue = wards
      .filter(w => String(w.districtId) === String(userProfile.district_id))
      .map(w => w.name)
      .join(', ') || 'All Wards';
  } else if (userProfile.role === 'admin') {
    districtValue = 'HQ Region';
    wardLabel = 'MANAGED REGIONS';
    wardValue = 'Tamil Nadu';
  }

  return (
    <div className="container py-4 animate__animated animate__fadeIn" style={{ maxWidth: '900px' }}>
      {/* Title block */}
      <div className="mb-4">
        <h2 className="fw-bold mb-1 text-gradient-primary">{t('my_profile') || 'My Profile'}</h2>
        <p className="text-muted mb-0">{"Manage your DengueShield account information"}</p>
      </div>

      {/* Main card */}
      <div className="card shadow-sm border-0 rounded-4 overflow-hidden mb-4 bg-white">
        <div className="card-body p-5">
          {/* Profile Header */}
          <div className="d-flex flex-column flex-sm-row justify-content-between align-items-center gap-4 mb-4 pb-4 border-bottom">
            <div className="d-flex flex-column flex-sm-row align-items-center gap-4">
              {/* Profile Image & Controls */}
              <div className="position-relative" style={{ width: '100px', height: '100px' }}>
                <div 
                  className="rounded-circle bg-light d-flex align-items-center justify-content-center border shadow-sm w-100 h-100"
                  style={{ overflow: 'hidden', cursor: 'pointer' }}
                  onClick={() => fileInputRef.current?.click()}
                >
                  {avatar ? (
                    <img src={avatar} alt="Profile" className="w-100 h-100 object-fit-cover" />
                  ) : (
                    <i className="bi bi-person-fill text-secondary" style={{ fontSize: '3.2rem' }}></i>
                  )}
                </div>
                <button 
                  className="btn btn-sm btn-primary rounded-circle position-absolute bottom-0 end-0 shadow d-flex align-items-center justify-content-center"
                  style={{ width: '30px', height: '30px' }}
                  onClick={() => fileInputRef.current?.click()}
                  title="Change Picture"
                >
                  <i className="bi bi-camera-fill" style={{ fontSize: '0.85rem' }}></i>
                </button>
                {avatar && (
                  <button 
                    className="btn btn-sm btn-danger rounded-circle position-absolute bottom-0 start-0 shadow d-flex align-items-center justify-content-center"
                    style={{ width: '30px', height: '30px' }}
                    onClick={(e) => {
                      e.stopPropagation();
                      setAvatar(null);
                      localStorage.removeItem(`avatar_${userProfile.id}`);
                      window.dispatchEvent(new Event('avatar-updated'));
                      toast.info('Profile picture removed');
                    }}
                    title="Remove Picture"
                  >
                    <i className="bi bi-trash3-fill" style={{ fontSize: '0.85rem' }}></i>
                  </button>
                )}
                <input 
                  type="file" 
                  ref={fileInputRef} 
                  className="d-none" 
                  accept="image/*" 
                  onChange={handleAvatarChange} 
                />
              </div>

              {/* User details */}
              <div className="text-center text-sm-start">
                <h3 className="fw-bold mb-2 text-dark">{userProfile.name}</h3>
                <span className={`badge rounded-pill px-3 py-2 fw-semibold text-uppercase ${roleInfo.color}`}>
                  {roleInfo.label}
                </span>
              </div>
            </div>

            {/* Action */}
            <button 
              className="btn btn-brand px-4 py-2 fw-medium rounded-pill shadow-sm"
              onClick={() => setIsEditing(true)}
            >
              <i className="bi bi-pencil-square me-2"></i>Edit Profile
            </button>
          </div>

          {/* User Info Details Grid */}
          <div className="row g-4">
            {/* Left Column */}
            <div className="col-12 col-md-6 d-flex flex-column gap-4">
              <div>
                <label className="text-muted text-uppercase fw-bold" style={{ fontSize: '0.75rem', letterSpacing: '1px' }}>USERNAME</label>
                <div className="fw-semibold text-dark fs-5 mt-1">{userProfile.name || 'Not added yet'}</div>
              </div>

              <div>
                <label className="text-muted text-uppercase fw-bold" style={{ fontSize: '0.75rem', letterSpacing: '1px' }}>EMAIL</label>
                <div className="fw-semibold text-dark fs-5 mt-1 text-truncate">{userProfile.email || 'Not added yet'}</div>
              </div>

              <div>
                <label className="text-muted text-uppercase fw-bold" style={{ fontSize: '0.75rem', letterSpacing: '1px' }}>{idLabel}</label>
                <div className="fw-semibold text-dark fs-5 mt-1">{idValue}</div>
              </div>

              <div>
                <label className="text-muted text-uppercase fw-bold" style={{ fontSize: '0.75rem', letterSpacing: '1px' }}>DISTRICT</label>
                <div className="fw-semibold text-dark fs-5 mt-1">{districtValue}</div>
              </div>

              <div>
                <label className="text-muted text-uppercase fw-bold" style={{ fontSize: '0.75rem', letterSpacing: '1px' }}>{wardLabel}</label>
                <div className="fw-semibold text-dark fs-5 mt-1">{wardValue}</div>
              </div>
            </div>

            {/* Right Column */}
            <div className="col-12 col-md-6 d-flex flex-column gap-4">
              <div>
                <label className="text-muted text-uppercase fw-bold" style={{ fontSize: '0.75rem', letterSpacing: '1px' }}>ROLE</label>
                <div className="fw-semibold text-dark text-capitalize fs-5 mt-1">{userProfile.role}</div>
              </div>

              <div>
                <label className="text-muted text-uppercase fw-bold" style={{ fontSize: '0.75rem', letterSpacing: '1px' }}>PHONE</label>
                <div className="fw-semibold text-dark fs-5 mt-1">{userProfile.phone || 'Not added yet'}</div>
              </div>

              <div>
                <label className="text-muted text-uppercase fw-bold" style={{ fontSize: '0.75rem', letterSpacing: '1px' }}>ADDRESS</label>
                <div className="fw-semibold text-dark fs-5 mt-1">{userProfile.address || 'Not added yet'}</div>
              </div>

              <div>
                <label className="text-muted text-uppercase fw-bold" style={{ fontSize: '0.75rem', letterSpacing: '1px' }}>ACCOUNT CREATED</label>
                <div className="fw-semibold text-dark fs-5 mt-1">{formatDate(userProfile.created_at)}</div>
              </div>

              <div>
                <label className="text-muted text-uppercase fw-bold" style={{ fontSize: '0.75rem', letterSpacing: '1px' }}>STATUS</label>
                <div className="mt-1">
                  <span className="badge bg-success bg-opacity-10 text-success border border-success border-opacity-25 px-3 py-2 fw-bold" style={{ fontSize: '0.85rem' }}>
                    ACTIVE
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Edit Profile Modal */}
      {isEditing && (
        <div className="modal show d-block" tabIndex="-1" style={{ backgroundColor: 'rgba(15,23,42,0.45)', backdropFilter: 'blur(4px)' }}>
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content border-0 shadow rounded-4 overflow-hidden">
              <div className="modal-header bg-light border-bottom p-4">
                <h5 className="modal-title fw-bold">Edit Profile</h5>
                <button type="button" className="btn-close" onClick={() => setIsEditing(false)} aria-label="Close"></button>
              </div>
              <form onSubmit={handleSubmit(onSubmit)}>
                <div className="modal-body p-4">
                  <div className="d-flex flex-column gap-3">
                    <div>
                      <label className="form-label fw-semibold text-dark">Name</label>
                      <input className="form-control rounded-3" {...register('name', { required: true })} />
                    </div>

                    <div>
                      <label className="form-label fw-semibold text-dark">Email</label>
                      <input className="form-control rounded-3" type="email" {...register('email', { required: true })} />
                    </div>

                    <div>
                      <label className="form-label fw-semibold text-dark">Phone</label>
                      <input className="form-control rounded-3" {...register('phone')} />
                    </div>

                    <div>
                      <label className="form-label fw-semibold text-dark">Address</label>
                      <input className="form-control rounded-3" {...register('address')} />
                    </div>
                  </div>
                </div>
                <div className="modal-footer bg-light border-top p-3 d-flex justify-content-end gap-2">
                  <button type="button" className="btn btn-secondary rounded-pill px-4" onClick={() => setIsEditing(false)}>Cancel</button>
                  <button type="submit" className="btn btn-brand rounded-pill px-4">Save Changes</button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
