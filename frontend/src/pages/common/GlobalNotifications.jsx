import React, { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import api from '../../api/axios';
import Loader from '../../components/Loader';
import { toast } from 'react-toastify';


export default function GlobalNotifications() {
  const { user } = useAuth();
  const [items, setItems] = useState(null);
  const [selectedNotification, setSelectedNotification] = useState(null);

  // Helper to extract complaint ID and generate route
  const getComplaintLink = (message) => {
    const match = message.match(/complaint #(\d+)/i);
    if (!match || !user) return null;
    const id = match[1];
    
    if (user.role === 'officer') return `/officer/inspect/${id}`;
    if (user.role === 'citizen') return `/citizen/complaints/${id}`;
    if (user.role === 'admin') return `/admin/complaints`;
    return null;
  };

  const location = useLocation();
  const navigate = useNavigate();

  const load = () => {
    api.get('/notifications')
      .then(({ data }) => {
        const fetchedItems = data.notifications || [];
        setItems(fetchedItems);
        
        // If navigated here with a specific notification to open
        if (location.state?.openNotificationId) {
          const toOpen = fetchedItems.find(n => n.id === location.state.openNotificationId);
          if (toOpen) {
            handleNotificationClick(toOpen, fetchedItems);
            // Clear the state so it doesn't keep opening on refresh
            navigate(location.pathname, { replace: true, state: {} });
          }
        }
      })
      .catch(() => setItems([]));
  };

  useEffect(() => { load(); }, []);

  const markAllRead = async () => {
    try {
      await api.put('/notifications/read-all');
      load();
      toast.success("All notifications marked as read");
    } catch (err) {
      toast.error("Failed to mark all as read");
    }
  };

  const markSingleRead = async (id) => {
    try {
      await api.put(`/notifications/read/${id}`);
      setItems(prevItems => prevItems.map(n => n.id === id ? { ...n, is_read: 1 } : n));
      window.dispatchEvent(new Event('notifications-updated'));
      toast.success("Notification marked as read");
    } catch (err) {
      toast.error("Failed to mark notification as read");
    }
  };

  const handleNotificationClick = async (notification, currentItems = items) => {
    setSelectedNotification(notification);
    if (!notification.is_read) {
      try {
        await api.put(`/notifications/read/${notification.id}`);
        setItems(currentItems.map(n => n.id === notification.id ? { ...n, is_read: 1 } : n));
        window.dispatchEvent(new Event('notifications-updated'));
      } catch (err) {}
    }
  };

  if (!items) return <Loader />;

  return (
    <div className="container-fluid px-0">
      <div className="d-flex justify-content-between align-items-end mb-4">
        <div>
          <h2 className="fw-bolder mb-1">Notifications <i className="bi bi-bell ms-2 text-primary"></i></h2>
          <p className="text-muted mb-0">View and manage all your alerts and updates.</p>
        </div>
        {items.some(n => !n.is_read) && (
          <button className="btn btn-sm btn-outline-success" onClick={markAllRead}>
            <i className="bi bi-check2-all me-1"></i> Mark all as read
          </button>
        )}
      </div>

      <div className="card shadow-sm border-0 rounded-4 overflow-hidden mb-4">
        <div className="card-header bg-white border-bottom p-3">
          <h5 className="mb-0 fw-bold">All Notifications</h5>
        </div>
        <div className="list-group list-group-flush">
          {items.length === 0 ? (
            <div className="p-5 text-center text-muted">
              <i className="bi bi-inbox fs-1 d-block mb-2"></i>
              You have no notifications yet.
            </div>
          ) : (
            items.map((n) => (
              <div 
                key={n.id} 
                className={`list-group-item list-group-item-action p-4 text-start border-bottom d-flex justify-content-between align-items-center ${!n.is_read ? 'bg-light' : ''}`}
                style={{ cursor: 'pointer' }}
                onClick={() => handleNotificationClick(n)}
              >
                <div style={{ flex: 1, marginRight: '1rem' }}>
                  <div className="d-flex w-100 justify-content-between align-items-center mb-1">
                    <h6 className="mb-0 fw-semibold">
                      {!n.is_read && <span className="badge bg-danger rounded-circle p-1 me-2" style={{width: '8px', height: '8px', display: 'inline-block'}}><span className="visually-hidden">New</span></span>}
                      {n.title}
                    </h6>
                    <small className="text-muted">{new Date(n.created_at).toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' })}</small>
                  </div>
                  <p className="mb-0 text-muted small text-truncate" style={{ maxWidth: '95%' }}>{n.message}</p>
                </div>
                <div>
                  {!n.is_read ? (
                    <button 
                      className="btn btn-sm btn-primary rounded-pill px-3" 
                      onClick={(e) => { 
                        e.stopPropagation(); 
                        markSingleRead(n.id); 
                      }}
                    >
                      Mark as read
                    </button>
                  ) : (
                    <span className="text-muted small">
                      <i className="bi bi-check2-circle text-success me-1"></i> Read
                    </span>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Notification Detail Modal */}
      {selectedNotification && (
        <>
          <div className="modal-backdrop show" style={{ opacity: 0.5 }}></div>
          <div className="modal d-block" tabIndex="-1" role="dialog" onClick={() => setSelectedNotification(null)}>
            <div className="modal-dialog modal-dialog-centered" role="document" onClick={e => e.stopPropagation()}>
              <div className="modal-content shadow-lg border-0 rounded-4">
                <div className="modal-header border-bottom">
                  <h5 className="modal-title fw-bold">
                    <i className="bi bi-info-circle text-primary me-2"></i>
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
                <div className="modal-footer border-top bg-light d-flex justify-content-between">
                  {getComplaintLink(selectedNotification.message) ? (
                    <Link to={getComplaintLink(selectedNotification.message)} className="btn btn-primary px-4">
                      <i className="bi bi-box-arrow-up-right me-2"></i>View Complaint
                    </Link>
                  ) : (
                    <div></div> // Empty div to keep the Close button on the right
                  )}
                  <button type="button" className="btn btn-secondary" onClick={() => setSelectedNotification(null)}>Close</button>
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
