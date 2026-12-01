import React, { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../api/axios';
const AINotificationBell = () => {
  const { user } = useAuth();
  const [notifications, setNotifications] = useState([]);
  const [showDropdown, setShowDropdown] = useState(false);
  const [selectedNotification, setSelectedNotification] = useState(null);
  const dropdownRef = useRef(null);
  const unreadCount = notifications.filter(n => !n.is_read).length;

  useEffect(() => {
    const fetchNotifications = () => {
      if (!user) return;
      api.get('/notifications')
        .then(({ data }) => setNotifications(data.notifications || []))
        .catch(() => {});
    };

    fetchNotifications();

    window.addEventListener('notifications-updated', fetchNotifications);

    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowDropdown(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("touchstart", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("touchstart", handleClickOutside);
      window.removeEventListener('notifications-updated', fetchNotifications);
    };
  }, [user]);

  const markAsRead = async (id) => {
    try {
      await api.put(`/notifications/${id}/read`);
      setNotifications(notifications.map(n => n.id === id ? { ...n, is_read: 1 } : n));
      window.dispatchEvent(new Event('notifications-updated'));
    } catch (err) {}
  };

  const getIcon = (type) => {
    switch(type) {
      case 'High_Risk_Area': return 'bi-exclamation-triangle text-danger';
      case 'Heavy_Rain_Warning': return 'bi-cloud-rain text-primary';
      case 'Mosquito_Alert': return 'bi-bug text-warning';
      default: return 'bi-bell text-info';
    }
  };

  const formatTimeAgo = (dateString) => {
    const diff = new Date() - new Date(dateString);
    const minutes = Math.floor(diff / 60000);
    if (minutes < 60) return `${minutes} mins ago`;
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours} hours ${minutes % 60} mins ago`;
    const days = Math.floor(hours / 24);
    return `${days} days ${hours % 24} hours ago`;
  };

  return (
    <div className="dropdown position-relative" ref={dropdownRef}>
      <button 
        className="btn btn-sm text-secondary rounded-circle d-flex align-items-center justify-content-center position-relative border-0" 
        onClick={() => setShowDropdown(!showDropdown)}
        style={{ width: '36px', height: '36px', backgroundColor: 'transparent' }}
      >
        <i className="bi bi-bell fs-5"></i>
        {unreadCount > 0 && (
          <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger border border-light" style={{ fontSize: '0.65rem', padding: '0.2rem 0.35rem' }}>
            {unreadCount}
          </span>
        )}
      </button>

      {showDropdown && (
        <div className="dropdown-menu dropdown-menu-end show shadow-lg mt-2 p-0 border-0 rounded-0" style={{ width: '400px', right: '-10px', position: 'absolute', zIndex: 1050 }}>
          {/* Dropdown Arrow */}
          <div className="position-absolute bg-white" style={{ width: '12px', height: '12px', transform: 'rotate(45deg)', top: '-6px', right: '22px', borderLeft: '1px solid rgba(0,0,0,0.1)', borderTop: '1px solid rgba(0,0,0,0.1)' }}></div>
          
          <div className="bg-white border-bottom p-2 px-3 d-flex justify-content-between align-items-center position-relative" style={{ zIndex: 1 }}>
            <span className="text-secondary fs-6">Notifications</span>
            <div className="d-flex gap-3 text-secondary" style={{ fontSize: '1.1rem' }}>
              <i className="bi bi-x cursor-pointer hover-text-danger" onClick={() => setShowDropdown(false)}></i>
            </div>
          </div>
          
          <div className="list-group list-group-flush custom-scrollbar" style={{ maxHeight: '420px', overflowY: 'auto' }}>
            {notifications.length === 0 ? (
              <div className="p-4 text-center text-muted">No new alerts</div>
            ) : (
              notifications.map(n => (
                <div key={n.id} className={`list-group-item list-group-item-action p-3 border-bottom ${!n.is_read ? 'bg-light' : ''}`} style={{ transition: 'all 0.2s', opacity: n.is_read ? 0.75 : 1 }}>
                  <div className="d-flex align-items-start position-relative">
                    {!n.is_read && (
                      <span className="position-absolute top-50 start-0 translate-middle p-1 bg-danger border border-light rounded-circle">
                        <span className="visually-hidden">New alert</span>
                      </span>
                    )}
                    <div className="rounded-circle d-flex align-items-center justify-content-center me-3 shadow-sm" style={{ width: '38px', height: '38px', backgroundColor: '#fff', flexShrink: 0 }}>
                      <i className={`bi ${getIcon(n.type)} fs-5`}></i>
                    </div>
                    <div className="flex-grow-1">
                      <p className="mb-1 fw-bold" style={{ color: '#004b7c', fontSize: '0.9rem', lineHeight: '1.3' }}>{n.title}</p>
                      <div className="d-flex justify-content-between align-items-center mt-2">
                        <small className="text-secondary fw-medium" style={{ fontSize: '0.8rem' }}><i className="bi bi-clock me-1"></i>{formatTimeAgo(n.created_at)}</small>
                        <button 
                          onClick={(e) => { 
                            e.preventDefault(); 
                            markAsRead(n.id); 
                            setSelectedNotification(n); 
                            setShowDropdown(false); 
                          }} 
                          className="btn btn-link p-0 text-decoration-none fw-bold" 
                          style={{ fontSize: '0.8rem', color: 'var(--brand-primary, #004b7c)' }}
                        >
                          View Details <i className="bi bi-arrow-right-short"></i>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
          
          <div className="bg-white text-center p-2 border-top">
            <Link 
              to={`/${user?.role || 'citizen'}/notifications`} 
              className="text-decoration-none" 
              style={{ color: '#004b7c', fontSize: '1.05rem' }}
              onClick={() => setShowDropdown(false)}
            >
              See all
            </Link>
          </div>
        </div>
      )}

      {/* Notification Detail Modal */}
      {selectedNotification && createPortal(
        <>
          <div className="modal-backdrop show" style={{ opacity: 0.5, zIndex: 1060 }}></div>
          <div className="modal d-block" tabIndex="-1" role="dialog" onClick={() => setSelectedNotification(null)} style={{ zIndex: 1070 }}>
            <div className="modal-dialog modal-dialog-centered" role="document" onClick={e => e.stopPropagation()}>
              <div className="modal-content shadow-lg border-0 rounded-4">
                <div className="modal-header border-bottom">
                  <h5 className="modal-title fw-bold">
                    <i className={`bi ${getIcon(selectedNotification.type)} me-2`}></i>
                    {selectedNotification.title}
                  </h5>
                  <button type="button" className="btn-close" aria-label="Close" onClick={() => setSelectedNotification(null)}></button>
                </div>
                <div className="modal-body p-4">
                  <p className="text-dark fs-6" style={{ whiteSpace: 'pre-wrap' }}>{selectedNotification.message}</p>
                  <hr className="my-4 text-muted opacity-25" />
                  <p className="small text-muted mb-0">
                    <i className="bi bi-clock me-1"></i> Received on {new Date(selectedNotification.created_at).toLocaleString()}
                  </p>
                </div>
                <div className="modal-footer border-top bg-light">
                  <button type="button" className="btn btn-secondary" onClick={() => setSelectedNotification(null)}>Close</button>
                </div>
              </div>
            </div>
          </div>
        </>,
        document.body
      )}
    </div>
  );
};

export default AINotificationBell;
